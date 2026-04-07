import { genSalt, hash } from "bcrypt";
import mongoose from "mongoose";
import UserModel from "../mongoDB/models/userModel";
import EnquiryModel from "../mongoDB/models/queryModel";
import AdminModel from "../mongoDB/models/adminModel";
import VendorModel from "../mongoDB/models/vendorModel";
import VendorCategoryModel from "../mongoDB/models/vendorCatagoryModel";

// @ Admin Auth

export async function checkAdminService(reqData) {
  const data = await AdminModel.findOne(reqData);
  return data;
}

export async function createAdminService(userData) {
  const newUser = new AdminModel(userData);
  const salt = await genSalt();
  const hashedPassword = await hash(newUser.password, salt);
  const verificationToken = await hash(newUser.email, salt);
  newUser.verificationToken = verificationToken;
  newUser.password = hashedPassword;
  await newUser.save();
  return newUser;
}

export async function updateAdminService(userData, updatedData) {
  const data = await AdminModel.findOneAndUpdate(userData, {
    $set: updatedData,
  });
  return data;
}

export async function checkAdminToken(_id) {
  const data = await AdminModel.findOne({
    _id: new mongoose.Types.ObjectId(_id),
  });
  return data;
}

export async function getAllUsers(query) {
  const [users] = await UserModel.aggregate(query);
  return users;
}

export async function getAllVendors(query) {
  const [vendors] = await VendorModel.aggregate(query);
  return vendors;
}
export async function deleteUser(_id, status) {
  const user = await UserModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    {
      isActive: status,
    },
    {
      new: true,
    }
  );
  return user;
}
export async function deleteVendor(_id) {
  const user = await VendorModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    {
      isActive: false,
    }
  );
  return user;
}

// Dashboard services
export async function getDashboardCountData(queryParam) {
  const data = await VendorModel.aggregate(queryParam);
  return data;
}
export async function getVendorCountByCategoryService(query) {
  const data = await VendorCategoryModel.aggregate(query);
  return data;
}
export async function getAllEnquiryData(queryParams) {
  const data = await EnquiryModel.aggregate(queryParams);
  return data;
}
export async function updateVendorActiveStatus(_id, updateData) {
  const data = await VendorModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    { $set: updateData },
    { new: true }
  );
  data.password = "";
  return data;
}
export async function updateUserActiveStatus(_id, updateData) {
  const data = await UserModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    { $set: updateData },
    { new: true }
  );
  data.password = "";
  return data;
}
export const findExpiringSubscriptions = async (startDate, endDate) =>
  VendorModel.aggregate([
    {
      $match: {
        subscriptionEndDate: {
          $gt: startDate,
          $lte: endDate,
        },
      },
    },
    {
      $project: {
        _id: 0,
        businessName: 1,
        subscriptionEndDate: 1,
        email: 1,
      },
    },
  ]);
