import { Schema, model } from "mongoose";
import { validateEmail } from "../../utils/commonFunctions";

const vendorSchema = new Schema(
  {
    businessName: {
      type: String,
      required: true,
    },
    vendorSlug: {
      type: String,
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "VendorCategoryModel",
      required: true,
    },
    subCategory: [
      {
        type: Schema.Types.ObjectId,
      },
    ],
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
    phoneNumber: {
      type: Number,
      length: 12,
      required: true,
      trim: true,
    },
    activeStatus: {
      type: String,
      enum: ["inactive", "pending", "active"],
      default: "pending",
    },
    state: {
      type: Schema.Types.ObjectId,
      ref: "StateModel",
      required: true,
    },
    city: {
      type: Schema.Types.ObjectId,
      ref: "CityModel",
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    contactPersonName: {
      type: String,
      required: false,
    },
    isSubscriptionActive: {
      type: Boolean,
      default: false,
    },
    subscriptionStartDate: {
      type: Date,
      default: null,
    },
    subscriptionEndDate: {
      type: Date,
      default: null,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    mainPrice: {
      type: Number,
      default: 0,
    },
    websiteLink: {
      type: String,
      default: null,
    },
    facebookURL: {
      type: String,
      default: null,
    },
    igURL: {
      type: String,
      default: null,
    },
    youtubeURL: {
      type: String,
      default: null,
    },
    aboutVendor: {
      type: String,
      default: null,
    },
    exactAddress: {
      type: String,
      required: false,
    },
    otherCities: [
      {
        type: Schema.Types.ObjectId,
      },
    ],
    additionalQA: [
      {
        questionId: {
          type: Schema.Types.ObjectId,
          ref: "QuestionModel",
          required: true,
        },
        answer: {
          type: Schema.Types.Mixed,
          required: true,
        },
      },
    ],
    verificationToken: {
      type: String,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    profileImage: {
      type: String,
      default: "",
      required: false,
    },
    views: {
      type: Number,
      default: 0,
    },
    mainServicePrice: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const VendorModel = model("VendorModel", vendorSchema);

export default VendorModel;
