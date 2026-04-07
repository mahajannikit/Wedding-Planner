import { Schema, model } from "mongoose";

const subTagSchema = new Schema({
  subTagLabel: { type: String, required: true },
  subTagSlug: { type: String, required: true },
  subTagDescription: { type: String, required: false },
});

const tagSchema = new Schema(
  {
    tagLabel: { type: String, required: true },
    tagSlug: { type: String, required: true },
    tagDescription: { type: String, required: false },
    subTags: {
      type: [subTagSchema],
      validate: {
        validator(v) {
          return v.length === 0 || v.every((subTag) => subTag.subTagLabel);
        },
        message: "If subTags are provided, each must have a subTagLabel.",
      },
    },
    views:{
      type:Number,
      default:0
    }
  },
  { timestamps: true }
);

const TagModel = model("TagModel", tagSchema);
export default TagModel;
