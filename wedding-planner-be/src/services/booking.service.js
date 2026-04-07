import BookingModel from "../mongoDB/models/bookingModel";

export async function createBookingRecord(data) {
  const doc = new BookingModel(data);
  await doc.save();
  return doc;
}

export async function getBookingsByUser(userId) {
  return BookingModel.find({ userId })
    .populate("planId")
    .populate("vendorId", "businessName email")
    .sort({ createdAt: -1 });
}
