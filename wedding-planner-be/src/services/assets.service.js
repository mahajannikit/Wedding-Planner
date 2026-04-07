import AssetModel from "../mongoDB/models/assetsModel";

export async function insertMultipleAssets(assets, session) {
  const data = await AssetModel.insertMany(assets, session);
  return data;
}

export async function deleteMultipleAssets(assets) {
  const data = await AssetModel.deleteMany(assets);
  return data;
}

export async function updateMultipleAssets(filter, dataToBeUpdated) {
  const data = await AssetModel.updateMany(filter, { $set: dataToBeUpdated });
  return data;
}

export async function deleteMultipleAssetsByArray(assets) {
  const data = await AssetModel.deleteMany(assets);
  return data;
}

export async function getAssets(query) {
  const [data] = await AssetModel.aggregate(query);
  return data;
}

export async function getAssetsBySourceId(data) {
  const result = await AssetModel.find(data);
  return result;
}

export async function updateAsset(_id, updateData) {
  const data = await AssetModel.findOneAndUpdate(_id, updateData);
  return data;
}

export async function updateAssetView(_id) {
  const data = await AssetModel.findOneAndUpdate(
    _id,
    { $inc: { views: 1 } },
    {
      new: true,
    }
  );
  return data;
}
