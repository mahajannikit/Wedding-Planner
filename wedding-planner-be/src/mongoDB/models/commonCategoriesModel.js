import { Schema, model } from "mongoose";

const commonCategorySchema = new Schema(
  {
    categoryName: {
      type: String,
      required: true,
    },
    categorySlug: {
      type: String,
      required: true,
    },
    categoryType: {
      type: String,
      enum: ["blogCategory", "weddingTheme", "weddingCulture"],
      required: true,
    },
    description: {
      type: String,
      required: false,
    },
    banner: {
      type: String,
      required: false, // banner image url
    },
  },
  { timestamps: true }
);

const CommonCategoryModel = model("CommonCategoryModel", commonCategorySchema);
export default CommonCategoryModel;
