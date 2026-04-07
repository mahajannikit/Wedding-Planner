import { Schema, model } from "mongoose";

const weddingPlanSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    images: {
      type: [String],
      default: [],
    },
    location: {
      type: Schema.Types.ObjectId,
      ref: "CityModel",
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "VendorCategoryModel",
      required: true,
    },
    vendorId: {
      type: Schema.Types.ObjectId,
      ref: "VendorModel",
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const WeddingPlanModel = model("WeddingPlanModel", weddingPlanSchema);
export default WeddingPlanModel;
