import { Schema, model } from "mongoose";
import { validateEmail } from "../../utils/commonFunctions";

const adminSchema = new Schema(
  {
    firstName: {
      type: String,
      trim: true,
      required: true,
    },
    lastName: {
      type: String,
      trim: true,
      required: false,
    },
    email: {
      type: String,
      unique: true,
      trim: true,
      required: true,
      validate: [validateEmail, "Please fill a valid email address"],
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please fill a valid email address",
      ],
    },
    password: {
      type: String,
      trim: true,
      required: true,
    },
    verificationToken: {
      type: String,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    role: {
      type: String,
      enum: ["superAdmin", "subAdmin"],
      default: "subAdmin",
      required: true,
    },
  },
  { timestamps: true }
);

const AdminModel = model("AdminModel", adminSchema);
export default AdminModel;
