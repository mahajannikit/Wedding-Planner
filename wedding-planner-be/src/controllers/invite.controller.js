const { startSession, Types, default: mongoose } = require("mongoose");

const InviteService = require("../services/invites.service");
const assetService = require("../services/assets.service");
const {
  OK,
  UNAUTHORIZED,
  UNKNOWN,
  BAD,
  ERROR,
} = require("../utils/responseHelper");
const { USER_TYPE } = require("../lib/auth.constant");
const { nameToSlug } = require("../utils/commonFunctions");
const { generateAggregationPipeline } = require("../utils/generatePipeline");
const {
  deleteS3FilesWhenError,
  deleteS3ObjectsByLocation,
} = require("../utils/s3.utils");
const { INVITES_VIDEO_SOURCE } = require("../lib/invites.constants");

exports.getWeddingInvites = async (req, res) => {
  try {
    const queryParams = req.query;
    const matchQuery = {};

    const { searchTerm, weddingThemes, weddingCultures, inviteTypes, price } =
      req.body;

    const weddingThemesObjectIds = weddingThemes
      ? weddingThemes.map((id) => new Types.ObjectId(id))
      : [];
    const weddingCulturesObjectIds = weddingCultures
      ? weddingCultures.map((id) => new Types.ObjectId(id))
      : [];

    if (inviteTypes?.length) {
      matchQuery.inviteType = {
        $in: inviteTypes,
      };
    }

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

    if (price) {
      const minPrice = price[0];
      const maxPrice = price[1];
      matchQuery.price = { $gte: minPrice, $lte: maxPrice };
    }

    if (queryParams?.inviteSlug) {
      matchQuery.inviteSlug = queryParams?.inviteSlug;
    }

    if (queryParams?.excludeInviteSlug) {
      matchQuery.inviteSlug = { $ne: queryParams?.excludeInviteSlug };
    }

    if (searchTerm) {
      matchQuery.title = {
        $regex: new RegExp(searchTerm, "i"),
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
          from: "assetmodels",
          localField: "_id",
          foreignField: "sourceId",
          as: "assets",
        },
      },
      {
        $lookup: {
          from: "commoncategorymodels",
          localField: "weddingThemeId",
          foreignField: "_id",
          as: "weddingTheme",
        },
      },
      {
        $lookup: {
          from: "commoncategorymodels",
          localField: "weddingCultureId",
          foreignField: "_id",
          as: "weddingCulture",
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

    if (queryParams?.excludeInviteSlug) {
      pipeline.push({
        $sample: { size: 100 }, // Sample a larger set to ensure diversity before applying sort and limit
      });
    }

    pipeline = generateAggregationPipeline(queryParams, pipeline);
    const result = await InviteService.getWeddingInvites(pipeline);
    return OK(res, result, "Wedding invites fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Error in getting wedding invites !!");
  }
};

exports.createWeddingInvite = async (req, res) => {
  const session = await startSession();
  session.startTransaction();
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized User !!");
    }

    const {
      title,
      description,
      inviteType,
      tags,
      weddingCultureId,
      weddingThemeId,
      videoUrl,
      price,
      videoSource,
    } = req.body;

    const isInviteAlreadyExist = await InviteService.checkInviteService({
      title,
    });

    if (isInviteAlreadyExist) {
      await deleteS3FilesWhenError(req);
      return ERROR(
        res,
        null,
        "Invite already exists with these title, please change title"
      );
    }

    const result = await InviteService.createWeddingInvite(
      {
        title,
        inviteSlug: nameToSlug(title),
        description,
        inviteType,
        weddingCultureId,
        weddingThemeId,
        price,
      },
      session
    );

    const videoFile = req?.files?.videoFile?.[0]
      ? req?.files?.videoFile[0]?.location
      : null;

    const imageData = req?.files?.images.map((image) => ({
      sourceType: "weddingInvite",
      sourceId: result?._id,
      album: "",
      videoSource,
      videoUrl:
        videoSource === INVITES_VIDEO_SOURCE.VIDEO_FILE ? videoFile : videoUrl,
      assetUrl: image?.location || "",
      assetType: videoUrl || videoFile ? "video" : "image",
      tags: tags ? JSON.parse(tags || "") : [],
    }));
    await assetService.insertMultipleAssets(imageData, session);
    await session.commitTransaction();
    await session.endSession();
    return OK(res, result, "Wedding invite created successfully.");
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Error in creating wedding invite.");
  }
};

