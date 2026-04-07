import { Schema, model } from "mongoose";

const filterSchema = new Schema({
  filterLabel: {
    type: String,
    required: true,
  },
  filterType: {
    type: String,
    enum: ["radio", "checkbox", "range"],
    required: true,
  },
  isPrimary: {
    type: Boolean,
    default: false,
  },
  vendorCategoriesIds: [
    {
      type: Schema.Types.ObjectId,
      ref: "vendorcategorymodels",
      required: true,
    },
  ],
  questionId: {
    type: Schema.Types.ObjectId,
    ref: "questionmodels",
  },
  options: [
    {
      label: { type: String, required: true },
      value: { type: String, required: true },
    },
  ],
  range: {
    min: { type: String },
    max: { type: String },
  },
});

const FilterModel = model("FilterModel", filterSchema);
export default FilterModel;
