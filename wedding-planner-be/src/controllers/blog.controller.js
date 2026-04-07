import { startSession, Types } from "mongoose";
import { OK, UNAUTHORIZED, UNKNOWN, BAD, ERROR } from "../utils/responseHelper";
import {
  checkBlogExist,
  createNewBlog,
  deleteBlogData,
  getBlogByAggregation,
  updateBlogData,
} from "../services/blog.service";
import {
  insertMultipleAssets,
  deleteMultipleAssets,
  deleteMultipleAssetsByArray,
  getAssetsBySourceId,
  updateMultipleAssets,
} from "../services/assets.service";
import { nameToSlug } from "../utils/commonFunctions";
import { USER_TYPE } from "../lib/auth.constant";
import { generateAggregationPipeline } from "../utils/generatePipeline";
import { ASSET_SOURCE } from "../lib/assets.constants";
import {
  deleteS3FilesWhenError,
  deleteS3ObjectsByLocation,
} from "../utils/s3.utils";

export async function getAllBlogsController(req, res) {
  try {
    const queryParams = req.query;
    const { sortOn = "createdAt" } = queryParams;
    const matchQuery = {};

    if (queryParams?.category) {
      matchQuery.category = new Types.ObjectId(queryParams?.category) || "";
    }

    if (queryParams?.tag) {
      matchQuery.tags = {
        $in: [new Types.ObjectId(queryParams.tag)],
      };
    }

    if (queryParams?.excludeBlogSlug) {
      matchQuery.slug = { $ne: queryParams?.excludeBlogSlug };
    }

    if (queryParams?.searchTerm) {
      matchQuery.title = {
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
          from: "commoncategorymodels",
          localField: "category",
          foreignField: "_id",
          as: "categoryDetails",
        },
      },
      {
        $unwind: "$categoryDetails",
      },
      {
        $lookup: {
          from: "assetmodels",
          localField: "_id",
          foreignField: "sourceId",
          as: "assets",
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

    if (queryParams?.excludeBlogSlug) {
      pipeline.push({
        $sample: { size: 100 },
      });
    }

    pipeline = generateAggregationPipeline(queryParams, pipeline, sortOn);
    const data = await getBlogByAggregation(pipeline);
    return OK(res, data, "Data fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error In Fetching Data Please Try Again !!");
  }
}

export async function getSingleBlogController(req, res) {
  try {
    const reqBody = req.query;

    if (!reqBody._id && !reqBody.slug) {
      return BAD(res, null, "Please provide valid id  or slug!!");
    }

    const matchQuery = {};

    if (reqBody?._id) {
      matchQuery._id = new Types.ObjectId(reqBody._id);
    }

    if (reqBody?.slug) {
      matchQuery.slug = reqBody.slug;
    }

    const pipeline = [
      {
        $match: matchQuery,
      },
    ];

    pipeline.push(
      {
        $lookup: {
          from: "commoncategorymodels",
          localField: "category",
          foreignField: "_id",
          as: "categoryDetails",
        },
      },
      {
        $unwind: "$categoryDetails",
      },
      {
        $lookup: {
          from: "assetmodels",
          localField: "_id",
          foreignField: "sourceId",
          as: "assets",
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

    const data = await getBlogByAggregation(pipeline);
    if (data) {
      return OK(res, data, "Blog fetched Successfully");
    }
    return ERROR(res, null, "No blog found with the given slug or id");
  } catch (error) {
    return UNKNOWN(
      res,
      error,
      "Error in getting Single blog please try again!!!"
    );
  }
}

export async function createNewBlogController(req, res) {
  const session = await startSession();
  session.startTransaction();
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }
    const { title, author, readTime, category, tags, description, images } =
      req.body;

    const checkIfBlogTitleExists = await checkBlogExist({
      title,
    });

    if (checkIfBlogTitleExists) {
      await deleteS3FilesWhenError(req);
      return ERROR(
        res,
        null,
        "Blog exists with this title, please change the title"
      );
    }

    const imageList = images ? JSON.parse(images || "") : [];

    const bannerRoute =
      req?.files?.banner?.length > 0 ? req?.files?.banner[0] : "";

    const result = await createNewBlog(
      {
        title,
        slug: nameToSlug(title),
        author,
        readTime,
        category,
        tags: tags ? JSON.parse(tags || "") : [],
        description,
        banner: bannerRoute?.location,
      },
      session
    );
    const imageAssets = [];

    if (imageList.length > 0) {
      imageList.forEach((imagePath) => {
        imageAssets.push({
          sourceType: ASSET_SOURCE.BLOG,
          sourceId: result._id,
          album: "",
          assetUrl: imagePath,
          assetType: "image",
          tags: tags ? JSON.parse(tags || "") : [],
        });
      });
    }

    if (imageAssets.length > 0) {
      await insertMultipleAssets(imageAssets, session);
    }
    await session.commitTransaction();
    await session.endSession();
    return OK(res, result, "Blog Added Successfully !!");
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();
    if (req.body?.images) {
      await deleteS3ObjectsByLocation(JSON.parse(req.body.images));
    }
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Error In Adding Blog Please Try Again !!!");
  }
}

export async function updateBlogController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }

    const updateData = req.body;

    const { _id } = req.query;

    const blogId = _id ? new Types.ObjectId(_id) : "";

    if (!blogId) {
      await deleteS3FilesWhenError(req);
      return BAD(res, null, "Invalid payload need blog id for update blog");
    }

    const isBlogExist = await checkBlogExist({
      _id: blogId,
    });

    if (!isBlogExist) {
      await deleteS3FilesWhenError(req);
      return ERROR(res, null, "blog does not exist with these blog id");
    }

    const banner = req.files.banner ? req.files.banner[0] : undefined;

    if (banner) {
      updateData.banner = banner?.location;
    }

    if (updateData?.title) {
      updateData.slug = nameToSlug(updateData.title);
    }

    if (updateData?.tags) {
      const parsedTags = JSON.parse(updateData.tags) || [];
      await updateMultipleAssets(
        {
          sourceId: isBlogExist._id,
        },
        {
          tags: parsedTags,
        }
      );
      updateData.tags = parsedTags;
    }

    let imageData = [];
    let newAssets = [];

    if (req.body.imagesToBeDelete) {
      imageData = await JSON.parse(updateData.imagesToBeDelete);
      delete updateData.imagesToBeDelete;
    }

    if (req.body.images) {
      newAssets = await JSON.parse(updateData.images);
      delete updateData.images;
    }

    const result = await updateBlogData(blogId, updateData);

    if (banner && result?.banner) {
      await deleteS3ObjectsByLocation(result.banner);
    }

    if (imageData.length > 0) {
      await deleteMultipleAssetsByArray({
        assetUrl: {
          $in: imageData,
        },
      });
    }
    if (imageData?.length) {
      await deleteS3ObjectsByLocation(imageData);
    }

    if (newAssets.length > 0) {
      try {
        const imageAssets = [];
        newAssets.forEach((imagePath) => {
          imageAssets.push({
            sourceType: ASSET_SOURCE.BLOG,
            sourceId: result._id,
            album: "",
            assetUrl: imagePath,
            assetType: "image",
            tags: updateData.tags ? JSON.parse(updateData?.tags || "") : [],
          });
        });
        await insertMultipleAssets(imageAssets);
      } catch (error) {
        return UNKNOWN(
          res,
          error,
          "Error while new image upload in the Blog, the other changes are saved though !!"
        );
      }
    }
    return OK(res, result, "Data Updated Successfully !!");
  } catch (error) {
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Error while updating the Blog!!");
  }
}

export async function deleteBlogController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }
    const { _id } = req.query;

    const checkIfBlogExists = await checkBlogExist({
      _id: new Types.ObjectId(_id),
    });

    if (!checkIfBlogExists) {
      return ERROR(res, null, "Blog doesn't exist with this id");
    }
    const result = await deleteBlogData(_id);

    const imageAssets = await getAssetsBySourceId({
      sourceId: new Types.ObjectId(_id),
    });

    await deleteMultipleAssets({
      sourceId: new Types.ObjectId(_id),
    });

    const imageUrls = imageAssets.map((image) => image.assetUrl);
    await deleteS3ObjectsByLocation(imageUrls);

    if (result?.banner) {
      await deleteS3ObjectsByLocation(result.banner);
    }

    return OK(res, result, "Blog Deleted Successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error In Deleting Blog Please Try Again !!");
  }
}
