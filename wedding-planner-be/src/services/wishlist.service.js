import WishlistModel from "../mongoDB/models/wishListModel";

export async function checkWishlistItem(item) {
  const result = await WishlistModel.findOne(item);
  return result;
}

export async function addItemToWishlist(item) {
  const finalData = new WishlistModel(item);
  await finalData.save();
  return finalData;
}

export async function removeItemFromWishlist(item) {
  const result = await WishlistModel.findOneAndDelete(item);
  return result;
}

export async function getAllWishlist(query) {
  const [data] = await WishlistModel.aggregate(query);
  return data;
}
