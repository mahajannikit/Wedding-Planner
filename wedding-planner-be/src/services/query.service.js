import moment from "moment-timezone";
import { Types } from "mongoose";
import QueryModel from "../mongoDB/models/queryModel";

export async function registerQuery(queryData) {
  const finalData = new QueryModel(queryData);
  await finalData.save();
  return finalData;
}
export async function CareerQuery(queryData) {
  const finalData = new QueryModel(queryData);
  return finalData; // Ensure the data is saved correctly if needed
}
export async function getAllQueries(pipeline) {
  const [data] = await QueryModel.aggregate(pipeline);
  return data;
}

export async function canCreateNewQuery(userId, vendorId) {
  try {
    const usrId = userId ? new Types.ObjectId(userId) : "";
    const vndrId = vendorId ? new Types.ObjectId(vendorId) : "";

    const latestQuery = await QueryModel.findOne({
      "userInfo.userId": usrId,
      vendorInfo: vndrId,
    }).sort({ createdAt: -1 }); // Sort by createdAt in descending order to get the latest

    if (latestQuery) {
      const daysSinceLastQuery = moment().diff(
        moment(latestQuery.createdAt),
        "days"
      );

      if (daysSinceLastQuery >= 3) {
        return true;
      }
      return false;
    }

    return true;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error checking query permission:", error);
    throw error; // Rethrow or handle error as appropriate for your application
  }
}

export async function resolveQuery(_id) {
  const data = await QueryModel.findByIdAndUpdate(
    { _id: new Types.ObjectId(_id) },
    { resolvedStatus: true }
  );
  return data;
}
export async function deleteQuery(_id) {
  const data = await QueryModel.findByIdAndDelete({
    _id: new Types.ObjectId(_id),
  });
  return data;
}
