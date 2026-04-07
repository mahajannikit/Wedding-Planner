/* eslint-disable no-shadow */
/* eslint-disable no-return-assign */
import { createHmac } from "crypto";
import { Types } from "mongoose";

import {
  createSubscriptionOrderService,
  createPayment,
  findSubscriptionOrderByRazorpayOrderId,
  updateSubscriptionOrderStatus,
} from "../services/subscriptionOrder.service";
import { BAD, OK, UNAUTHORIZED, UNKNOWN } from "../utils/responseHelper";
import { USER_TYPE } from "../lib/auth.constant";
import { ERROR_DETAILS, PAYMENT_DETAILS } from "../lib/order.constants";

export async function createSubscriptionOrder(req, res) {
  try {
    const { user } = req;
    if (
      !user ||
      ![USER_TYPE.CUSTOMER, USER_TYPE.VENDOR].includes(user.userType)
    ) {
      return UNAUTHORIZED(res, null, "Unauthorized User!");
    }

    const { customerId, planName, totalPrice } = req.body;
    if (!customerId || !planName || !totalPrice) {
      return BAD(res, null, "Missing required fields!");
    }

    const order = await createSubscriptionOrderService(
      customerId,
      planName,
      totalPrice
    );

    const options = {
      amount: totalPrice * 100,
      currency: "INR",
      receipt: order._id.toString(),
    };

    const paymentResult = await createPayment(options);

    return OK(res, paymentResult, "Subscription Order Created Successfully!");
  } catch (error) {
    return UNKNOWN(
      res,
      error.message || error,
      "Something went wrong, please try again!"
    );
  }
}

export async function postPaymentWebhookController(req, res) {
  try {
    const secret = process.env.RAZORPAY_SECRET?.trim();
    const razorpaySignature = req.headers["x-razorpay-signature"];

    if (!secret) {
      // eslint-disable-next-line no-console
      console.warn(
        "Razorpay webhook disabled: missing environment variables (RAZORPAY_SECRET)"
      );
      return BAD(
        res,
        null,
        "Razorpay webhook disabled: missing RAZORPAY_SECRET"
      );
    }

    const isValidSignature = (body, signature, secret) => {
      const shasum = createHmac("sha256", secret);
      shasum.update(JSON.stringify(body));
      const digest = shasum.digest("hex");
      return digest === signature;
    };

    if (!isValidSignature(req.body, razorpaySignature, secret)) {
      return BAD(res, null, "Invalid signature, webhook not from Razorpay!");
    }

    const paymentDetails = req.body?.payload?.payment?.entity;

    if (
      !paymentDetails ||
      !paymentDetails.notes?.orderId ||
      !paymentDetails.status
    ) {
      return BAD(
        res,
        null,
        "Invalid payment details provided in webhook payload!"
      );
    }

    const subscriptionOrder = await findSubscriptionOrderByRazorpayOrderId({
      _id: new Types.ObjectId(paymentDetails?.notes?.orderId),
    });

    if (!subscriptionOrder) {
      return BAD(
        res,
        null,
        "Subscription order not found for the provided Razorpay order_id!"
      );
    }

    const orderId = subscriptionOrder._id;
    const paymentData = {};
    const errorData = {};

    // Map payment and error details
    PAYMENT_DETAILS.forEach(
      (item) => (paymentData[item] = paymentDetails[item] || null)
    );
    ERROR_DETAILS.forEach(
      (item) => (errorData[item] = paymentDetails[item] || null)
    );

    // Handle payment status
    switch (paymentDetails?.status) {
      case "captured":
      case "failed":
        await updateSubscriptionOrderStatus(
          orderId,
          paymentDetails,
          paymentData,
          errorData
        );
        break;
      default:
        return UNKNOWN(res, null, "Unrecognized payment status");
    }

    return OK(res, null, "Signature verified, details received!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again later!");
  }
}
