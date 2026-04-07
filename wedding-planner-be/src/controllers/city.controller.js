import { Types } from "mongoose";
import { BAD, ERROR, OK, UNAUTHORIZED, UNKNOWN } from "../utils/responseHelper";
import {
  updateCity,
  checkCityExists,
  createNewCity,
  deleteCity,
  getAllCities,
  cityPreDelete,
} from "../services/city.service";
import { USER_TYPE } from "../lib/auth.constant";
import { generateAggregationPipeline } from "../utils/generatePipeline";
import {
  deleteS3FilesWhenError,
  deleteS3ObjectsByLocation,
} from "../utils/s3.utils";

export async function createNewCityController(req, res) {
  try {
    const { user } = req;
    const thumbnailPath =
      req.files?.thumbnail && req.files?.thumbnail[0]?.location;

    // Authorization check
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized user!!");
    }

    const { _id } = req.query;
    const reqMethod = req.method;

    // Handle Update
    if (reqMethod === "PUT" && _id) {
      const cityExists = await checkCityExists({
        _id: new Types.ObjectId(_id),
      });
      if (!cityExists) {
        await deleteS3FilesWhenError(req);
        return BAD(res, null, "This city does not exists!!");
      }
      const updateData = {
        ...req.body,
        ...(thumbnailPath && { thumbnail: thumbnailPath }),
      };

      const result = await updateCity(_id, updateData);

      if (thumbnailPath && result?.thumbnail) {
        await deleteS3ObjectsByLocation(result.thumbnail);
      }
      return OK(res, result, "City updated successfully!!");
    }

    // Handle Create
    const cityExists = await checkCityExists({ name: req.body.name });
    if (cityExists) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "This city already exists!!");
    }

    const result = await createNewCity({
      ...req.body,
      thumbnail: thumbnailPath,
    });

    return OK(res, result, "New city created successfully!!");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Error processing request!!");
  }
}

export async function deleteCityController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "unauthorized user !!");
    }
    const { _id } = req.query;

    const cityExists = await checkCityExists({
      _id: new Types.ObjectId(_id),
    });

    if (!cityExists) {
      return BAD(res, null, "Invalid City ID !!");
    }
    const dataExists = await cityPreDelete(_id);

    if (dataExists.length > 0) {
      return ERROR(
        res,
        dataExists,
        "Some vendor or real wedding data exists in collection, please review and delete them first !!"
      );
    }
    const result = await deleteCity(_id);

    if (result?.thumbnail) {
      await deleteS3ObjectsByLocation(result.thumbnail);
    }
    return OK(res, result, "city deleted successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error while deleting city !!");
  }
}

export async function getAllCitiesController(req, res) {
  try {
    const queryParams = req.query;
    const matchQuery = {};
    if (queryParams.searchTerm) {
      matchQuery.name = { $regex: queryParams.searchTerm, $options: "i" };
    }
    let pipeline = [
      {
        $match: matchQuery,
      },
    ];
    pipeline.push({
      $lookup: {
        from: "statemodels",
        localField: "stateId",
        foreignField: "_id",
        as: "state",
      },
    });
    pipeline = generateAggregationPipeline(queryParams, pipeline, "updatedAt");
    const result = await getAllCities(pipeline);
    return OK(res, result, `cities fetched Successfully`);
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong !!");
  }
}
