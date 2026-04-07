const { Schema, model } = require("mongoose");

const wishListSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    itemType: {
      type: String,
      enum: ["vendor", "invite", "asset", "blog", "realWedding"],
      required: true,
    },
    itemId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
  },
  { timestamps: true }
);

wishListSchema.index({ userId: 1, itemType: 1, itemId: 1 }, { unique: true });

const WishlistModel = model("Wishlistmodel", wishListSchema);

export default WishlistModel;
