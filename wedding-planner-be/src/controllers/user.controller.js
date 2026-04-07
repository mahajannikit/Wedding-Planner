import mongoose from "mongoose";
import moment from "moment-timezone";

import { compare, genSalt, hash } from "bcrypt";
import { sign, verify as _verify } from "jsonwebtoken";
import {
  checkUserService,
  createUserService,
  updateUserService,
  getUserById,
} from "../services/user.service";
import { OK, ERROR, UNAUTHORIZED, UNKNOWN, BAD } from "../utils/responseHelper";
import { sendMail } from "../config/emailConfig";
import { USER_TYPE } from "../lib/auth.constant";
import {
  checkVendorService,
  updateVendorService,
} from "../services/vendor.service";
import { EMAIL_CONSTANTS } from "../lib/email.constants";
import {
  checkAdminService,
  updateAdminService,
} from "../services/admin.service";
import {
  deleteS3FilesWhenError,
  deleteS3ObjectsByLocation,
} from "../utils/s3.utils";

export async function userLoginController(req, res) {
  try {
    const reqData = req.body;
    const userData = await checkUserService({
      email: reqData.email,
    });

    if (!userData) {
      return ERROR(res, null, "User doesn't exist.");
    }

    const comparePassword = await compare(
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
        "Account is blocked, please contact administrator."
      );
    }

    const jwtAccessToken = sign(
      {
        _id: userData._id.toString(),
        userType: USER_TYPE.CUSTOMER,
      }, // payload
      process.env.SECRET_KEY, // JWT secret key
      { expiresIn: "3d" }
    );

    userData.password = ""; // Clear sensitive data before sending

    const currentDateTime = moment()
      .tz("Asia/Kolkata")
      .format("YYYY-MM-DD HH:mm:ss");

    // Log the email value

    await sendMail({
      recepientMail: process.env.CLIENT_EMAIL,
      template: EMAIL_CONSTANTS.USER_SIGNUP_ADMIN,
      userName: `${userData.firstName} ${userData.lastName}`,
      dateTime: `${currentDateTime}`,
    });

    return OK(res, { userData, jwtAccessToken }, "Signed in successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}
export async function userSignUpController(req, res) {
  try {
    const reqData = req.body;

    const salt = await genSalt();
    reqData.password = await hash(reqData.password, salt);

    const userExists = await checkUserService({
      email: reqData.email,
    });

    if (userExists) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "User already exists.");
    }

    const profile =
      req.files?.profileImage && req.files?.profileImage[0]?.location;
    if (profile) {
      reqData.profileImage = profile;
    }

    const userData = await createUserService(reqData);
    const jwtAccessToken = sign(
      {
        _id: userData._id.toString(),
        userType: USER_TYPE.CUSTOMER,
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "3d",
      }
    );
    const verificationToken = sign(
      {
        _id: userData._id.toString(),
        userType: "CUSTOMER",
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "30m",
      }
    );
    const link = `${process.env.FE_BASE_URL}/email-verification?token=${verificationToken}`;
    await sendMail({
      template: EMAIL_CONSTANTS.USER_SIGNUP,
      userName: `${userData.firstName} ${userData.lastName}`,
      recepientMail: userData.email,
    });
    await sendMail({
      link,
      template: EMAIL_CONSTANTS.VERIFICATION,
      userName: `${userData.firstName} ${userData.lastName}`,
      recepientMail: userData.email,
    });
    return OK(res, { userData, jwtAccessToken }, "User created Successfully.");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}
export async function verifyEmailController(req, res) {
  try {
    const verificationToken = req.query.token;
    const verificationUser = _verify(verificationToken, process.env.SECRET_KEY);

    if (!verificationUser) {
      return ERROR(
        res,
        {
          message: "email not verified",
        },
        "Token exprired !!"
      );
    }
    if (verificationUser.userType === USER_TYPE.VENDOR) {
      const userExists = await checkVendorService({
        _id: new mongoose.Types.ObjectId(verificationUser._id),
      });
      if (!userExists) {
        return ERROR(
          res,
          {
            message: "email not verified",
          },
          "User doesnot exists !!"
        );
      }
      const updatedUser = await updateVendorService(
        {
          _id: new mongoose.Types.ObjectId(userExists?._id),
        },
        {
          isVerified: true,
        }
      );
      return OK(
        res,
        { updatedUser, message: "User verified successfully" },
        "Account Verified successfully."
      );
    }

    const userData = await checkUserService({
      _id: new mongoose.Types.ObjectId(verificationUser?._id),
    });

    if (!userData) {
      return ERROR(
        res,
        {
          message: "email not verified",
        },
        "User not found !!"
      );
    }
    const updatedUser = await updateUserService(
      {
        _id: new mongoose.Types.ObjectId(userData?._id),
      },
      {
        isVerified: true,
      }
    );

    return OK(
      res,
      { updatedUser, message: "User verified successfully" },
      "Account Verified successfully."
    );
  } catch (error) {
    if (error.message === "jwt expired") {
      return ERROR(res, { message: "Token expired" }, "User token expired !!");
    }
    return UNKNOWN(res, error, "Something went wrong, please try again later.");
  }
}
export async function requestResetPasswordController(req, res) {
  try {
    const { email } = req.body;
    const userDetails = await checkUserService({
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
    const link = `${process.env.FE_BASE_URL}/reset-password/${resetToken}?userType=${USER_TYPE.CUSTOMER}`;

    const result = await sendMail({
      link,
      template: EMAIL_CONSTANTS.FORGET_PASSWORD,
      recepientMail: userDetails.email,
      userName: `${userDetails.firstName} ${userDetails.lastName}`,
    });
    return OK(res, result, "Please check your mail to continue the process.");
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
    const user = await checkUserService({
      _id: new mongoose.Types.ObjectId(_id),
    });
    if (!user) {
      return ERROR(res, null, "User not found");
    }
    const data = await updateUserService(
      { _id: new mongoose.Types.ObjectId(_id) },
      { password: hashPassword }
    );
    return OK(res, data, "Password has been updated.");
  } catch (error) {
    return ERROR(res, error, "Something went wrong, please try again later.");
  }
}

export async function updateUserController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType === USER_TYPE.VENDOR) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }
    const data = req.body;
    const { _id } = req.query;

    const isUserExist = await checkUserService({
      _id: new mongoose.Types.ObjectId(_id),
    });

    if (!isUserExist) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "User not found");
    }

    const profile = req.files?.profileImage[0]?.location;
    if (profile) {
      data.profileImage = profile;
    }

    const result = await updateUserService(
      {
        _id: new mongoose.Types.ObjectId(_id),
      },
      data
    );
    if (profile && isUserExist?.profileImage) {
      await deleteS3ObjectsByLocation(isUserExist.profileImage);
    }
    return OK(res, result, "Profile updated Successfully !!");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Error updating the profile !!");
  }
}

