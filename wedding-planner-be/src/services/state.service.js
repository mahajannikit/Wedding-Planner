import mongoose from "mongoose";
import StateModel from "../mongoDB/models/stateModel";

export async function checkStateExists(stateData) {
  const data = await StateModel.findOne(stateData);
  return data;
}
export async function createNewState(stateData) {
  const finalData = new StateModel(stateData);
  await finalData.save();
  return finalData;
}

export async function updateState(_id, stateData) {
  const data = await StateModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    {
      $set: stateData,
    }
  );
  return data;
}

export async function deleteState(_id) {
  const data = await StateModel.findByIdAndDelete({
    _id: new mongoose.Types.ObjectId(_id),
  });
  return data;
}

export async function getAllStates(query) {
  const [data] = await StateModel.aggregate(query);
  return data;
}

export async function statePreDelete(id) {
  const query = [
    {
      $match: {
        _id: new mongoose.Types.ObjectId(id),
      },
    },
    {
      $lookup: {
        from: "citymodels",
        localField: "_id",
        foreignField: "stateId",
        as: "city",
      },
    },
    {
      $lookup: {
        from: "vendormodels",
        localField: "_id",
        foreignField: "state",
        as: "vendors",
      },
    },
    {
      $match: {
        $or: [
          {
            "vendors.0": {
              $exists: true,
            },
          },
          {
            "city.0": {
              $exists: true,
            },
          },
        ],
      },
    },
  ];
  const data = StateModel.aggregate(query);
  return data;
}
