import Razorpay from "razorpay";
import { Types } from "mongoose";
import { PAYMENT_STATUS, ORDER_STATUS } from "../lib/order.constants"; // Make sure to adjust these imports based on your project
import SubscriptionOrder from "../mongoDB/models/subscriptionOrderModel";
import VendorModel from "../mongoDB/models/vendorModel";

const razorpayId = process.env.RAZORPAY_ID?.trim();
const razorpaySecret = process.env.RAZORPAY_SECRET?.trim();
const razorpayEnabled = Boolean(razorpayId && razorpaySecret);

// Razorpay client must not be initialized with missing keys.
// If env vars are missing, we disable Razorpay so the backend can boot.
let paymentInstance = null;
if (razorpayEnabled) {
  paymentInstance = new Razorpay({
    key_id: razorpayId,
    key_secret: razorpaySecret,
  });
} else {
  // eslint-disable-next-line no-console
  console.warn(
    "Razorpay disabled: missing environment variables (RAZORPAY_ID / RAZORPAY_SECRET)"
  );
}

export const createSubscriptionOrderService = async (
  customerId,
  planName,
  totalPrice
) => {
  try {
    const order = new SubscriptionOrder({
      customerId,
      planName,
      totalPrice,
    });
    return await order.save();
  } catch (error) {
    throw new Error("Failed to create subscription order");
  }
};

export async function createPayment(paymentData) {
  if (!paymentInstance) {
    // eslint-disable-next-line no-console
    console.warn("Razorpay createPayment skipped: Razorpay is disabled.");
    return null;
  }
  try {
    const payment = await paymentInstance.orders.create(paymentData);
    return payment;
  } catch (error) {
    throw new Error("Failed to create payment via Razorpay");
  }
}

export async function updateOrderStatus(orderId, updateData) {
  const result = await SubscriptionOrder.findByIdAndUpdate(orderId, {
    $set: updateData,
  });
  return result;
}

export const findSubscriptionOrderByRazorpayOrderId = async (data) =>
  SubscriptionOrder.findOne(data);

export const updateSubscriptionOrderStatus = async (
  orderId,
  paymentDetails,
  paymentData,
  errorData
) => {
  try {
    const paymentStatus =
      paymentDetails.status === "captured"
        ? PAYMENT_STATUS.SUCCESS
        : PAYMENT_STATUS.FAILURE;

    const orderStatus =
      paymentDetails.status === "captured"
        ? ORDER_STATUS.CONFIRM
        : ORDER_STATUS.PENDING;

    const updatedOrder = await SubscriptionOrder.findByIdAndUpdate(
      orderId,
      {
        razorpayPaymentId: paymentDetails.id,
        razorpayOrderId: paymentDetails.order_id,
        paymentStatus,
        orderStatus,
        paymentDetails: {
          ...paymentData,
          acquirerData: paymentDetails.acquirer_data.bank_transaction_id,
        },
        errorDetails: { ...errorData },
      },

      { new: true }
    );

    if (
      paymentStatus === PAYMENT_STATUS.SUCCESS &&
      orderStatus === ORDER_STATUS.CONFIRM
    ) {
      const clientId = updatedOrder.customerId;

      if (!Types.ObjectId.isValid(clientId)) {
        throw new Error("Invalid customerId provided");
      }

      const vendor = await VendorModel.findById(clientId);

      if (!vendor) {
        throw new Error("Vendor not found");
      }

      const subscriptionDuration =
        updatedOrder.planName === "Monthly" ? 30 : 365;
      const now = new Date();
      const subscriptionEndDate = new Date(now);
      subscriptionEndDate.setDate(now.getDate() + subscriptionDuration);

      vendor.isSubscriptionActive = true;
      vendor.subscriptionStartDate = now;
      vendor.subscriptionEndDate = subscriptionEndDate;

      await vendor.save();

      return { vendor };
    }

    return { updatedOrder };
  } catch (error) {
    throw new Error("Failed to update subscription order status");
  }
};