export async function changePasswordController(req, res) {
  try {
    const { user } = req;
    const { _id } = req.query;
    const reqBody = req.body;

    if (!user) {
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }

    let isUserExist = null;

    switch (user.userType) {
      case USER_TYPE.CUSTOMER:
        isUserExist = await checkUserService({
          _id: new mongoose.Types.ObjectId(_id),
        });
        break;
      case USER_TYPE.VENDOR:
        isUserExist = await checkVendorService({
          _id: new mongoose.Types.ObjectId(_id),
        });
        break;
      case USER_TYPE.ADMIN:
        isUserExist = await checkAdminService({
          _id: new mongoose.Types.ObjectId(_id),
        });
        break;

      default:
        break;
    }

    if (!isUserExist) {
      return ERROR(res, null, "User doesn't exists.");
    }

    const comparePassword = await compare(
      reqBody.currentPassword, // input password
      isUserExist.password // saved password
    );

    if (!comparePassword) {
      return ERROR(res, null, "Current password didn't match");
    }

    const salt = await genSalt();
    const hashPassword = await hash(reqBody.newPassword, salt);

    let result = null;

    switch (user.userType) {
      case USER_TYPE.CUSTOMER:
        result = await updateUserService(
          {
            _id: new mongoose.Types.ObjectId(_id),
          },
          { password: hashPassword }
        );

        break;
      case USER_TYPE.VENDOR:
        result = await updateVendorService(
          {
            _id: new mongoose.Types.ObjectId(_id),
          },
          { password: hashPassword }
        );
        break;
      case USER_TYPE.ADMIN:
        result = await updateAdminService(
          {
            _id: new mongoose.Types.ObjectId(_id),
          },
          { password: hashPassword }
        );
        break;

      default:
        break;
    }
    return OK(res, result, "Password changed Successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error updating the password !!");
  }
}

export async function getUserByIdController(req, res) {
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
    const result = await getUserById({
      _id: new mongoose.Types.ObjectId(_id),
    });
    return OK(res, result, "Successfully fetched user !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error getting user details !!");
  }
}

export async function resendVerificationMail(req, res) {
  try {
    const { user } = req;
    if (!user) {
      return BAD(res, null, "User data not found !!");
    }
    const userData = user?._doc;
    const verificationToken = sign(
      {
        _id: userData?._id.toString(),
        userType: user.userType,
      },
      process.env.SECRET_KEY,
      {
        expiresIn: "30m",
      }
    );
    const link = `${process.env.FE_BASE_URL}/email-verification?token=${verificationToken}`;
    await await sendMail({
      link,
      template: EMAIL_CONSTANTS.VERIFICATION,
      userName: `${userData.firstName} ${userData.lastName}`,
      recepientMail: userData.email,
    });
    return OK(res, null, "Verification link sent successfully !!");
  } catch (error) {
    return UNKNOWN(
      res,
      error,
      "Something went  wrong while sending verification mail !!"
    );
  }
}
