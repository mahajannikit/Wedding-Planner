import { Schema, model, Types } from "mongoose";
import { QUERY_TYPE } from "../../lib/enquiry.constants";
import { validateEmail } from "../../utils/commonFunctions";

const querySchema = new Schema(
  {
    queryData: {
      message: { type: String, required: [true, "Please add a comment"] },
      eventDateTime: { type: Date },
      serviceType: { type: String, trim: true },
    },
    queryType: {
      type: String,
      enum: Object.values(QUERY_TYPE),
      required: true,
    },
    userInfo: {
      userId: {
        type: Types.ObjectId,
        ref: "UserModel",
        required: false,
      },
      userName: {
        type: String,
        trim: true,
      },
      phoneNumber: { type: Number, length: 12, trim: true },
      communicationPreference: { type: String, enum: ["email", "number"] },
      email: {
        type: String,
        trim: true,
        required: true,
        validate: [validateEmail, "Please fill a valid email address"],
      },
    },
    vendorInfo: {
      type: Types.ObjectId,
      ref: "VendorModel",
      required: false,
    },
    resolvedStatus: {
      type: Boolean,
      default: false,
    },
    budgetWeddingVendors: [
      {
        type: Types.ObjectId,
        ref: "VendorModel",
      },
    ],
  },
  { timestamps: true }
);

const QueryModel = model("QueryModel", querySchema);
export default QueryModel;
