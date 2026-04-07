import { Types } from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import moment from "moment-timezone";
import { OK, ERROR, UNAUTHORIZED, UNKNOWN } from "../utils/responseHelper";
import { generateAggregationPipeline } from "../utils/generatePipeline";

import {
  checkAdminService,
  getAllUsers,
  getAllVendors,
  deleteUser,
  deleteVendor,
  getDashboardCountData,
  getAllEnquiryData,
  updateVendorActiveStatus,
  updateUserActiveStatus,
  updateAdminService,
  checkAdminToken,
  createAdminService,
  getVendorCountByCategoryService,
  findExpiringSubscriptions,
} from "../services/admin.service";
import { USER_STATUS, USER_TYPE } from "../lib/auth.constant";
import { sendMail } from "../config/emailConfig";
import { EMAIL_CONSTANTS } from "../lib/email.constants";
import { checkVendorService } from "../services/vendor.service";

// admin controllers
export async function adminLogin(req, res) {
  try {
    const reqData = req.body;
    const userData = await checkAdminService({
      email: reqData.email,
    });
    if (!userData) {
      return ERROR(res, null, "Admin doesn't exists.");
    }
    const comparePassword = await bcrypt.compare(
      reqData.password, // input password
      userData.password // saved password
    );

    if (!comparePassword) {
      return ERROR(res, null, "Invalid password.");
    }
    if (!userData.isActive) {
      return ERROR(
        res,
        null,
        "Account is blocked, please contact administrator"
      );
    }
    const jwtAccessToken = jwt.sign(
      {
        _id: userData._id.toString(),
        userType: USER_TYPE.ADMIN,
      }, // payload
      process.env.SECRET_KEY,
      {
        expiresIn: "3d",
      }
    );

    userData.password = "";

    return OK(res, { userData, jwtAccessToken }, "Signed in successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}

export async function adminSignup(req, res) {
  try {
    const reqData = req.body;
    const userExists = await checkAdminService({
      email: reqData.email,
    });

    if (userExists) {
      return ERROR(res, null, "Admin already exists.");
    }

    const userData = await createAdminService(reqData);
    const jwtAccessToken = jwt.sign(
      {
        _id: userData._id.toString(),
        userType: USER_TYPE.ADMIN,
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "3d",
      }
    );
    // const link = `${process.env.BASE_URL}/verify-email?token=${userData.verificationToken}`;

    // await sendVerificationMail(userData, link);
    // await sendMail({ template: EMAIL_CONSTANTS.VERIFICATION, link,userName:userData. });
    return OK(res, { userData, jwtAccessToken }, "Admin created Successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}

export async function requestAdminResetPassword(req, res) {
  try {
    const { email } = req.body;
    const userDetails = await checkAdminService({
      email,
    });
    if (!userDetails) {
      return ERROR(res, null, "User with this email not found");
    }
    if (!userDetails.isVerified) {
      return ERROR(res, null, "User email is not verified.");
    }
    const resetToken = jwt.sign(
      { _id: userDetails._id.toString(), email: userDetails.email }, // payload
      process.env.SECRET_KEY,
      {
        expiresIn: "10m",
      }
    );
    const link = `${process.env.FE_BASE_URL}/reset-password-2/${userDetails._id}/${resetToken}`;
    const result = await sendMail({
      template: EMAIL_CONSTANTS.FORGET_PASSWORD,
      link,
      userName: `${userDetails.firstName} ${userDetails.lastName}`,
      recepientMail: userDetails.email,
    });
    return OK(res, result, "Please check your mail to continue the process.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again later.");
  }
}

export async function resetAdminPassword(req, res) {
  try {
    const { password, email } = req.body;
    const salt = await bcrypt.genSalt();
    const hashPassword = await bcrypt.hash(password, salt);
    const data = await updateAdminService(
      { email },
      { password: hashPassword }
    );
    if (!data) {
      return ERROR(res, null, "Something went wrong !!");
    }
    return OK(res, data, "Password has been updated.");
  } catch (error) {
    return ERROR(res, error, "Something went wrong, please try again later.");
  }
}

export async function adminTokenVerification(req, res) {
  try {
    const { id, token } = req.params;
    await checkAdminToken(id);
    const verify = jwt.verify(token, process.env.SECRET_KEY);
    if (verify) {
      return OK(res, verify, "Token verified successfully.");
    }

    return ERROR(res, null, "Token invalid or expired, please try again.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again later.");
  }
}

export async function getAllUsersController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }

    const queryParams = req.query;

    const matchObj = {};

    if (queryParams?.isActive) {
      matchObj.isActive = queryParams?.isActive;
    }
    if (queryParams?.searchTerm) {
      matchObj.$or = [
        {
          firstName: { $regex: queryParams?.searchTerm, $options: "i" },
        },
        {
          lastName: { $regex: queryParams?.searchTerm, $options: "i" },
        },
      ];
    }

    let pipeline = [
      {
        $match: matchObj,
      },
    ];

    pipeline.push(
      {
        $lookup: {
          from: "reviewmodels",
          localField: "_id",
          foreignField: "userId",
          as: "reviews",
        },
      },
      {
        $addFields: {
          reviewCount: { $size: "$reviews" },
        },
      },
      {
        $lookup: {
          from: "enquirymodels",
          localField: "_id",
          foreignField: "userInfo",
          as: "enquiries",
        },
      },
      {
        $addFields: {
          enquiryCount: { $size: "$enquiries" },
        },
      }
    );

    pipeline = generateAggregationPipeline(
      queryParams,
      pipeline,
      "createdAt",
      true
    );

    const userData = await getAllUsers(pipeline);
    return OK(res, userData, "Users fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}

export async function getAllVendorsController(req, res) {
  try {
    const queryParams = req.query;
    const {
      categories,
      subCategories,
      cities,
      states,
      activeStatus,
      vendorSlug,
      excludeVendorSlug,
      rating,
      reviewsCount,
      isSubscriptionActive,
      isFeatured,
    } = req.body;

    const { sortOn } = queryParams;
    const matchQuery = {};
    const cityMatch = [];
    const stateMatch = [];

    const categoriesObjectIds = categories
      ? categories.map((id) => new Types.ObjectId(id))
      : [];
    const subCategoriesObjectIds = subCategories
      ? subCategories.map((id) => new Types.ObjectId(id))
      : [];
    const citiesObjectIds = cities
      ? cities.map((id) => new Types.ObjectId(id))
      : [];
    const statesObjectIds = states
      ? states.map((id) => new Types.ObjectId(id))
      : [];

    if (statesObjectIds.length) {
      stateMatch.push({
        state: {
          $in: statesObjectIds,
        },
      });
    }
    if (citiesObjectIds.length) {
      cityMatch.push(
        {
          city: {
            $in: citiesObjectIds,
          },
        },
        {
          otherCities: {
            $in: citiesObjectIds,
          },
        }
      );
    }

    if (categoriesObjectIds.length) {
      matchQuery.category = {
        $in: categoriesObjectIds,
      };
    }

    if (subCategoriesObjectIds?.length) {
      matchQuery.subCategory = { $in: subCategoriesObjectIds };
    }

    if (activeStatus) {
      matchQuery.activeStatus = activeStatus;
    }

    if (isSubscriptionActive) {
      matchQuery.isSubscriptionActive = isSubscriptionActive;
    }
    if (isFeatured) {
      matchQuery.isFeatured = isFeatured;
    }

    if (vendorSlug) {
      matchQuery.vendorSlug = vendorSlug;
    }

    if (excludeVendorSlug) {
      matchQuery.vendorSlug = { $ne: excludeVendorSlug };
    }

    if (queryParams?.searchTerm) {
      matchQuery.businessName = {
        $regex: new RegExp(queryParams.searchTerm, "i"),
      };
    }
    // if (Object.keys(range).length > 0) {
    //   matchQuery.mainServicePrice = {
    //     $gte: parseInt(range?.minRange, 10),
    //     $lte: parseInt(range?.maxRange, 10),
    //   };
    // }
    if (stateMatch?.length || cityMatch?.length) {
      matchQuery.$and = [];
    }

    if (stateMatch.length > 0) {
      matchQuery.$and = stateMatch;
    }

    if (cityMatch.length > 0) {
      matchQuery.$and.push({
        $or: cityMatch,
      });
    }

    let pipeline = [
      {
        $match: matchQuery,
      },
    ];

    pipeline.push(
      {
        $lookup: {
          from: "reviewmodels",
          localField: "_id",
          foreignField: "vendorId",
          as: "reviews",
        },
      },
      {
        $addFields: {
          reviewCount: { $size: "$reviews" },
          averageRatingStar: { $avg: "$reviews.reviewStar" },
        },
      },
      {
        $lookup: {
          from: "enquirymodels",
          localField: "_id",
          foreignField: "vendorInfo",
          as: "enquiries",
        },
      },
      { $addFields: { enquiryCount: { $size: "$enquiries" } } },
      {
        $lookup: {
          from: "assetmodels",
          localField: "_id",
          foreignField: "sourceId",
          as: "portfolio",
        },
      },
      {
        $lookup: {
          from: "questionmodels",
          localField: "additionalQA.questionId",
          foreignField: "_id",
          as: "questionsData",
        },
      },
      {
        $lookup: {
          from: "vendorcategorymodels",
          localField: "category",
          foreignField: "_id",
          as: "categoryData",
        },
      },
      {
        $lookup: {
          from: "statemodels",
          localField: "state",
          foreignField: "_id",
          as: "state",
        },
      },
      {
        $lookup: {
          from: "citymodels",
          localField: "city",
          foreignField: "_id",
          as: "city",
        },
      },
      {
        $lookup: {
          from: "wishlistmodels",
          localField: "_id",
          foreignField: "itemId",
          as: "wishlist",
        },
      }
    );

    if (queryParams?.excludeVendorSlug) {
      pipeline.push({
        $sample: { size: 100 }, // Sample a larger set to ensure diversity before applying sort and limit
      });
    }

    if (rating || reviewsCount) {
      pipeline.splice(3, 0, {
        $match: {
          "reviews.activeStatus": true,
          ...(reviewsCount
            ? { reviewCount: { $gte: parseInt(reviewsCount, 10) } }
            : {}),
          ...(rating
            ? { averageRatingStar: { $gte: parseInt(rating, 10) } }
            : {}),
        },
      });
    }

    pipeline = generateAggregationPipeline(
      queryParams,
      pipeline,
      sortOn || "createdAt",
      true,
      {
        isFeatured: -1,
      }
    );

    const userData = await getAllVendors(pipeline);
    delete userData?.data?.password;

    return OK(res, userData, "Vendors fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}

export async function deleteUserController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }
    const id = req.query._id;
    const { status } = req.query;

    const data = await deleteUser(id, status === USER_STATUS.ACTIVE);
    return OK(
      res,
      data,
      `User ${
        status === USER_STATUS.ACTIVE ? "recovered" : "deleted"
      } successfully !!`
    );
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong please try again");
  }
}

export async function deleteVendorController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }
    const id = req.query._id;
    const data = await deleteVendor(id);
    return OK(res, data, "Vendor deleted successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong please try again");
  }
}

// Dashboard
export async function getDashboardDataCount(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }
    const query = [
      {
        $facet: {
          totalVendors: [
            {
              $group: {
                _id: null,
                totalRegisteredVendors: { $sum: 1 },
              },
            },
            {
              $project: {
                _id: 0,
                totalRegisteredVendors: 1,
              },
            },
          ],
          activeVendors: [
            {
              $match: { activeStatus: "active" },
            },
            {
              $group: {
                _id: null,
                totalActiveVendors: { $sum: 1 },
              },
            },
            {
              $project: {
                _id: 0,
                totalActiveVendors: 1,
              },
            },
          ],
        },
      },
      {
        $lookup: {
          from: "usermodels",
          pipeline: [
            {
              $group: {
                _id: null,
                totalRegisteredUsers: { $sum: 1 },
              },
            },
            {
              $project: {
                _id: 0,
                totalRegisteredUsers: 1,
              },
            },
          ],
          as: "totalUsers",
        },
      },
      {
        $lookup: {
          from: "vendorcategorymodels",
          pipeline: [
            {
              $group: {
                _id: null,
                totalCategories: { $sum: 1 },
              },
            },
            {
              $project: {
                _id: 0,
                totalCategories: 1,
              },
            },
          ],
          as: "totalCategories",
        },
      },
      {
        $project: {
          totalVendors: {
            totalRegisteredVendors: {
              $ifNull: [
                {
                  $arrayElemAt: ["$totalVendors.totalRegisteredVendors", 0],
                },
                0,
              ],
            },
            totalActiveVendors: {
              $ifNull: [
                {
                  $arrayElemAt: ["$activeVendors.totalActiveVendors", 0],
                },
                0,
              ],
            },
          },
          totalUsers: {
            $ifNull: [
              {
                $arrayElemAt: ["$totalUsers.totalRegisteredUsers", 0],
              },
              0,
            ],
          },
          totalCategories: {
            $ifNull: [
              {
                $arrayElemAt: ["$totalCategories.totalCategories", 0],
              },
              0,
            ],
          },
        },
      },
    ];
    const result = await getDashboardCountData(query);
    return OK(res, result, "Successfully fetched dashboard count data !!");
  } catch (error) {
    return UNKNOWN(res, error, "Internal Server Error !!");
  }
}
export async function getDashboardGraphData(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }
    const graphType = req.query.graphType || "";
    const today = new Date(req.body.endDate);
    const endOfDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      23,
      59,
      59
    );
    const query1 = [
      {
        $facet: {
          userCount: [
            {
              $match: {
                createdAt: {
                  $gte: new Date(req.body.startDate),
                  $lte: endOfDay,
                },
                isAdmin: false,
              },
            },
            {
              $count: "count",
            },
          ],
        },
      },
      {
        $lookup: {
          from: "vendormodels",
          pipeline: [
            {
              $match: {
                createdAt: {
                  $gte: new Date(req.body.startDate),
                  $lte: endOfDay,
                },
              },
            },
            {
              $count: "count",
            },
          ],
          as: "vendorCount",
        },
      },
      {
        $lookup: {
          from: "enquirymodels",
          pipeline: [
            {
              $match: {
                createdAt: {
                  $gte: new Date(req.body.startDate),
                  $lte: endOfDay,
                },
              },
            },
            {
              $count: "count",
            },
          ],
          as: "enquiryCount",
        },
      },
      {
        $project: {
          userCount: {
            $arrayElemAt: ["$userCount.count", 0],
          },
          enquiryCount: {
            $arrayElemAt: ["$enquiryCount.count", 0],
          },
          vendorCount: {
            $arrayElemAt: ["$vendorCount.count", 0],
          },
        },
      },
    ];
    let result;
    if (graphType === "vendor") {
      const query = [
        {
          $facet: {
            vendorCount: [
              {
                $match: {
                  createdAt: {
                    $gte: new Date(req.body.startDate),
                    $lte: endOfDay,
                  },
                },
              },
              {
                $count: "count",
              },
            ],
          },
        },
        {
          $project: {
            vendorCount: {
              $arrayElemAt: ["$vendorCount.count", 0],
            },
          },
        },
      ];
      result = await getAllVendors(query);
    } else if (graphType === "enquiry") {
      const query = [
        {
          $facet: {
            enquiryCount: [
              {
                $match: {
                  createdAt: {
                    $gte: new Date(req.body.startDate),
                    $lte: endOfDay,
                  },
                },
              },
              {
                $count: "count",
              },
            ],
          },
        },
        {
          $project: {
            enquiryCount: {
              $arrayElemAt: ["$enquiryCount.count", 0],
            },
          },
        },
      ];
      result = await getAllEnquiryData(query);
    } else if (graphType === "user") {
      const query = query1.splice(1, 2);
      delete query[1].$project.enquiryCount;
      delete query[1].$project.vendorCount;
      result = await getAllUsers(query);
    } else {
      result = await getAllUsers(query1);
    }
    return OK(res, result, "Successfully fetched  data !!");
  } catch (error) {
    return UNKNOWN(res, error, "Internal Server Error !!");
  }
}
export async function getVendorCountByCategory(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }
    const query = [
      {
        $lookup: {
          from: "vendormodels",
          localField: "_id",
          foreignField: "category",
          as: "vendors",
        },
      },
      {
        $project: {
          categoryName: 1,
          vendorCount: { $size: "$vendors" },
          _id: 0,
        },
      },
    ];
    const result = await getVendorCountByCategoryService(query);
    return OK(res, result, "Date fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}
// vendors
export async function changeVendorActiveStatus(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }
    const { _id } = req.query;

    if (!_id) {
      return ERROR(res, null, "Vendor id not found");
    }
    const vendorDetails = await checkVendorService({
      _id: new Types.ObjectId(_id),
    });
    if (!vendorDetails) {
      return ERROR(res, null, "Vendor does not exist !!");
    }
    const data = req.body;
    const result = await updateVendorActiveStatus(_id, data);
    if (result.activeStatus === "active") {
      await sendMail({
        template: EMAIL_CONSTANTS.ACTIVE_VENDOR,
        recepientMail: result.email,
        vendorName: result.businessName,
      });
    }
    if (result.activeStatus === "inactive") {
      await sendMail({
        template: EMAIL_CONSTANTS.INACTIVE_VENDOR,
        recepientMail: result.email,
        vendorName: result.businessName,
      });
    }
    return OK(res, result, "Vendor status updated successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error in updating vendor status !!");
  }
}

