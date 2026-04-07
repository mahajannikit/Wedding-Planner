import { startSession, Types } from "mongoose";
import { OK, ERROR, UNKNOWN, UNAUTHORIZED, BAD } from "../utils/responseHelper";
import {
  createRealWedding,
  getAllRealWeddings,
  getSingleWeddingData,
  updateRealWedding,
  deleteRealWedding,
  isWeddingTaleExist,
} from "../services/realWedding.service";
import {
  insertMultipleAssets,
  deleteMultipleAssetsByArray,
  deleteMultipleAssets,
  getAssetsBySourceId,
} from "../services/assets.service";
import { nameToSlug } from "../utils/commonFunctions";
import { USER_TYPE } from "../lib/auth.constant";
import { generateAggregationPipeline } from "../utils/generatePipeline";
import { ASSET_SOURCE } from "../lib/assets.constants";
import {
  deleteS3FilesWhenError,
  deleteS3ObjectsByLocation,
} from "../utils/s3.utils";

export async function getAllRealWeddingsController(req, res) {
  try {
    const queryParams = req.query;
    const { sortOn = "createdAt" } = queryParams;
    const { weddingThemes, weddingCities, weddingCultures } = req.body;

    const weddingThemesObjectIds = weddingThemes
      ? weddingThemes.map((id) => new Types.ObjectId(id))
      : [];
    const weddingCulturesObjectIds = weddingCultures
      ? weddingCultures.map((id) => new Types.ObjectId(id))
      : [];
    const weddingCitiesObjectIds = weddingCities
      ? weddingCities.map((id) => new Types.ObjectId(id))
      : [];

    const tag = queryParams?.tag ? new Types.ObjectId(queryParams.tag) : "";
    const matchQuery = {};

    if (weddingThemesObjectIds?.length) {
      matchQuery.weddingThemeId = {
        $in: weddingThemesObjectIds,
      };
    }

    if (weddingCulturesObjectIds?.length) {
      matchQuery.weddingCultureId = {
        $in: weddingCulturesObjectIds,
      };
    }

    if (weddingCitiesObjectIds?.length) {
      matchQuery.weddingCity = {
        $in: weddingCitiesObjectIds,
      };
    }

    if (queryParams?.searchTerm) {
      matchQuery.title = {
        $regex: new RegExp(queryParams.searchTerm, "i"),
      };
    }

    if (tag) {
      matchQuery.tags = {
        $in: [tag],
      };
    }

    if (queryParams?.excludeSlug) {
      matchQuery.slug = { $ne: queryParams?.excludeSlug };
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
          localField: "weddingThemeId",
          foreignField: "_id",
          as: "weddingThemeDetails",
        },
      },
      {
        $unwind: "$weddingThemeDetails",
      },
      {
        $lookup: {
          from: "commoncategorymodels",
          localField: "weddingCultureId",
          foreignField: "_id",
          as: "weddingCultureDetails",
        },
      },
      {
        $unwind: "$weddingCultureDetails",
      },
      {
        $lookup: {
          from: "citymodels",
          localField: "weddingCity",
          foreignField: "_id",
          as: "cityDetails",
          pipeline: [
            {
              $lookup: {
                from: "statemodels",
                localField: "stateId",
                foreignField: "_id",
                as: "state",
              },
            },
            {
              $unwind: "$state",
            },
          ],
        },
      },
      {
        $unwind: "$cityDetails",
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
          from: "vendormodels",
          localField: "_id",
          foreignField: "taggedVendors",
          as: "taggedVendorData",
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

    pipeline = generateAggregationPipeline(queryParams, pipeline, sortOn, true);
    const data = await getAllRealWeddings(pipeline);

    return OK(res, data, `fetched weddings successfully !!`);
  } catch (error) {
    return UNKNOWN(res, error, "Error In Getting Real Weddings !!");
  }
}

