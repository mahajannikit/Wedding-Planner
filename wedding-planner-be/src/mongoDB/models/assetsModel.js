import { Schema, model } from "mongoose";

const assetSchema = new Schema(
  {
    sourceType: {
      type: String,
      required: true,
      enum: ["blog", "realWedding", "vendorPortfolio", "weddingInvite"],
    },
    sourceId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    album: { type: String, default: "" },
    assetUrl: { type: String, required: true },
    videoSource: { type: String, required: false },
    videoUrl: { type: String, required: false },
    assetType: {
      type: String,
      required: true,
      enum: ["image", "video"],
    },
    tags: [
      {
        type: Schema.Types.ObjectId,
        ref: "TagModel",
      },
    ],
    views: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const AssetModel = model("AssetModel", assetSchema);
export default AssetModel;
