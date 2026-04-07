/* eslint-disable arrow-body-style */
import fs from "fs";

import { Types } from "mongoose";
import path from "path";
import { USER_TYPE } from "../lib/auth.constant";
import { generateAggregationPipeline } from "../utils/generatePipeline";
import { BAD, ERROR, OK, UNAUTHORIZED, UNKNOWN } from "../utils/responseHelper";

import {
  deleteQuery,
  getAllQueries,
  registerQuery,
  resolveQuery,
  // CareerQuery,
} from "../services/query.service";
import { checkVendorService } from "../services/vendor.service";
import { sendMail } from "../config/emailConfig";
import { EMAIL_CONSTANTS } from "../lib/email.constants";

export async function getAllQueriesController(req, res) {
  try {
    const queryParams = req.query;
    const { user } = req;
    const matchObj = {};

    if (user && user.userType === USER_TYPE.CUSTOMER && queryParams?.userId) {
      matchObj["userInfo.userId"] = new Types.ObjectId(queryParams.userId);
    }
    if (user && user.userType === USER_TYPE.VENDOR && queryParams?.vendorId) {
      matchObj.vendorInfo = new Types.ObjectId(queryParams.vendorId);
    }
    if (queryParams.queryType) {
      matchObj.queryType = queryParams.queryType;
    }
    // if (queryParams.searchTerm) {
    //   matchObj.userInfo = {
    //     $or: [
    //       {
    //         userId: new Types.ObjectId(queryParams.searchTerm) || "",
    //       },
    //       {
    //         email: {
    //           $regex: new RegExp(queryParams.searchTerm, "i"),
    //         },
    //       },
    //     ],
    //   };
    // }
    let pipeline = [
      {
        $match: matchObj,
      },
    ];

    pipeline.push(
      {
        $lookup: {
          from: "vendormodels",
          localField: "vendorInfo",
          foreignField: "_id",
          as: "vendorData",
        },
      },
      {
        $lookup: {
          from: "vendormodels",
          localField: "budgetWeddingVendors",
          foreignField: "_id",
          as: "budgetWeddingVendorDetails",
        },
      },
      {
        $lookup: {
          from: "usermodels",
          localField: "userInfo.userId",
          foreignField: "_id",
          as: "userData",
        },
      }
    );
    if (queryParams.searchTerm) {
      pipeline.push({
        $match: {
          $or: [
            {
              "userData.firstName": {
                $regex: new RegExp(queryParams.searchTerm, "i"),
              },
            },
            {
              "userData.lastName": {
                $regex: new RegExp(queryParams.searchTerm, "i"),
              },
            },
            {
              "userData.email": {
                $regex: new RegExp(queryParams.searchTerm, "i"),
              },
            },
          ],
        },
      });
    }

    pipeline = generateAggregationPipeline(
      queryParams,
      pipeline,
      "updatedAt",
      true
    );
    const result = await getAllQueries(pipeline);

    return OK(res, result, "Successfully fetched all Queries.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}

export async function deleteQueryController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType === USER_TYPE.CUSTOMER) {
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }

    const { _id } = req.query;
    const queryData = await deleteQuery(_id);
    return OK(res, queryData, "Successfully fetched all Enquiries.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}

export async function raiseQueryController(req, res) {
  try {
    const { queryType, userInfo, vendorInfo } = req.body;

    // Validate vendor
    const vendorDetails = await checkVendorService({
      _id: new Types.ObjectId(vendorInfo),
    });

    if (!vendorDetails) {
      return ERROR(res, null, "Vendor not found !!");
    }

    const result = await registerQuery(req.body);

    const emailForVendorPayload = {
      recepientMail: vendorDetails.email,
      template:
        queryType !== "booking"
          ? EMAIL_CONSTANTS.ENQUIRY
          : EMAIL_CONSTANTS.BOOKING,
      userEmail: result.userInfo.email,
      userMessage: result.queryData.message,
      userPhoneNumber: userInfo.phoneNumber,
    };

    const emailForAdminPayload = {
      recepientMail: process.env.CLIENT_EMAIL,
      template: EMAIL_CONSTANTS.ADMINENQUIRY,
      userEmail: result.userInfo.email,
      userMessage: result.queryData.message,
      userPhoneNumber: userInfo.phoneNumber,
    };
    await Promise.all([
      sendMail(emailForVendorPayload),
      sendMail(emailForAdminPayload),
    ]);

    return OK(res, result, "Successfully registered enquiry.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}
export async function contactUsController(req, res) {
  try {
    const data = req.body;
    if (Object.keys(data).length === 0) {
      return BAD(res, null, "No data received !!");
    }

    const result = await registerQuery(data);
    await sendMail({
      recepientMail: process.env.CLIENT_EMAIL,
      template: EMAIL_CONSTANTS.SUPPORT,
      userName: result.userInfo.userName || "",
      userEmail: result.userInfo.email,
      userMessage: result.queryData.message || "",
      userPhoneNumber: result.userInfo.phoneNumber
        ? `+91${result.userInfo.phoneNumber}`
        : "",
    });

    return OK(res, result, "Successfully registered enquiry.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}

export async function resolveQueryController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType === USER_TYPE.CUSTOMER) {
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }
    const { _id } = req.query;
    const queryData = await resolveQuery(_id);
    return OK(res, queryData, "Enquiry updated successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}

export async function sendBudgetEnquiryMailtoAdmin(req, res) {
  try {
    const { user } = req;

    if (!user || user.userType === USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }
    const { vendorList, payload } = req.body;

    const createVendorsList = (vendorsList) => {
      let vendorNameString = "The list of vendors are:";
      vendorsList.forEach((vendor, index) => {
        vendorNameString += `${index + 1}. "${process.env.FE_BASE_URL}${vendor.vendorDetailUrl}">${vendor.vendorName}`;
      });

      return vendorNameString;
    };
    const vendorsListHtml = createVendorsList(vendorList);

    const result = await registerQuery({
      ...payload,
    });

    await sendMail({
      recepientMail: process.env.CLIENT_EMAIL,
      template: EMAIL_CONSTANTS.ADMIN_BUDGET_ENQUIRY,
      templateId: process.env.SENDGRID_BUDGET_ENQUIRY_TEMPLATE_ID,
      userName: `${user._doc.firstName} ${user._doc.lastName}`,
      userEmail: user._doc.email,
      userPhoneNumber: user._doc.phoneNumber,
      VenderList: vendorsListHtml,
    });

    return OK(res, result, "");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong");
  }
}

export async function careerFormController(req, res) {
  try {
    const data = req.body;
    const resume = req.file;

    if (!data.userName || !data.email || !data.phoneNumber || !data.message) {
      return BAD(res, null, "All fields are required.");
    }

    const attachments = [];
    if (resume) {
      const resumePath = path.resolve(resume.path);
      const base64Content = fs.readFileSync(resumePath).toString("base64");
      attachments.push({
        content: base64Content,
        filename: resume.originalname || "Resume.pdf",
        type: resume.mimetype || "application/pdf",
        disposition: "attachment",
      });
    }

    const result = await sendMail({
      recepientMail: process.env.CLIENT_EMAIL,
      template: EMAIL_CONSTANTS.CAREER,
      userName: data.userName,
      userEmail: data.email,
      userPhoneNumber: data.phoneNumber,
      userMessage: data.message,

      attachments,
    });

    if (resume) {
      fs.unlinkSync(resume.path);
    }

    if (!result) {
      return UNKNOWN(res, null, "Failed to send email.");
    }
    return OK(res, result, "Successfully submitted career form.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong!");
  }
}