exports.updateWeddingInvite = async (req, res) => {
  const session = await startSession();
  session.startTransaction();
  try {
    const { user } = req;
    const inviteId = req.query._id;

    if (!user || user.userType !== USER_TYPE.ADMIN) {
      await deleteS3FilesWhenError(req);
      return UNAUTHORIZED(res, null, "Unauthorized User !!");
    }

    if (!inviteId) {
      await deleteS3FilesWhenError(req);
      return BAD(res, null, "Please send invite id !!");
    }

    const inviteData = await InviteService.checkInviteService({
      _id: new mongoose.Types.ObjectId(inviteId),
    });

    if (!inviteData) {
      await deleteS3FilesWhenError(req);
      return BAD(res, null, "Invalid invite id or invite not found !!");
    }

    const updateData = req.body;

    let deleteAssets = [];

    if (updateData?.deleteAssets) {
      deleteAssets = await JSON.parse(updateData.deleteAssets);
    }

    const assetIdsToDelete =
      deleteAssets?.map((item) => new Types.ObjectId(item.id)) ?? [];

    if (assetIdsToDelete.length > 0) {
      await assetService.deleteMultipleAssetsByArray({
        _id: {
          $in: assetIdsToDelete,
        },
      });
      const deleteAssetUrls = deleteAssets.map((image) => image.src);
      await deleteS3ObjectsByLocation(deleteAssetUrls);
    }

    const { tags, videoSource, videoUrl } = updateData;

    const videoFile = req?.files?.videoFile
      ? req?.files?.videoFile[0]?.location
      : null;

    if (req?.files?.images?.length > 0) {
      const imageData = await req?.files?.images.map((image) => ({
        sourceType: "weddingInvite",
        sourceId: inviteId,
        album: "",
        videoSource,
        videoUrl:
          videoSource === INVITES_VIDEO_SOURCE.VIDEO_FILE
            ? videoFile
            : videoUrl,
        assetUrl: image?.location,
        assetType: videoUrl || videoFile ? "video" : "image",
        tags: tags ? JSON.parse(tags || "") : [],
      }));
      await assetService.insertMultipleAssets(imageData, session);
    } else if (videoFile || videoUrl) {
      const currentAsset = await assetService.getAssetsBySourceId({
        sourceId: new mongoose.Types.ObjectId(inviteId),
        assetType: "video",
      });
      if (currentAsset.length > 0) {
        await assetService.updateAsset(currentAsset[0]._id, {
          videoSource,
          videoUrl:
            videoSource === INVITES_VIDEO_SOURCE.VIDEO_FILE
              ? videoFile
              : videoUrl,
        });
      }
    }
    if (videoUrl) {
      delete updateData.videoUrl;
    }
    delete updateData.deleteAssets;
    delete updateData.tags;

    if (updateData?.title) {
      updateData.inviteSlug = nameToSlug(updateData.title);
    }

    const updatedInvite = await InviteService.updateWeddingInvite(
      {
        _id: new Types.ObjectId(inviteId),
      },
      updateData
    );

    await session.commitTransaction();
    await session.endSession();
    return OK(res, updatedInvite, "Wedding invite updated successfully.");
  } catch (error) {
    await session.abortTransaction();
    await session.endSession();
    await deleteS3FilesWhenError(req);
    return UNKNOWN(res, error, "Error updating wedding invite.");
  }
};

exports.deleteWeddingInvite = async (req, res) => {
  try {
    const { user } = req;
    const inviteId = req.query._id;
    if (!user || user.userType !== USER_TYPE.ADMIN) {
      return UNAUTHORIZED(res, null, "Unauthorized User !!");
    }

    if (!inviteId) {
      return BAD(res, null, "Invalid invite id or invite id not found");
    }
    const inviteExists = await InviteService.checkInviteService({
      _id: new Types.ObjectId(inviteId),
    });

    if (!inviteExists) {
      return ERROR(res, null, "Invite does not exists !!");
    }

    const deletedInvite = await InviteService.deleteWeddingInvite({
      _id: new Types.ObjectId(inviteId),
    });

    const imageData = await assetService.getAssetsBySourceId({
      sourceId: new Types.ObjectId(inviteId),
    });
    await assetService.deleteMultipleAssets({
      sourceId: new Types.ObjectId(inviteId),
    });
    const imageUrls = imageData.map((image) => image.assetUrl);
    const videoUrls = imageData
      .filter(
        (image) =>
          image.assetType === "video" &&
          image.videoSource === INVITES_VIDEO_SOURCE.VIDEO_FILE
      )
      .map((item) => item.videoUrl);
    await deleteS3ObjectsByLocation([...imageUrls, ...videoUrls]);
    return OK(res, deletedInvite, "invite has been deleted successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
};
