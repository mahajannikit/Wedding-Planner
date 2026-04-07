import { Schema, model, Types } from "mongoose";

const reviewSchema = new Schema(
  {
    reviewComment: {
      type: String,
      required: true,
    },
    reviewStar: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
      required: true,
    },
    userId: {
      type: Types.ObjectId,
      ref: "UserModel",
      required: true,
    },
    vendorId: {
      type: Types.ObjectId,
      ref: "VendorModel",
      required: true,
    },
    activeStatus:{
      type:Boolean,
      default:true
    }
  },
  {
    timestamps: true,
  }
);

const ReviewModel = model("ReviewModel", reviewSchema);

export default ReviewModel;
