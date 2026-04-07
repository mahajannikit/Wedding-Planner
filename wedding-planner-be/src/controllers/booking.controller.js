import { Types } from "mongoose";
import { OK, ERROR, UNKNOWN, BAD } from "../utils/responseHelper";
import { USER_STATUS, USER_TYPE } from "../lib/auth.constant";
import { createBookingRecord } from "../services/booking.service";
import { getPlanById } from "../services/weddingPlan.service";
import { checkVendorService } from "../services/vendor.service";
import { checkUserService } from "../services/user.service";
import { sendMail } from "../config/emailConfig";
import { EMAIL_CONSTANTS } from "../lib/email.constants";
import socketManager from "../config/socketConfig";

export async function createBookingController(req, res) {
  try {
    if (req.user?.userType !== USER_TYPE.CUSTOMER) {
      return ERROR(res, null, "Only registered users can create a booking.");
    }

    const userId = req.user?._id?.toString?.() || req.user?._id;
    const { planId, bookingDate, note } = req.body;

    if (!planId || !bookingDate) {
      return BAD(res, null, "planId and bookingDate are required.");
    }

    const plan = await getPlanById(planId);
    if (!plan || !plan.isActive) {
      return ERROR(res, null, "Wedding plan not found or unavailable.");
    }

    if (plan.vendorId?.activeStatus !== USER_STATUS.ACTIVE) {
      return ERROR(res, null, "This vendor is not accepting bookings.");
    }

    const vendorId = plan.vendorId._id || plan.vendorId;
    const vendor = await checkVendorService({ _id: new Types.ObjectId(vendorId) });
    const user = await checkUserService({ _id: new Types.ObjectId(userId) });

    if (!vendor || !user) {
      return ERROR(res, null, "Could not resolve user or vendor.");
    }

    const booking = await createBookingRecord({
      userId: new Types.ObjectId(userId),
      vendorId: new Types.ObjectId(vendorId),
      planId: new Types.ObjectId(planId),
      bookingDate: new Date(bookingDate),
      status: "pending",
      note: note || "",
    });

    const userName = `${user.firstName || ""} ${user.lastName || ""}`.trim();
    const message = `New booking for "${plan.title}" on ${new Date(
      bookingDate
    ).toISOString()}. Reference: ${booking._id}.`;

    await sendMail({
      template: EMAIL_CONSTANTS.BOOKING,
      recepientMail: vendor.email,
      vendorName: vendor.businessName,
      userName: userName || user.email,
      userEmail: user.email,
      userPhoneNumber: user.phoneNumber ? String(user.phoneNumber) : "-",
      userMessage: message,
    });

    try {
      socketManager.emitNotification(
        USER_TYPE.VENDOR,
        {
          type: "BOOKING",
          bookingId: booking._id.toString(),
          planId: plan._id.toString(),
          planTitle: plan.title,
          userName: userName || user.email,
          userEmail: user.email,
          bookingDate,
          message: `New booking request for "${plan.title}" from ${
            userName || user.email
          }.`,
        },
        vendorId.toString()
      );
    } catch (socketErr) {
      // eslint-disable-next-line no-console
      console.warn("Socket notification skipped:", socketErr?.message || socketErr);
    }

    return OK(res, booking, "Booking created successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}
