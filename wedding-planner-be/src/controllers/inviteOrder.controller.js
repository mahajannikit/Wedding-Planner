import { createHmac } from "crypto";

import { Types } from "mongoose";
import {
  createInviteOrder,
  createPayment,
  updateOrderStatus,
} from "../services/invitesOrder.service";
import { BAD, OK, UNAUTHORIZED, UNKNOWN } from "../utils/responseHelper";
import { USER_TYPE } from "../lib/auth.constant";
import {
  ERROR_DETAILS,
  ORDER_STATUS,
  PAYMENT_DETAILS,
  PAYMENT_STATUS,
} from "../lib/order.constants";

export async function postPaymentaymentWebhookController(req, res) {
  try {
    const secret = process.env.RAZORPAY_SECRET?.trim();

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

    const shasum = createHmac("sha256", secret);
    shasum.update(JSON.stringify(req.body));
    const digest = shasum.digest("hex");
    if (digest !== req.headers["x-razorpay-signature"]) {
      return BAD(res, null, "Invalid signature, webhook not from Razorpay !!");
    }
    const paymentDetails = req.body?.payload?.payment?.entity;
    const paymentData = {};
    const errorData = {};
    // eslint-disable-next-line array-callback-return
    PAYMENT_DETAILS.map((item) => {
      paymentData[item] = paymentDetails[item];
    });
    // eslint-disable-next-line array-callback-return
    ERROR_DETAILS.map((item) => {
      errorData[item] = paymentDetails[item];
    });

    // eslint-disable-next-line default-case
    switch (paymentDetails?.status) {
      case "captured":
        await updateOrderStatus(
          {
            _id: new Types.ObjectId(paymentDetails.notes.orderId),
          },
          {
            razorpayPaymentId: paymentDetails.id,
            razorpayOrderId: paymentDetails.order_id,
            paymentStatus: PAYMENT_STATUS.SUCCESS,
            orderStatus: ORDER_STATUS.CONFIRM,
            paymentDetails: {
              ...paymentData,
              acquirerData: paymentDetails.acquirer_data.bank_transaction_id,
            },
            errorDetails: { ...errorData },
          }
        );
        break;
      case "failed":
        await updateOrderStatus(
          {
            _id: new Types.ObjectId(paymentDetails.notes.orderId),
          },
          {
            razorpayPaymentId: paymentDetails.id,
            razorpayOrderId: paymentDetails.order_id,
            paymentStatus: PAYMENT_STATUS.FAILURE,
            orderStatus: ORDER_STATUS.PENDING,
            paymentDetails: {
              ...paymentData,
              acquirerData: paymentDetails.acquirer_data.bank_transaction_id,
            },
            errorDetails: { ...errorData },
          }
        );
        break;
    }
    return OK(res, null, "Signature verified,details received !!");
  } catch (error) {
    return UNKNOWN(
      res,
      error,
      "Something went wrong, please try again later !!"
    );
  }
}
export async function createOrderInviteController(req, res) {
  try {
    const { user } = req;
    if (
      user &&
      (user.userType === USER_TYPE.CUSTOMER ||
        user.userType === USER_TYPE.VENDOR)
    ) {
      if (Object.keys(req.body).length === 0) {
        return BAD(res, null, "No data provided !!");
      }
      const orderDetails = req.body;
      const order = await createInviteOrder(orderDetails);
      const options = {
        amount: order.totalPrice * 100,
        currency: "INR",
        receipt: order._id,
      };
      const result = await createPayment(options);
      return OK(res, result, "Order Created Successfully !!");
    }
    return UNAUTHORIZED(res, null, "Unauthorised User !!");
  } catch (error) {
    return UNKNOWN(res, error, "Someting went, wrong, please try again !!");
  }
}
