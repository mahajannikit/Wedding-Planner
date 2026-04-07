import mongoose from "mongoose";
import FilterModel from "../mongoDB/models/filterModel";

export async function checkFilterExists(filterData) {
  const finalData = await FilterModel.findOne(filterData);
  return finalData;
}
export async function createNewFilter(filterData) {
  const finalData = new FilterModel(filterData);
  await finalData.save();
  return finalData;
}
export async function updateFilter(_id, filterData) {
  const finalData = await FilterModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    {
      $set: filterData,
    }
  );
  return finalData;
}
export async function deleteFilter(_id) {
  const finalData = await FilterModel.findByIdAndDelete({
    _id: new mongoose.Types.ObjectId(_id),
  });
  return finalData;
}

export async function getAllFilters(query) {
  const [data] = await FilterModel.aggregate(query);
  return data;
}
