import { Schema, model } from "mongoose";

const citySchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    isMetroCity: {
      type: Boolean,
      default: false,
    },
    stateId: {
      type: Schema.Types.ObjectId,
      ref: "StateModel",
      required: true,
    },
    thumbnail: {
      type: String,
      default: "",
      required: false,
    },
  },
  { timestamps: true }
);

export default model("CityModel", citySchema);
