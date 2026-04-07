import { Types } from "mongoose";
import { BAD, ERROR, OK, UNAUTHORIZED, UNKNOWN } from "../utils/responseHelper";
import {
  updateTag,
  checkTagExists,
  createNewTag,
  deleteTag,
  getTagsAggregate,
  tagPreDelete,
} from "../services/tags.service";
import { USER_TYPE } from "../lib/auth.constant";
import { generateAggregationPipeline } from "../utils/generatePipeline";

export async function getAllTagsController(req, res) {
  try {
    const queryParams = req.query;
    const matchQuery = {};
    if (queryParams.searchTerm) {
      matchQuery.tagLabel = {
        $regex: new RegExp(queryParams.searchTerm, "i"),
      };
    }
    let pipeline = [
      {
        $match: matchQuery,
      },
    ];
    pipeline = generateAggregationPipeline(queryParams, pipeline);

    const result = await getTagsAggregate(pipeline);
    return OK(res, result, `tags fetched Successfully`);
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong !!");
  }
}

export async function getAllTagsUngroupedController(req, res) {
  try {
    const queryParams = req.query;
    const sortOn = queryParams?.sortOn || "createdAt";
    const skip =
      ((parseInt(queryParams?.page, 10) || 1) - 1) *
      (parseInt(queryParams?.limit, 10) || 10);

    // Prepare the 'data' array for the $facet stage

    const dataPipeline = [
      { $sort: { [sortOn]: parseInt(queryParams?.sort, 10) || -1 } },
      { $skip: skip },
    ];
    if (queryParams.searchTerm) {
      dataPipeline.unshift({
        $match: {
          $or: [
            { tagLabel: { $regex: queryParams?.searchTerm, $options: "i" } },
            { subTagLabel: { $regex: queryParams?.searchTerm, $options: "i" } },
          ],
        },
      });
    }
    if (queryParams?.limit) {
      dataPipeline.push({ $limit: parseInt(queryParams.limit, 10) });
    }

    const pipeline = [
      {
        $facet: {
          originalTags: [
            {
              $project: {
                _id: 1,
                tagLabel: 1,
                tagSlug: 1,
                tagDescription: 1,
                createdAt: 1,
                updatedAt: 1,
                __v: 1,
                views: 1,
              },
            },
          ],
          transformedSubTags: [
            {
              $unwind: "$subTags",
            },
            {
              $project: {
                _id: "$subTags._id",
                tagLabel: "$subTags.subTagLabel",
                tagSlug: "$subTags.subTagSlug",
                tagDescription: "$subTags.subTagDescription",
                createdAt: "$createdAt",
                updatedAt: "$updatedAt",
                views: 3,
              },
            },
          ],
        },
      },
      {
        $project: {
          combinedTags: {
            $concatArrays: ["$originalTags", "$transformedSubTags"],
          },
        },
      },
      {
        $unwind: "$combinedTags",
      },
      {
        $replaceRoot: {
          newRoot: "$combinedTags",
        },
      },
      {
        $facet: {
          data: dataPipeline,
          totalCount: [{ $count: "count" }],
        },
      },
      {
        $project: {
          data: 1,
          totalCount: { $arrayElemAt: ["$totalCount.count", 0] },
        },
      },
    ];
    const result = await getTagsAggregate(pipeline);
    return OK(res, result, `tags fetched Successfully`);
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong !!");
  }
}

// @ This Api will give you tag details of main tag and subTags also
export async function getTagDetailsController(req, res) {
  try {
    const requestBody = req.body;

    if (!requestBody?.tagSlug && !requestBody?.subTagSlug) {
      return BAD(res, null, "Invalid Payload");
    }

    const matchQuery = {
      $or: [],
    };

    const { tagSlug, subTagSlug } = requestBody;

    if (tagSlug) {
      matchQuery.$or.push({ tagSlug });
    }
    if (subTagSlug) {
      matchQuery.$or.push({ "subTags.subTagSlug": subTagSlug });
    }

    const pipeline = [
      {
        $match: matchQuery,
      },
      {
        $project: {
          tagDetails: {
            $cond: {
              if: { $eq: [Boolean(subTagSlug), true] },
              then: {
                $let: {
                  vars: {
                    subTagDetail: {
                      $arrayElemAt: [
                        {
                          $filter: {
                            input: "$subTags",
                            as: "subTag",
                            cond: { $eq: ["$$subTag.subTagSlug", subTagSlug] },
                          },
                        },
                        0,
                      ],
                    },
                  },
                  in: {
                    _id: "$$subTagDetail._id",
                    tagLabel: "$$subTagDetail.subTagLabel",
                    tagSlug: "$$subTagDetail.subTagSlug",
                    tagDescription: "$$subTagDetail.subTagDescription",
                  },
                },
              },
              else: {
                _id: "$_id",
                tagLabel: "$tagLabel",
                tagSlug: "$tagSlug",
                tagDescription: "$tagDescription",
                createdAt: "$createdAt",
                updatedAt: "$updatedAt",
                __v: "$__v",
                views: "$views",
                subTags: "$subTags",
              },
            },
          },
        },
      },
    ];

    const result = await getTagsAggregate(pipeline);
    return OK(res, result, `tags fetched Successfully`);
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong !!");
  }
}

export async function createNewTagController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "unauthorized user !!");
    }
    const reqMethod = req.method;
    const { _id } = req.query;

    if (reqMethod === "PATCH" && _id) {
      const tagExists = await checkTagExists({
        _id: new Types.ObjectId(_id),
      });

      if (!tagExists) {
        return BAD(res, null, "tag not found with this tag id !!");
      }

      const result = await updateTag(_id, req.body);
      return OK(res, result, "tag updated successfully!!");
    }

    const tagExists = await checkTagExists({
      tagLabel: req.body.tagLabel,
    });

    if (tagExists) {
      return BAD(res, null, "this tag already exists !!");
    }

    const result = await createNewTag(req.body);
    return OK(res, result, "new tag created successfully!!");
  } catch (error) {
    return UNKNOWN(res, error, "Error creating new Tag !!");
  }
}

export async function deleteTagController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "unauthorized user !!");
    }

    const { _id } = req.query;

    const tagExists = await checkTagExists({
      _id: new Types.ObjectId(_id),
    });

    if (!tagExists) {
      return BAD(res, null, "tag not found with this tag id !!");
    }
    const dataExists = await tagPreDelete(_id);
    if (dataExists.length > 0) {
      return ERROR(
        res,
        dataExists,
        "Some real wedding, or blog, or asset data is linked to this tag, please review and delete them first !!"
      );
    }
    const result = await deleteTag(_id);
    return OK(res, result, "tag deleted successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error while deleting tag !!");
  }
}