export async function createRealWeddingController(req, res) {
  const session = await startSession();
  session.startTransaction();
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }
    const weddingData = req.body;

    const bannerRoute =
      req?.files?.banner?.length > 0 ? req?.files?.banner[0] : "";

    const thumbnailRoute =
      req?.files?.banner?.length > 0 ? req?.files?.thumbnail[0] : "";

    const albums = weddingData?.albums
      ? JSON.parse(weddingData.albums || "")
      : {};

    const weddingThemeId = weddingData?.weddingThemeId
      ? new Types.ObjectId(weddingData.weddingThemeId)
      : "";
    const weddingCultureId = weddingData?.weddingCultureId
      ? new Types.ObjectId(weddingData.weddingCultureId)
      : "";

    const taggedVendors = weddingData?.taggedVendors
      ? JSON.parse(weddingData.taggedVendors)
      : [];

    const tags = weddingData?.tags ? JSON.parse(weddingData.tags) : [];

    const result = await createRealWedding(
      {
        weddingThemeId,
        weddingCultureId,
        groomName: weddingData?.groomName,
        brideName: weddingData?.brideName,
        title: weddingData?.title,
        slug: nameToSlug(weddingData?.title),
        weddingDate: weddingData?.weddingDate,
        weddingCity: weddingData?.weddingCity,
        taggedVendors,
        description: weddingData?.description,
        tags,
        banner: bannerRoute?.location ?? "",
        thumbnail: thumbnailRoute?.location ?? "",
      },
      session
    );

    const imageAssets = [];
    if (Object.keys(albums)?.length) {
      Object.keys(albums).forEach((albumName) => {
        (albums[albumName] || []).forEach((img) => {
          imageAssets.push({
            sourceType: ASSET_SOURCE.REAL_WEDDING,
            sourceId: result._id,
            album: albumName,
            assetUrl: img,
            assetType: "image",
            tags,
          });
        });
      });
    }

    if (imageAssets.length > 0) {
      await insertMultipleAssets(imageAssets, session);
    }
    await session.commitTransaction();
    await session.endSession();
    return OK(res, result, "Wedding Created Successfully !!");
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();

    if (req.body?.albums) {
      const data = JSON.parse(req.body?.albums);
      const imgUrls = [];
      if (Object.keys(data)?.length) {
        Object.keys(data).forEach((albumName) => {
          (data[albumName] || []).forEach((img) => {
            imgUrls.push(img);
          });
        });
      }

      if (imgUrls?.length) {
        await deleteS3ObjectsByLocation(imgUrls);
      }
    }

    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Error While Creating Real Wedding !!");
  }
}

export async function getSingleWeddingController(req, res) {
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
          localField: "weddingThemeId",
          foreignField: "_id",
          as: "weddingThemeDetails",
        },
      },
      {
        $unwind: "$weddingThemeDetails",
      },
      {
        $lookup: {
          from: "commoncategorymodels",
          localField: "weddingCultureId",
          foreignField: "_id",
          as: "weddingCultureDetails",
        },
      },
      {
        $unwind: "$weddingCultureDetails",
      },
      {
        $lookup: {
          from: "citymodels",
          localField: "weddingCity",
          foreignField: "_id",
          as: "cityDetails",
          pipeline: [
            {
              $lookup: {
                from: "statemodels",
                localField: "stateId",
                foreignField: "_id",
                as: "state",
              },
            },
            {
              $unwind: "$state",
            },
          ],
        },
      },
      {
        $unwind: "$cityDetails",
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
          from: "vendormodels",
          localField: "taggedVendors",
          foreignField: "_id",
          as: "taggedVendorData",
          pipeline: [
            {
              $lookup: {
                from: "vendorcategorymodels",
                localField: "category",
                foreignField: "_id",
                as: "categoryDetails",
              },
            },
            {
              $unwind: "$categoryDetails",
            },
          ],
        },
      },
      {
        $project: {
          taggedVendorData: {
            password: 0,
          },
        },
      }
    );

    const data = await getSingleWeddingData(pipeline);
    return OK(res, data, `Fetched Wedding Data Successfully !!`);
  } catch (error) {
    return UNKNOWN(res, error, "Error in getting wedding details !!");
  }
}

