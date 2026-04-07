import { Types } from "mongoose";
import { compare, genSalt, hash } from "bcrypt";
import { sign, verify as _verify } from "jsonwebtoken";

import {
  checkVendorService,
  createVendorService,
  updateVendorService,
  getVendorDashboardData,
  getVendorById,
  getDashboardGraphService,
} from "../services/vendor.service";

import { OK, ERROR, UNKNOWN, UNAUTHORIZED, BAD } from "../utils/responseHelper";
import { sendMail } from "../config/emailConfig";

import {
  getAssets,
  insertMultipleAssets,
  deleteMultipleAssets,
  deleteMultipleAssetsByArray,
} from "../services/assets.service";
import { convertValues, nameToSlug } from "../utils/commonFunctions";
import { USER_STATUS, USER_TYPE } from "../lib/auth.constant";
import { ASSET_SOURCE } from "../lib/assets.constants";
import { generateAggregationPipeline } from "../utils/generatePipeline";
import { EMAIL_CONSTANTS } from "../lib/email.constants";
import {
  deleteS3FilesWhenError,
  deleteS3ObjectsByLocation,
} from "../utils/s3.utils";
// import socketManager from "../config/socketConfig";

export async function vendorLoginController(req, res) {
  try {
    const reqData = req.body;
    const userData = await checkVendorService({
      email: reqData.email,
    });
    if (!userData) {
      return ERROR(res, null, "Vendor doesn't exists.");
    }
    const comparePassword = await compare(
      reqData.password, // input password
      userData.password // saved password
    );

    if (!comparePassword) {
      return ERROR(res, null, "Invalid password.");
    }

    if (userData.activeStatus === USER_STATUS.INACTIVE) {
      return ERROR(
        res,
        null,
        "Account is blocked, please contact administrator"
      );
    }

    const jwtAccessToken = sign(
      { _id: userData._id.toString(), userType: USER_TYPE.VENDOR }, // payload
      process.env.SECRET_KEY,
      {
        expiresIn: "3d",
      }
    );

    userData.password = "";

    // const io = socketManager.getIO();
    // io.on("register-vendor", () => {
    //   socket.join(`vendor_${userData._id}`);
    // });

    return OK(res, { userData, jwtAccessToken }, "Signed in successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}
export async function vendorSignUpController(req, res) {
  try {
    const reqData = req.body;
    const userExists = await checkVendorService({
      email: reqData.email,
    });

    if (userExists) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "Vendor already exists.");
    }

    reqData.vendorSlug = nameToSlug(reqData.businessName);
    reqData.subCategory = JSON.parse(reqData.subCategory ?? []);
    const profile =
      req.files?.profileImage && req.files?.profileImage[0]?.location;
    if (profile) {
      reqData.profileImage = profile;
    }

    const userData = await createVendorService(reqData);

    const jwtAccessToken = sign(
      { _id: userData._id.toString(), userType: USER_TYPE.VENDOR },
      process.env.SECRET_KEY,
      {
        expiresIn: "3d",
      }
    );
    const verificationToken = sign(
      {
        _id: userData._id.toString(),
        userType: "VENDOR",
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "30m",
      }
    );
    const link = `${process.env.FE_BASE_URL}/email-verification?token=${verificationToken}`;

    await sendMail({
      recepientMail: userData.email,
      template: EMAIL_CONSTANTS.VENDOR_SIGNUP,
      vendorName: userData.businessName,
    });
    await sendMail({
      recepientMail: userData.email,
      template: EMAIL_CONSTANTS.VERIFICATION,
      link,
      userName: userData.businessName,
    });

    return OK(
      res,
      { userData, jwtAccessToken },
      "Vendor created Successfully."
    );
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}
export async function requestResetPasswordController(req, res) {
  try {
    const { email } = req.body;
    const userDetails = await checkVendorService({
      email,
    });
    if (!userDetails) {
      return ERROR(res, null, "User with this email not found");
    }
    const resetToken = sign(
      { _id: userDetails._id.toString(), email: userDetails.email }, // payload
      process.env.SECRET_KEY,
      {
        expiresIn: "10m",
      }
    );
    const link = `${process.env.FE_BASE_URL}/reset-password/${resetToken}?userType=${USER_TYPE.VENDOR}`;
    const result = await sendMail({
      link,
      template: EMAIL_CONSTANTS.FORGET_PASSWORD,
      userName: userDetails.businessName,
      recepientMail: userDetails.email,
    });
    return OK(
      res,
      result,
      "Email sent successfully, Please check your mail to continue the process."
    );
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again later.");
  }
}
export async function tokenVerificationController(req, res) {
  try {
    const { token } = req.params;
    const verify = _verify(token, process.env.SECRET_KEY);
    if (verify) {
      return OK(res, verify, "Token verified successfully.");
    }

    return ERROR(res, null, "Token invalid or expired, please try again.");
  } catch (error) {
    if (error.message === "jwt expired") {
      return ERROR(res, { message: "Token expired" }, "User token expired !!");
    }
    return UNKNOWN(res, error, "Something went wrong, please try again later.");
  }
}
export async function resetPasswordController(req, res) {
  try {
    const { password, _id } = req.body;
    const salt = await genSalt();
    const hashPassword = await hash(password, salt);
    const user = await checkVendorService({
      _id: new Types.ObjectId(_id),
    });
    if (!user) {
      return ERROR(res, null, "User not found");
    }
    const data = await updateVendorService(
      { _id: new Types.ObjectId(_id) },
      { password: hashPassword }
    );
    if (!data) {
      return ERROR(res, null, "Something went wrong !!");
    }
    return OK(res, data, "Password has been updated.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again later.");
  }
}
export async function updateVendorController(req, res) {
  try {
    const { user } = req;
    const profile =
      req.files?.profileImage && req.files?.profileImage[0]?.location;

    if (
      !user ||
      (user.userType !== USER_TYPE.ADMIN && user.userType !== USER_TYPE.VENDOR)
    ) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "unauthorized user !!");
    }

    const data = convertValues(req.body);
    const { _id } = req.query;

    if (!_id) {
      await deleteS3FilesWhenError(req);
      return BAD(res, null, "Vendor id not found !!");
    }

    const vendorExists = await checkVendorService({
      _id: new Types.ObjectId(_id),
    });

    if (!vendorExists) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "Vendor id not found !!");
    }

    if (profile) {
      data.profileImage = profile;
    }

    const result = await updateVendorService(
      {
        _id: new Types.ObjectId(_id),
      },
      data
    );

    if (profile && vendorExists?.profileImage) {
      await deleteS3ObjectsByLocation(vendorExists.profileImage);
    }

    return OK(res, result, "Vendor updated successfully !!");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Error while updating vendor data !!");
  }
}
export async function getVendorPortfolioController(req, res) {
  try {
    const { sourceId, assetType, byAlbum, sortOn } = req.query;

    const matchObj = {};

    if (sourceId) {
      matchObj.sourceId = new Types.ObjectId(sourceId);
    }

    if (assetType) {
      matchObj.assetType = { $regex: assetType, $options: "i" };
    }

    if (byAlbum) {
      matchObj.album = { $ne: "" };
    }

    let pipeline = [
      {
        $match: matchObj,
      },
    ];

    pipeline = generateAggregationPipeline(
      req.query,
      pipeline,
      sortOn || "createdAt"
    );

    const result = await getAssets(pipeline);
    return OK(res, result, "Successfully fetched portfolio images.");
  } catch (error) {
    return UNKNOWN(res, error, "Error in fetching portfolio images!!");
  }
}
export async function createVendorPortfolioController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType === USER_TYPE.CUSTOMER) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized User !!");
    }
    const imageAssets = [];

    const reqBody = req.body;
    const { _id } = req.query;

    if (user.userType === USER_TYPE.ADMIN && !_id) {
      await deleteS3FilesWhenError(req);
      return BAD(res, null, "Invalid payload please provide vendor id");
    }

    req?.files?.forEach((image) => {
      imageAssets.push({
        sourceType: ASSET_SOURCE.VENDOR_PORTFOLIO,
        sourceId: user.userType === USER_TYPE.VENDOR ? user?._doc?._id : _id,
        album: reqBody?.album || "",
        assetUrl: image.location || "",
        assetType: reqBody?.assetType,
        videoUrl: reqBody?.videoUrl || "",
        tags: reqBody?.tags ? JSON.parse(reqBody.tags) : [],
      });
    });
    const result = await insertMultipleAssets(imageAssets);
    return OK(res, result, "Image uploaded Successfully.");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "failed to create portfolio !!");
  }
}
export async function updateVendorPortfolioController(req, res) {
  try {
    const { user } = req;
    if (
      !user ||
      !user.userType === USER_TYPE.VENDOR ||
      !user.userType === USER_TYPE.ADMIN
    ) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "Unauthorized  User !!");
    }
    const removeImages = [];
    const newImages = [];

    if (req.body.removeImages) {
      JSON.parse(req.files.removeImages).forEach((image) => {
        removeImages.push(image._id);
      });
    }
    if (req.files.length > 0) {
      req.files.forEach((image) => {
        newImages.push({
          sourceType: "vendorPortfolio",
          sourceId: user?._id,
          album: image.fieldname.toLowerCase().includes("album")
            ? image.fieldname
            : "",
          assetUrl: image.location,
          assetType: image.mimetype,
          tags: req.body.tags ? JSON.parse(req.body.tags) : [],
        });
      });
    }
    if (removeImages?.length) {
      await deleteMultipleAssets(removeImages);

      const imgUrls = req.body.removeImages.map((item) => item.assetUrl);
      await deleteS3ObjectsByLocation(imgUrls);
    }

    const result = await insertMultipleAssets(newImages);
    return OK(res, result, "Updated Portfolio successfully!");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Failed to update Portfolio Image!");
  }
}
export async function deleteVendorPortfolioController(req, res) {
  try {
    const { deleteAsset } = req.body;

    const deleteAssetIds = deleteAsset?.map((image) => image._id);
    const result = await deleteMultipleAssetsByArray({
      _id: {
        $in: deleteAssetIds,
      },
    });

    if (deleteAsset) {
      const deletingImgUrls = deleteAsset.map((image) => image.assetUrl);
      await deleteS3ObjectsByLocation(deletingImgUrls);
    }
    return OK(res, result, "Deleted Asset Successfully");
  } catch (error) {
    return UNKNOWN(res, error, "Error while  deleting portfolio data !!");
  }
}
export async function getVendorDashboardDataController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.VENDOR) {
      return UNAUTHORIZED(res, null, "Unautorized user !!");
    }
    const query = [
      {
        $match: {
          _id: new Types.ObjectId(user?._doc?._id),
        },
      },
      {
        $lookup: {
          from: "querymodels",
          localField: "_id",
          foreignField: "vendorInfo",
          as: "enquiryData",
        },
      },
      {
        $lookup: {
          from: "reviewmodels",
          localField: "_id",
          foreignField: "vendorId",
          as: "reviewData",
        },
      },
      {
        $lookup: {
          from: "wishlistmodels",
          localField: "_id",
          foreignField: "itemId",
          as: "wishListData",
        },
      },
      {
        $lookup: {
          from: "viewmodels",
          localField: "_id",
          foreignField: "vendorId",
          as: "viewData",
          pipeline: [
            {
              $group: {
                _id: "$vendorId",
                totalViews: { $sum: "$views" },
              },
            },
            {
              $project: {
                _id: 0,
                totalViews: 1,
              },
            },
          ],
        },
      },
      {
        $project: {
          enquiryCount: { $size: "$enquiryData" },
          reviewCount: { $size: "$reviewData" },
          wishListCount: { $size: "$wishListData" },
          viewCount: {
            $ifNull: [{ $arrayElemAt: ["$viewData.totalViews", 0] }, 0],
          },
        },
      },
    ];
    const result = await getVendorDashboardData(query);
    return OK(res, result, "Data fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}
export async function getVendorDashboardGraphData(req, res) {
  try {
    const { user } = req;
    const { filter } = req.query;
    if (!user || user.userType !== USER_TYPE.VENDOR) {
      return UNAUTHORIZED(res, null, "Unautorized user !!");
    }
    const endDate = new Date();
    endDate.setHours(0, 0, 0, 0);
    endDate.setDate(endDate.getDate() + 1);
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 7);
    const startYear = new Date(endDate.getFullYear(), 0, 1);
    startYear.setDate(startYear.getDate() + 1);

    if (filter === "week") {
      // Helper function to generate an array of dates between start and end
      const generateDateArray = (startD, endD) => {
        const dates = [];
        const currentDate = new Date(startD);

        while (currentDate <= endD) {
          dates.push(new Date(currentDate));
          currentDate.setDate(currentDate.getDate() + 1);
        }

        return dates;
      };

      const dateArray = generateDateArray(startDate, endDate);
      const query = [
        {
          $match: {
            vendorId: new Types.ObjectId(user._doc._id),
            date: {
              $gte: startDate,
              $lte: endDate,
            },
          },
        },
        {
          $group: {
            _id: {
              year: { $year: "$date" },
              month: { $month: "$date" },
              day: { $dayOfMonth: "$date" },
            },
            totalViews: { $sum: "$views" },
          },
        },
        {
          $project: {
            date: {
              $dateFromParts: {
                year: "$_id.year",
                month: "$_id.month",
                day: "$_id.day",
              },
            },
            totalViews: 1,
            _id: 0,
          },
        },
        {
          $sort: { date: 1 },
        },
      ];
      const result = await getDashboardGraphService(query);
      const dataMap = new Map();
      result.forEach((doc) => {
        const dateStr = doc.date.toISOString().split("T")[0];
        dataMap.set(dateStr, doc.totalViews);
      });

      // Merge the generated date array with the aggregated data
      const resultData = dateArray.map((date) => {
        const dateStr = date.toISOString().split("T")[0];
        return {
          date: dateStr,
          totalViews: dataMap.get(dateStr) || 0,
        };
      });
      return OK(res, resultData, "Data fetched successfully");
    }
    const query = [
      {
        $match: {
          vendorId: new Types.ObjectId(user._doc._id),
          date: {
            $gte: startYear,
            $lte: endDate,
          },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$date" },
            month: { $month: "$date" },
          },
          totalViews: { $sum: "$views" },
        },
      },
      {
        $project: {
          month: "$_id.month",
          totalViews: 1,
          _id: 0,
        },
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 },
      },
    ];
    const result = (await getDashboardGraphService(query)).reverse();
    const finalResult = Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      totalViews: 0,
    }));

    result.forEach((item) => {
      const monthIndex = item.month - 1; // Convert month to zero-based index
      finalResult[monthIndex].totalViews = item.totalViews;
    });
    return OK(res, finalResult, "Data fetched successfully");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}
export async function getVendorByIdController(req, res) {
  try {
    const { user } = req;
    if (
      !user ||
      !user.userType === USER_TYPE.ADMIN ||
      !user.userType === USER_TYPE.CUSTOMER
    ) {
      return UNAUTHORIZED(res, null, "Unauthorized access !!");
    }
    const { _id } = req.query;
    const result = await getVendorById({
      _id: new Types.ObjectId(_id),
    });
    return OK(res, result, "Successfully fetched user !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error getting user details !!");
  }
}
export async function getVendorIdController(req, res) {
  try {
    const { vendorSlug } = req.query;
    const result = await getVendorById({
      vendorSlug,
    });

    if (result) {
      return OK(res, result, "Successfully fetched user !!");
    }

    return ERROR(res, null, "Vendor not found");
  } catch (error) {
    return UNKNOWN(res, error, "Error getting user details !!");
  }
}
