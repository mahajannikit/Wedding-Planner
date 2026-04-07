import { genSalt, hash } from "bcrypt";
import VendorModel from "../mongoDB/models/vendorModel";
import ViewModel from "../mongoDB/models/viewsModel";

export async function checkVendorService(reqData) {
  const data = await VendorModel.findOne(reqData);
  return data;
}
export async function createVendorService(userData) {
  const newUser = new VendorModel(userData);
  const salt = await genSalt();
  const hashedPassword = await hash(newUser?.password, salt);
  newUser.password = hashedPassword;
  await newUser.save();
  return newUser;
}
export async function updateVendorService(userData, updatedData) {
  const data = await VendorModel.findOneAndUpdate(
    userData,
    {
      $set: updatedData,
    },
    {
      new: true,
    }
  );
  return data;
}

export async function getVendorDashboardData(query) {
  const data = await VendorModel.aggregate(query);
  return data;
}
export async function updateVendorView(vendorId) {
  const data = await VendorModel.findOneAndUpdate(
    vendorId,
    { $inc: { views: 1 } },
    { new: true, upsert: true }
  );
  return data;
}
export async function updateVendorSubscription(currentDate) {
  const result = await VendorModel.updateMany(
    {
      $or: [
        { subscriptionEndDate: { $lt: currentDate } },
        { subscriptionEndDate: null },
      ],
      isSubscriptionActive: true,
    },
    { $set: { isSubscriptionActive: false } }
  );
  return result;
}

export async function getVendorById(query) {
  const data = await VendorModel.findOne(query);
  return data;
}
export async function getDashboardGraphService(query) {
  const data = await ViewModel.aggregate(query);
  return data;
}
