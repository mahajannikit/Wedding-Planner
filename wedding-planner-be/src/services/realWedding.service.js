import RealWeddingModel from "../mongoDB/models/realWeddingModel";

export async function getAllRealWeddings(searchQuery) {
  const [weddingData] = await RealWeddingModel.aggregate(searchQuery);
  return weddingData;
}
export async function getSingleWeddingData(query) {
  const [singleWeddingData] = await RealWeddingModel.aggregate(query);
  return singleWeddingData;
}

export async function isWeddingTaleExist(_id) {
  const singleWeddingData = await RealWeddingModel.findById(_id);
  return singleWeddingData;
}

export async function createRealWedding(weddingData, session) {
  const finalData = new RealWeddingModel(weddingData);
  await finalData.save({ session });
  return finalData;
}
export async function updateRealWedding(_id, weddingData) {
  const updatedData = await RealWeddingModel.findByIdAndUpdate(
    { _id },
    {
      $set: weddingData,
    }
  );
  return updatedData;
}
export async function deleteRealWedding(_id) {
  const deletedData = await RealWeddingModel.findByIdAndDelete({
    _id,
  });
  return deletedData;
}
export async function updateRealWeddingView(_id) {
  const updatedData = await RealWeddingModel.findOneAndUpdate(
    _id,
    { $inc: { views: 1 } },
    {
      new: true,
    }
  );
  return updatedData;
}
