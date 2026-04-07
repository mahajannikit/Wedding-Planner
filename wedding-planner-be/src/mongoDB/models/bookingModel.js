import { Schema, model } from "mongoose";

const bookingSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "UserModel",
      required: true,
    },
    vendorId: {
      type: Schema.Types.ObjectId,
      ref: "VendorModel",
      required: true,
    },
    planId: {
      type: Schema.Types.ObjectId,
      ref: "WeddingPlanModel",
      required: true,
    },
    bookingDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
    note: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const BookingModel = model("BookingModel", bookingSchema);
export default BookingModel;
