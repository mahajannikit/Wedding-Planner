import { Types } from "mongoose";
import ReviewModel from "../mongoDB/models/reviewModel";

export async function checkReview(reviewData) {
  const data = await ReviewModel.findOne(reviewData);
  return data;
}
export async function createReview(reviewData) {
  const finalData = new ReviewModel(reviewData);
  await finalData.save();
  return finalData;
}
export async function deleteReview(reviewId, toggle) {
  const data = await ReviewModel.findByIdAndUpdate(
    {
      _id: new Types.ObjectId(reviewId),
    },
    {
      $set: { activeStatus: toggle },
    }
  );
  return data;
}
export async function getAllReviews(query) {
  const [data] = await ReviewModel.aggregate(query);
  return data;
}