export async function updateWeddingDataController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }
    const updateData = req.body;

    const _id = req.query?._id ? new Types.ObjectId(req.query._id) : null;

    if (_id) {
      const checkForWeddingTaleExist = isWeddingTaleExist(_id);

      if (!checkForWeddingTaleExist) {
        await deleteS3FilesWhenError(req);
        return ERROR(res, null, "Wedding tale doesn't exist with this id");
      }
    }
    const bannerRoute =
      req?.files?.banner?.length > 0 ? req?.files?.banner[0] : "";

    const thumbnailRoute =
      req?.files?.banner?.length > 0 ? req?.files?.thumbnail[0] : "";

    if (bannerRoute) {
      updateData.banner = bannerRoute?.location;
    }

    if (thumbnailRoute) {
      updateData.thumbnail = thumbnailRoute?.location;
    }

    const albums = updateData?.albums
      ? JSON.parse(updateData.albums || "")
      : {};

    delete updateData.albums;

    let imageData = [];

    if (updateData?.deleteImages) {
      imageData = JSON.parse(updateData.deleteImages);
      delete updateData.deleteImages;
    }

    if (updateData?.tags) {
      updateData.tags = JSON.parse(updateData.tags);
    }

    if (updateData?.taggedVendors) {
      updateData.taggedVendors = JSON.parse(updateData.taggedVendors);
    }
    const result = await updateRealWedding(_id, updateData);

    if (
      (updateData.banner && result?.banner) ||
      (updateData.thumbnail && result?.thumbnail)
    ) {
      await deleteS3ObjectsByLocation([result.banner, result.thumbnail]);
    }

    if (imageData.length > 0) {
      await deleteMultipleAssetsByArray({
        assetUrl: {
          $in: imageData,
        },
      });
    }
    await deleteS3ObjectsByLocation(imageData);

    try {
      const imageAssets = [];
      if (Object.keys(albums)?.length) {
        Object.keys(albums).forEach((albumName) => {
          (albums[albumName] || []).forEach((img) => {
            imageAssets.push({
              sourceType: ASSET_SOURCE.REAL_WEDDING,
              sourceId: result._id,
              album: albumName,
              assetUrl: img,
              assetType: "image",
              tags: updateData?.tags || result?.tags,
            });
          });
        });
      }

      if (imageAssets.length > 0) {
        await insertMultipleAssets(imageAssets);
      }
    } catch (error) {
      if (req.body?.albums) {
        const data = JSON.parse(req.body?.albums);
        const imgUrls = [];
        if (Object.keys(data)?.length) {
          Object.keys(data).forEach((albumName) => {
            (data[albumName] || []).forEach((img) => {
              imgUrls.push(img);
            });
          });
        }

        if (imgUrls?.length) {
          await deleteS3ObjectsByLocation(imgUrls);
        }
      }
      return UNKNOWN(
        res,
        error,
        "Error while new image upload in the Real wedding, the other changes are saved though!!"
      );
    }
    return OK(res, updateData, "Updated The Details of the Wedding !!");
  } catch (error) {
    if (req.body?.albums) {
      const data = JSON.parse(req.body?.albums);
      const imgUrls = [];
      if (Object.keys(data)?.length) {
        Object.keys(data).forEach((albumName) => {
          (data[albumName] || []).forEach((img) => {
            imgUrls.push(img);
          });
        });
      }

      if (imgUrls?.length) {
        await deleteS3ObjectsByLocation(imgUrls);
      }
    }

    await deleteS3FilesWhenError(req);
    return UNKNOWN(
      res,
      error,
      "Failed to Update The Details of the Wedding !!"
    );
  }
}

export async function deleteRealWeddingController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized User");
    }

    const _id = req.query?._id ? new Types.ObjectId(req.query._id) : null;

    if (_id) {
      const checkForWeddingTaleExist = isWeddingTaleExist(_id);

      if (!checkForWeddingTaleExist) {
        return ERROR(res, null, "Wedding tale doesn't exist with this id");
      }
    }

    const result = await deleteRealWedding(_id);

    const imageAssets = await getAssetsBySourceId({
      sourceId: _id,
    });

    await deleteMultipleAssets({
      sourceId: _id,
    });

    const imgUrls = imageAssets.map((image) => image.assetUrl);
    await deleteS3ObjectsByLocation([
      ...imgUrls,
      result?.banner,
      result?.thumbnail,
    ]);

    return OK(res, result, "Deleted wedding tales  !!");
  } catch (error) {
    return UNKNOWN(res, error, "There was an Error Deleting the Wedding !!");
  }
}
