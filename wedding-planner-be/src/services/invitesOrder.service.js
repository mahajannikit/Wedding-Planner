import RazorPay from "razorpay";
import InvitesOrder from "../mongoDB/models/invitesOrderModel";

const razorpayId = process.env.RAZORPAY_ID?.trim();
const razorpaySecret = process.env.RAZORPAY_SECRET?.trim();
const razorpayEnabled = Boolean(razorpayId && razorpaySecret);

// Razorpay client must not be initialized with missing keys.
// If env vars are missing, we disable Razorpay so the backend can boot.
let paymentInstance = null;
if (razorpayEnabled) {
  paymentInstance = new RazorPay({
    key_id: razorpayId,
    key_secret: razorpaySecret,
  });
} else {
  // eslint-disable-next-line no-console
  console.warn(
    "Razorpay disabled: missing environment variables (RAZORPAY_ID / RAZORPAY_SECRET)"
  );
}

export async function createInviteOrder(orderData) {
  const finalData = new InvitesOrder(orderData);
  const result = await finalData.save();
  return result;
}

export async function createPayment(paymentData) {
  if (!paymentInstance) {
    // eslint-disable-next-line no-console
    console.warn("Razorpay createPayment skipped: Razorpay is disabled.");
    return null;
  }
  const payment = paymentInstance.orders.create(paymentData);
  return payment;
}

export async function updateOrderStatus(orderId,updateData){
  const result = await InvitesOrder.findByIdAndUpdate(orderId,{
    $set:updateData
  });
  return result;
}