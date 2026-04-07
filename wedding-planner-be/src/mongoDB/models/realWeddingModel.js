import { Schema, model } from "mongoose";

const realWeddingSchema = new Schema(
  {
    slug: {
      type: String,
      unique: true,
      required: true,
    },
    weddingThemeId: {
      type: Schema.Types.ObjectId,
      ref: "CommonCategoryModel",
      required: true,
    },
    weddingCultureId: {
      type: Schema.Types.ObjectId,
      ref: "CommonCategoryModel",
      required: true,
    },
    groomName: { type: String, required: true },
    brideName: { type: String, required: true },
    title: { type: String, required: true },
    weddingDate: { type: String, required: true },
    weddingCity: {
      type: Schema.Types.ObjectId,
      ref: "cityModel",
      required: true,
    },
    taggedVendors: [
      {
        type: Schema.Types.ObjectId,
        ref: "VendorModel",
      },
    ],
    description: { type: String, required: true },
    tags: [
      {
        type: Schema.Types.ObjectId,
        ref: "TagModel",
      },
    ],
    banner: { type: String, required: true },
    thumbnail: { type: String, required: true },
    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const RealWeddingModel = model("RealWeddingModel", realWeddingSchema);
export default RealWeddingModel;
