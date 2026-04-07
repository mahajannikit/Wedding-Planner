import { Schema, model } from "mongoose";

const categorySchema = new Schema(
  {
    categoryName: {
      type: String,
      required: true,
    },
    categorySlug: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: false,
    },
    isPrimary: {
      type: Boolean,
      required: false,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      required: false,
      default: false,
    },
    thumbnail: {
      type: String,
      default: "",
      required: false, // image url will be stored here
    },
    banner: {
      type: String,
      default: "",
      required: false, // banner image url
    },
    subCategory: [
      {
        subCategoryName: {
          type: String,
          required: true,
        },
        subCategorySlug: {
          type: String,
          required: true,
        },
        subCategoryDescription: {
          type: String,
          required: false,
        },
        subCategoryThumbnail: {
          type: String,
          default: "",
          required: false, // image url will be stored here
        },
        subCategoryBanner: {
          type: String,
          default: "",
          required: false, // banner image url
        },
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const CategoryModel = model("VendorCategoryModel", categorySchema);

export default CategoryModel;
