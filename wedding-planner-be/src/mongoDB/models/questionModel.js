import { Schema, model } from "mongoose";

const questionSchema = new Schema(
  {
    questionLabel: {
      type: String,
      required: true,
    },
    questionCategory: {
      type: String,
      enum: ["MAIN_SERVICES", "SUB_SERVICES", "OTHERS"],
      default : "OTHERS"
    },
    answerType: {
      type: String,
      enum: ["radio", "checkbox", "text"],
      required: true,
    },
    options: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    vendorCategoriesIds: [
      {
        type: Schema.Types.ObjectId,
        ref: "VendorCategoryModel",
        required: true,
      },
    ],
  },
  { timestamps: true }
);
export default model("QuestionModel", questionSchema);
