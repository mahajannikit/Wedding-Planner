import "../config/dotenv";
import { verify } from "jsonwebtoken";
import AdminModel from "../mongoDB/models/adminModel";
import UserModel from "../mongoDB/models/userModel";
import VendorModel from "../mongoDB/models/vendorModel";
import { UNAUTHORIZED } from "../utils/responseHelper";
import { USER_TYPE } from "../lib/auth.constant";

const auth = async (req, res, next) => {
  try {
    const headToken = req.header("Authorization"); // getting token from header and removing bearer from it
    const token = headToken?.replace("Bearer ", "");

    if (!token) {
      const error = "Authorization token not found !!";
      return UNAUTHORIZED(res, null, error);
    }

    let user;
    const decode = verify(token, process.env.SECRET_KEY); // token verification

    switch (decode.userType) {
      case USER_TYPE.ADMIN:
        user = await AdminModel.findOne({ _id: decode._id });
        break;
      case USER_TYPE.CUSTOMER:
        user = await UserModel.findOne({ _id: decode._id });
        break;
      case USER_TYPE.VENDOR:
        user = await VendorModel.findOne({ _id: decode._id });
        break;

      default:
        break;
    }

    if (!user) {
      const error = "Invalid authorization token !!";
      return UNAUTHORIZED(res, null, error);
    }
    req.user = { ...user, userType: decode.userType };
    return next();
  } catch (error) {
    return UNAUTHORIZED(res, error, "Something went wrong.");
  }
};

export default auth;
