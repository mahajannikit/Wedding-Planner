const { Schema, model } = require("mongoose");
const { INVITES_TYPE } = require("../../lib/invites.constants");

const inviteSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: false },
    inviteType: {
      type: String,
      enum: Object.values(INVITES_TYPE),
      required: true,
    },
    inviteSlug: {
      type: String,
      required: true,
    },
    weddingThemeId: {
      type: Schema.Types.ObjectId,
      ref: "CommonCategoryModel",
      required: true,
    },
    weddingCultureId: {
      type: Schema.Types.ObjectId,
      ref: "CommonCategoryModel",
      required: true,
    },
    views: {
      type: Number,
      default: 0,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const InviteModel = model("inviteModel", inviteSchema);

module.exports = InviteModel;
