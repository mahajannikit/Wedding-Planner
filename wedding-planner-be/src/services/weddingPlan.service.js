import { Types } from "mongoose";
import WeddingPlanModel from "../mongoDB/models/weddingPlanModel";

export async function createWeddingPlan(data) {
  const doc = new WeddingPlanModel(data);
  await doc.save();
  return doc;
}

export async function getPlansByVendorId(vendorId) {
  return WeddingPlanModel.find({ vendorId: new Types.ObjectId(vendorId) })
    .populate("location")
    .populate("category")
    .sort({ createdAt: -1 });
}

export async function getPublicPlans(query = {}) {
  const match = { isActive: true, ...query };
  return WeddingPlanModel.find(match)
    .populate("location")
    .populate("category")
    .populate("vendorId", "businessName profileImage email vendorSlug activeStatus")
    .sort({ createdAt: -1 });
}

export async function getPlanById(planId) {
  return WeddingPlanModel.findById(planId)
    .populate("location")
    .populate("category")
    .populate("vendorId");
}

export async function updateWeddingPlanForVendor(planId, vendorId, data) {
  const filter = {
    _id: new Types.ObjectId(planId),
    vendorId: new Types.ObjectId(vendorId),
  };
  return WeddingPlanModel.findOneAndUpdate(filter, { $set: data }, { new: true })
    .populate("location")
    .populate("category")
    .populate("vendorId", "businessName profileImage email vendorSlug activeStatus");
}

export async function deleteWeddingPlanForVendor(planId, vendorId) {
  return WeddingPlanModel.findOneAndDelete({
    _id: new Types.ObjectId(planId),
    vendorId: new Types.ObjectId(vendorId),
  });
}
