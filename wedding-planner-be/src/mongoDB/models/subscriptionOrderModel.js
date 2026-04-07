import mongoose from "mongoose";

// Define the SubscriptionOrder schema
const SubscriptionOrderSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId, // Reference to the User model (customer)
      ref: "User", // Reference to the User model
      required: true, // This field is required
      index: true, // Added an index for faster lookup
    },
    planName: {
      type: String, // Plan ID (like 'basic-plan', 'premium-plan')
      required: true, // This field is required
      enum: ["Monthly", "Yearly"], // Optional: List of predefined plans
    },
    totalPrice: {
      type: Number, // Total price (in smallest currency unit, like paise or cents)
      required: true, // This field is required
    },
    paymentStatus: {
      type: String, // Payment status (pending, completed, failed, etc.)
      enum: ["pending", "failed", "success"],
      default: "pending",
    },
    orderStatus: {
      type: String, // Order status (created, in_progress, completed, etc.)
      enum: [
        "pending",
        "confirmed",
        "in_process",
        "cancelled",
        "dispatched",
        "completed",
      ],
      default: "pending",
    },
    paymentDetails: {
      id: { type: String }, // Payment ID from Razorpay or similar gateway
      method: { type: String }, // Payment method (e.g., card, UPI, net banking)
      status: { type: String }, // Status of the payment (e.g., success, failed)
      captured: { type: Boolean }, // Whether the payment was captured
      amount: { type: Number }, // Payment amount
    },
    errorDetails: {
      code: { type: String }, // Error code from payment gateway
      message: { type: String }, // Error message
      details: { type: Object }, // Additional details (optional)
    },
  },
  {
    timestamps: true, // Automatically manage createdAt and updatedAt fields
  }
);

// Create an index for `planId` for better query performance
SubscriptionOrderSchema.index({ planName: 1 });

// Create and export the SubscriptionOrder model
const SubscriptionOrder = mongoose.model(
  "SubscriptionOrder",
  SubscriptionOrderSchema
);

export default SubscriptionOrder;
