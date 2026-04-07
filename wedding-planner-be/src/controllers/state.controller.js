import { Types } from "mongoose";
import { BAD, ERROR, OK, UNAUTHORIZED, UNKNOWN } from "../utils/responseHelper";
import {
  updateState,
  checkStateExists,
  createNewState,
  deleteState,
  getAllStates,
  statePreDelete,
} from "../services/state.service";
import { USER_TYPE } from "../lib/auth.constant";
import { generateAggregationPipeline } from "../utils/generatePipeline";

export async function createNewStateController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "unauthorized user !!");
    }
    const reqMethod = req.method;
    const { _id } = req.query;
    if (reqMethod === "PATCH" && _id) {
      const stateExists = await checkStateExists({
        _id: new Types.ObjectId(_id),
      });
      if (!stateExists) {
        return BAD(res, null, "Invalid State Id or state not found !!");
      }
      const result = await updateState(_id, req.body);
      return OK(res, result, "state updated successfully!!");
    }

    const stateExists = await checkStateExists({
      name: req.body.name,
    });
    if (stateExists) {
      return ERROR(res, null, "this state already exists !!");
    }
    const result = await createNewState(req.body);
    return OK(res, result, "new state created successfully!!");
  } catch (error) {
    return UNKNOWN(res, error, "Error creating new State !!");
  }
}
export async function deleteStateController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "unauthorized user !!");
    }
    const { _id } = req.query;
    const stateExists = await checkStateExists({
      _id: new Types.ObjectId(_id),
    });
    if (!stateExists) {
      return BAD(res, null, "No such State Exists !!");
    }
    const dataExists = await statePreDelete(_id);
    if (dataExists.length > 0) {
      return ERROR(
        res,
        dataExists,
        "Some vendor or city data is linked to the state, please review and delete them first !!"
      );
    }
    const result = await deleteState(_id);
    return OK(res, result, "state deleted successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error while deleting state !!");
  }
}

export async function getAllStatesController(req, res) {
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
    pipeline.push(
      {
        $lookup: {
          from: "citymodels",
          localField: "_id",
          foreignField: "stateId",
          as: "cityData",
        },
      },
      {
        $addFields: {
          cityCount: { $size: "$cityData" },
        },
      }
    );

    pipeline = generateAggregationPipeline(queryParams, pipeline);
    const result = await getAllStates(pipeline);
    return OK(res, result, `states fetched Successfully`);
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong !!");
  }
}
