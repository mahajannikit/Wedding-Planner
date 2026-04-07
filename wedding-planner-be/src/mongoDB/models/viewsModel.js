import { Schema, model } from "mongoose";

const viewSchema = new Schema({
  vendorId: {
    type: Schema.Types.ObjectId,
    ref: "VendorModel",
    required: true,
  },
  date: {
    type: Date,
    required: true,
  },
  views: {
    type: Number,
    required: true,
    default: 0,
  },
});

const ViewModel = model("ViewModel", viewSchema);
export default ViewModel;
