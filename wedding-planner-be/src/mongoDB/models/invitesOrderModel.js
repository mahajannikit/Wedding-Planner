import { model, Schema } from "mongoose";

const invitesOrder = new Schema(
  {
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "usermodels",
      required: true,
    },
    inviteId: {
      type: Schema.Types.ObjectId,
      ref: "invitemodels",
      required: true,
    },
    quantity: {
      type: Number,
      default: 1,
    },
    pricePerUnit: {
      type: Number,
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    razorpayPaymentId: {
      type: String,
    },
    razorpayOrderId: {
      type: String,
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "failed", "success"],
      default: "pending",
    },
    orderStatus: {
      type: String,
      enum: ["pending","confirmed", "in_process", "cancelled", "dispatched", "completed"],
      default: "pending",
    },
    paymentDetails: {
      method: {
        type: String,
      },
      card: {
        type: Object,
      },
      bank: {
        type: String,
      },
      wallet: {
        type: String,
      },
      vpa: {
        type: String,
      },
    },
    errorDetails: {
      error_code: {
        type: String,
      },
      error_description: {
        type: Object,
      },
      error_source: {
        type: String,
      },
      error_reason: {
        type: String,
      },
      error_step: {
        type: String,
      },
    },
  },
  { timestamps: true }
);
const InvitesOrder = model("InvitesOrderModel", invitesOrder);
export default InvitesOrder;
