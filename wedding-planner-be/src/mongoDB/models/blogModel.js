import { Schema, model } from "mongoose";

const blogSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 5,
    },
    slug: {
      type: String,
      unique: true,
      required: true,
    },
    author: {
      type: String,
      required: true,
      minlength: 2,
    },
    readTime: {
      type: Number,
      required: true,
      minimum: 1,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "CommonCategoryModel",
      required: true,
    },
    tags: [
      {
        type: Schema.Types.ObjectId,
        ref: "TagModel",
      },
    ],
    description: {
      type: String,
      required: true,
    },
    banner: {
      type: String,
    },
    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const BlogModel = model("BlogModel", blogSchema);
export default BlogModel;
