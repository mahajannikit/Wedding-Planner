import { Types } from "mongoose";
import { USER_TYPE } from "../lib/auth.constant";
import {
  updateFilter,
  checkFilterExists,
  createNewFilter,
  deleteFilter,
  getAllFilters,
} from "../services/filter.service";
import { generateAggregationPipeline } from "../utils/generatePipeline";
import { OK, ERROR, UNKNOWN } from "../utils/responseHelper";

export async function getAllFiltersController(req, res) {
  try {
    const queryParams = req.query;

    const matchQuery = {};

    if (queryParams?.vendorCategoryId) {
      matchQuery.vendorCategoriesIds = {
        $in: [new Types.ObjectId(queryParams.vendorCategoryId)],
      };
    }
    if (queryParams?.searchTerm) {
      matchQuery.filterLabel = {
        $regex: new RegExp(queryParams.searchTerm, "i"),
      };
    }

    let pipeline = [
      {
        $match: matchQuery,
      },
    ];

    pipeline.push(
      {
        $lookup: {
          from: "vendorcategorymodels",
          localField: "vendorCategoriesIds",
          foreignField: "_id",
          as: "vendorCategoryData",
        },
      },
      {
        $lookup: {
          from: "questionmodels",
          localField: "questionId",
          foreignField: "_id",
          as: "questionData",
        },
      }
    );
    pipeline = generateAggregationPipeline(queryParams, pipeline);
    const result = await getAllFilters(pipeline);
    return OK(res, result, "Records fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error while getting data !!");
  }
}

export async function createNewFilterController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return ERROR(
        res,
        "Invalid User",
        "You are not authorised to perform this action."
      );
    }
    const payload = req.body;
    const { _id } = req.query;
    const reqMethod = req.method;
    let result;
    if (reqMethod === "PUT" && _id) {
      result = await updateFilter(_id, payload);
      return OK(res, result, "Filter has been Updated Successfully");
    }
    const filterExists = await checkFilterExists({
      filterLabel: payload.filterLabel,
    });
    if (filterExists) {
      return ERROR(
        res,
        "Filter already exists",
        "This Filter with this name is already available."
      );
    }
    result = await createNewFilter(payload);
    return OK(res, result, "New Filter Created Successfully");
  } catch (error) {
    return UNKNOWN(res, error, "Error in creating new filter !!");
  }
}

export async function deleteFilterController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return ERROR(
        res,
        "Invalid User",
        "You are not authorised to perform this action."
      );
    }
    const id = req.query._id;
    const result = await deleteFilter(id);
    return OK(res, result, "Filter has been deleted successfully.");
  } catch (error) {
    return UNKNOWN(res, "Server Error", "Error while deleting filter !!");
  }
}
