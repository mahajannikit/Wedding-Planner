import { Schema, model } from "mongoose";

const stateSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    abbreviation: {
      type: String,
      required: true,
      unique: true,
      maxlength: 2,
    },
  },
  { timestamps: true }
);

export default model("StateModel", stateSchema);
