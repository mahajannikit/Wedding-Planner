import mongoose from "mongoose";
import CityModel from "../mongoDB/models/cityModel";

export async function checkCityExists(cityData) {
  const data = await CityModel.findOne(cityData);
  return data;
}
export async function createNewCity(cityData) {
  const data = new CityModel(cityData);
  await data.save();
  return data;
}

export async function updateCity(_id, cityData) {
  const data = await CityModel.findByIdAndUpdate(
    { _id: new mongoose.Types.ObjectId(_id) },
    {
      $set: cityData,
    }
  );
  return data;
}

export async function deleteCity(_id) {
  const data = await CityModel.findByIdAndDelete({
    _id: new mongoose.Types.ObjectId(_id),
  });
  return data;
}

export async function getAllCities(query) {
  const data = await CityModel.aggregate(query);
  return data;
}

export async function cityPreDelete(id) {
  const query = [
    {
      $match: {
        _id: new mongoose.Types.ObjectId(id),
      },
    },
    {
      $lookup: {
        from: "realweddingmodels",
        localField: "_id",
        foreignField: "weddingCity",
        as: "wedding",
      },
    },
    {
      $lookup: {
        from: "vendormodels",
        localField: "_id",
        foreignField: "city",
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
            "wedding.0": {
              $exists: true,
            },
          },
        ],
      },
    },
  ];
  const data = await CityModel.aggregate(query);
  return data;
}