export async function changeUserActiveStatus(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return ERROR(res, null, "Unauthorized user !!");
    }
    const { _id } = req.query;
    const data = req.body;
    const result = await updateUserActiveStatus(_id, data);
    return OK(res, result, "Vendor status updated successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error in updating vendor status !!");
  }
}

const escapeHTML = (str) => {
  if (!str) {
    return str;
  }
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};

export const subscriptionReminderController = async () => {
  try {
    const today = moment().tz("Asia/Kolkata").startOf("day");
    const twoDaysLater = moment(today).add(2, "days").endOf("day");

    const vendors = await findExpiringSubscriptions(
      today.toDate(),
      twoDaysLater.toDate()
    );

    if (!vendors.length) {
      ERROR("No vendors with subscriptions ending in 2 days.");
      return;
    }

    // eslint-disable-next-line no-restricted-syntax
    for (const vendor of vendors) {
      try {
        // Escape dynamic values
        const escapedBusinessName = escapeHTML(vendor.businessName);
        const escapedDateTime = escapeHTML(
          moment(vendor.subscriptionEndDate)
            .tz("Asia/Kolkata")
            .format("YYYY-MM-DD")
        );

        // eslint-disable-next-line no-await-in-loop
        await sendMail({
          recepientMail: process.env.CLIENT_EMAIL,
          template: EMAIL_CONSTANTS.USER_SUBSCRIPTIONEND_SOON,
          dynamicTemplateData: {
            business_Name: escapedBusinessName,
            subscription_EndDate: escapedDateTime,
          },
        });

        // eslint-disable-next-line no-await-in-loop
        await sendMail({
          recepientMail: vendor.email,
          template: EMAIL_CONSTANTS.VENDER_SUBSCRIPTIONEND_SOON,
          dynamicTemplateData: {
            business_Name: escapedBusinessName,
            subscription_EndDate: escapedDateTime,
          },
        });
      } catch (error) {
        ERROR(error);
      }
    }
  } catch (error) {
    ERROR(error);
  }
};
