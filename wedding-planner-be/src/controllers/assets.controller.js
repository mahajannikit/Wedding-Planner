import { Types } from "mongoose";
import { generateAggregationPipeline } from "../utils/generatePipeline";
import { getAssets } from "../services/assets.service";
import { BAD, OK, UNKNOWN } from "../utils/responseHelper";

export async function getAssetsBySourceId(req, res) {
  try {
    const queryParams = req.query;
    const { sortOn } = queryParams;
    const { tags } = req.body;

    const updatedTags = tags ? tags.map((tag) => new Types.ObjectId(tag)) : [];
    const matchQuery = {};

    if (updatedTags.length) {
      matchQuery.tags = {
        $in: updatedTags,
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
          from: "vendormodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedVendor",
        },
      },
      {
        $lookup: {
          from: "invitemodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedInvite",
        },
      },
      {
        $lookup: {
          from: "blogmodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedBlog",
        },
      },
      {
        $lookup: {
          from: "realweddingmodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedRealWedding",
        },
      },
      {
        $lookup: {
          from: "wishlistmodels",
          localField: "_id",
          foreignField: "itemId",
          as: "wishlist",
        },
      }
    );
    pipeline = await generateAggregationPipeline(queryParams, pipeline, sortOn);
    const result = await getAssets(pipeline);
    return OK(res, result, "Assets fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, null, "Something went wrong,please try again !!");
  }
}

export async function getAssetsByTags(req, res) {
  try {
    const queryParams = req.query;
    const { sortOn } = queryParams;
    const { tags, assetType } = req.body;

    const updatedTags = tags ? tags.map((tag) => new Types.ObjectId(tag)) : [];
    const matchQuery = {};

    if (updatedTags.length) {
      matchQuery.tags = {
        $in: updatedTags,
      };
    }

    if (assetType) {
      matchQuery.assetType = assetType;
    }

    let pipeline = [
      {
        $match: matchQuery,
      },
    ];

    pipeline.push(
      {
        $lookup: {
          from: "vendormodels",
          let: { sourceId: "$sourceId" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$_id", "$$sourceId"] },
                    { $eq: ["$activeStatus", "active"] },
                  ],
                },
              },
            },
          ],
          as: "linkedVendor",
        },
      },
      {
        $match: {
          linkedVendor: { $ne: [] },
        },
      },
      {
        $lookup: {
          from: "invitemodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedInvite",
        },
      },
      {
        $lookup: {
          from: "blogmodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedBlog",
        },
      },
      {
        $lookup: {
          from: "realweddingmodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedRealWedding",
        },
      },
      {
        $lookup: {
          from: "wishlistmodels",
          localField: "_id",
          foreignField: "itemId",
          as: "wishlist",
        },
      },
      {
        $addFields: {
          convertedTags: {
            $map: {
              input: "$tags",
              as: "tag",
              in: { $toObjectId: "$$tag" },
            },
          },
        },
      },
      {
        $lookup: {
          from: "tagmodels",
          let: { tags: "$convertedTags" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $or: [
                    { $in: ["$_id", "$$tags"] },
                    { $in: ["$subTags._id", "$$tags"] },
                  ],
                },
              },
            },
            {
              $addFields: {
                matchedSubTags: {
                  $filter: {
                    input: "$subTags",
                    as: "subTag",
                    cond: { $in: ["$$subTag._id", "$$tags"] },
                  },
                },
                isMatchedDirectly: { $in: ["$_id", "$$tags"] },
              },
            },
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
                subTags: 1,
                matchedSubTags: 1,
                isDirectMatch: "$isMatchedDirectly",
              },
            },
          ],
          as: "tagDetails",
        },
      }
    );
    pipeline = await generateAggregationPipeline(queryParams, pipeline, sortOn);
    const result = await getAssets(pipeline);
    return OK(res, result, "Assets fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, null, "Something went wrong,please try again !!");
  }
}

export async function getAssetByUrl(req, res) {
  try {
    const { url } = req.query;
    if (!url || typeof url !== "string") {
      return BAD(res, null, "Invalid URL provided !!");
    }
    const pipeline = [
      {
        $match: {
          assetUrl: { $regex: url },
        },
      },
    ];

    pipeline.push(
      {
        $lookup: {
          from: "tagmodels",
          let: { assetTagIds: "$tags" }, // Define the local variable to be used in the pipeline
          pipeline: [
            {
              $match: {
                $expr: {
                  $or: [
                    { $in: ["$_id", "$$assetTagIds"] }, // Match main tag IDs
                    { $in: ["$subTags._id", "$$assetTagIds"] }, // Match subtag IDs
                  ],
                },
              },
            },
            {
              $addFields: {
                subTags: {
                  $filter: {
                    input: "$subTags",
                    as: "subTag",
                    cond: { $in: ["$$subTag._id", "$$assetTagIds"] },
                  },
                },
              },
            },
          ],
          as: "tagDetails",
        },
      },
      {
        $lookup: {
          from: "vendormodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedVendor",
        },
      },
      {
        $lookup: {
          from: "invitemodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedInvite",
        },
      },
      {
        $lookup: {
          from: "blogmodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedBlog",
        },
      },
      {
        $lookup: {
          from: "realweddingmodels",
          localField: "sourceId",
          foreignField: "_id",
          as: "linkedRealWedding",
        },
      }
    );
    const result = await getAssets(pipeline);
    return OK(res, result, "Asset fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}
