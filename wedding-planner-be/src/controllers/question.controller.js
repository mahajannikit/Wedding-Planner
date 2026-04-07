import mongoose from "mongoose";
import { ERROR, OK, UNAUTHORIZED, UNKNOWN } from "../utils/responseHelper";
import {
  updateQuestion,
  checkQuestionExists,
  createNewQuestion,
  deleteQuestion,
  getAllQuestions,
} from "../services/question.service";
import { USER_TYPE } from "../lib/auth.constant";
import { generateAggregationPipeline } from "../utils/generatePipeline";

export async function getAllQuestionsController(req, res) {
  try {
    const queryParams = req.query;
    const { sortOn } = req.query;
    const bodyData = req.body;
    // Convert the incoming ID to a mongoose ObjectId
    const vendorCategoryIds =
      bodyData?.vendorCategoryId?.length > 0
        ? bodyData?.vendorCategoryId?.map(
            (id) => new mongoose.Types.ObjectId(id)
          )
        : null;

    const matchQuery = {};

    // Only add the $match stage if vendorCategoryId is provided
    if (vendorCategoryIds) {
      matchQuery.vendorCategoriesIds = { $in: vendorCategoryIds };
    }

    // if (queryParams?.searchTerm) {
    //   matchQuery.questionLabel = {
    //     $regex: new RegExp(queryParams.searchTerm, "i"),
    //   };
    // }

    let pipeline = [
      {
        $match: matchQuery,
      },
    ];

    pipeline.push(
      {
        $lookup: {
          from: "vendorcategorymodels",
          let: { vendorCategoryIds: "$vendorCategoriesIds" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $in: ["$_id", "$$vendorCategoryIds"],
                },
              },
            },
          ],
          as: "vendorCategoryDataFromCategories",
        },
      },
      {
        $lookup: {
          from: "vendorcategorymodels",
          let: { vendorCategoryIds: "$vendorCategoriesIds" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $gt: [{ $size: { $ifNull: ["$subCategory", []] } }, 0],
                },
              },
            },
            {
              $unwind: "$subCategory",
            },
            {
              $match: {
                $expr: {
                  $in: ["$subCategory._id", "$$vendorCategoryIds"],
                },
              },
            },
          ],
          as: "vendorCategoryDataFromSubCategories",
        },
      },
      {
        $addFields: {
          vendorCategoryData: {
            $concatArrays: [
              "$vendorCategoryDataFromCategories",
              "$vendorCategoryDataFromSubCategories",
            ],
          },
        },
      },
      {
        $project: {
          vendorCategoryDataFromCategories: 0,
          vendorCategoryDataFromSubCategories: 0,
        },
      }
    );
    if (queryParams?.searchTerm) {
      pipeline.push({
        $match: {
          "vendorCategoryData.categoryName": {
            $regex: new RegExp(queryParams.searchTerm, "i"),
          },
        },
      });
    }
    pipeline = generateAggregationPipeline(queryParams, pipeline, sortOn);

    const result = await getAllQuestions(pipeline);
    return OK(res, result, `questions fetched Successfully`);
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong !!");
  }
}

export async function createNewQuestionController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "unauthorized user !!");
    }
    const reqMethod = req.method;
    const { _id } = req.query;
    const reqBody = req.body;

    if (reqMethod === "PUT" && _id) {
      const result = await updateQuestion(_id, req.body);
      return OK(res, result, "question updated successfully!!");
    }

    const questionExists = await checkQuestionExists({
      questionLabel: reqBody.questionLabel,
    });

    if (questionExists) {
      return ERROR(res, null, "this question already exists !!");
    }

    if (
      reqBody.vendorCategoriesIds &&
      reqBody?.vendorCategoriesIds?.length > 0
    ) {
      reqBody.vendorCategoriesIds = reqBody.vendorCategoriesIds.map(
        (id) => new mongoose.Types.ObjectId(id)
      );
    }

    const result = await createNewQuestion(reqBody);
    return OK(res, result, "question created successfully!!");
  } catch (error) {
    return UNKNOWN(res, error, "Error creating new Question !!");
  }
}

export async function deleteQuestionController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "unauthorized user !!");
    }
    const { _id } = req.query;
    // const dataExists = await questionPreDelete(_id);
    // if (dataExists.length > 0) {
    //   return ERROR(
    //     res,
    //     dataExists,
    //     "Some data from vendors or filters data from collection is linked to this question, please review and delete them first !!"
    //   );
    // }
    const result = await deleteQuestion(_id);
    return OK(res, result, "question deleted successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error while deleting question !!");
  }
}
