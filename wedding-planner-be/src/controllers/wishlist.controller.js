import { Types } from "mongoose";
import { USER_TYPE } from "../lib/auth.constant";
import { BAD, OK, UNAUTHORIZED, UNKNOWN } from "../utils/responseHelper";
import {
  addItemToWishlist,
  checkWishlistItem,
  removeItemFromWishlist,
  getAllWishlist,
} from "../services/wishlist.service";
import { generateAggregationPipeline } from "../utils/generatePipeline";

const getAuthUserId = (user) => user?._id?.toString?.() || user?._doc?._id?.toString?.() || "";

const VALID_ITEM_TYPES = ["vendor", "invite", "asset", "blog", "realWedding"];

const validateItemPayload = (itemId, itemType) => {
  if (!itemId || !itemType) {
    return "Please provide all the required details !!";
  }
  if (!VALID_ITEM_TYPES.includes(itemType)) {
    return "Invalid item type provided.";
  }
  return null;
};

export async function addWishlistItemController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.CUSTOMER) {
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }
    const userId = getAuthUserId(user);
    if (!userId) {
      return BAD(res, null, "User id missing in auth token.");
    }

    const { itemId, itemType } = req.body;
    const validationError = validateItemPayload(itemId, itemType);
    if (validationError) {
      return BAD(res, null, validationError);
    }

    const wishlistExists = await checkWishlistItem({
      userId: new Types.ObjectId(userId),
      itemId: new Types.ObjectId(itemId),
      itemType,
    });
    if (wishlistExists) {
      return BAD(res, null, "Item already exists in wishlist.");
    }

    const result = await addItemToWishlist({
      userId: new Types.ObjectId(userId),
      itemId: new Types.ObjectId(itemId),
      itemType,
    });
    return OK(res, result, "Item added to wishlist successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}

export async function removeWishlistItemController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.CUSTOMER) {
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }
    const userId = getAuthUserId(user);
    if (!userId) {
      return BAD(res, null, "User id missing in auth token.");
    }

    const { itemId, itemType } = req.body;
    const validationError = validateItemPayload(itemId, itemType);
    if (validationError) {
      return BAD(res, null, validationError);
    }

    const removed = await removeItemFromWishlist({
      userId: new Types.ObjectId(userId),
      itemId: new Types.ObjectId(itemId),
      itemType,
    });
    if (!removed) {
      return BAD(res, null, "Item not found in wishlist.");
    }
    return OK(res, removed, "Item removed from wishlist successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}

export async function wishlistItem(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.CUSTOMER) {
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }
    const userId = getAuthUserId(user);
    if (!userId) {
      return BAD(res, null, "User id missing in auth token.");
    }
    const { itemId, itemType } = req.body;
    const validationError = validateItemPayload(itemId, itemType);
    if (validationError) {
      return BAD(res, null, validationError);
    }
    const wishlistExists = await checkWishlistItem({
      userId: new Types.ObjectId(userId),
      itemId: new Types.ObjectId(itemId),
      itemType,
    });
    if (wishlistExists) {
      await removeItemFromWishlist({
        userId: new Types.ObjectId(userId),
        itemId: new Types.ObjectId(itemId),
        itemType,
      });
      return OK(res, null, "Item removed from wishlist successfully !!");
    }
    const result = await addItemToWishlist({
      userId: new Types.ObjectId(userId),
      itemId: new Types.ObjectId(itemId),
      itemType,
    });
    return OK(res, result, "item wishlisted successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}

export async function getAllWishlistController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.CUSTOMER) {
      return UNAUTHORIZED(res, null, "Unauthorized user !!");
    }
    const userId = getAuthUserId(user);
    if (!userId) {
      return BAD(res, null, "User id missing in auth token.");
    }
    const queryParams = req.query;
    if (!queryParams.itemType || !VALID_ITEM_TYPES.includes(queryParams.itemType)) {
      return BAD(res, null, "Valid itemType query param is required.");
    }
    
    const vendorQuery = [
      {
        $lookup: {
          from: "vendormodels",
          localField: "itemId",
          foreignField: "_id",
          as: "vendorData",
        },
      },
      {
        $unwind: "$vendorData",
      },
      {
        $match: {
          "vendorData.activeStatus": "active",
        },
      },
      {
        $lookup: {
          from: "reviewmodels",
          localField: "vendorData._id",
          foreignField: "vendorId",
          as: "vendorData.reviews",
        },
      },
      {
        $addFields: {
          "vendorData.reviewCount": {
            $size: "$vendorData.reviews",
          },
          "vendorData.averageRatingStar": {
            $avg: "$vendorData.reviews.reviewStar",
          },
        },
      },
      {
        $lookup: {
          from: "enquirymodels",
          localField: "vendorData._id",
          foreignField: "vendorInfo",
          as: "vendorData.enquiries",
        },
      },
      {
        $addFields: {
          "vendorData.enquiryCount": {
            $size: "$vendorData.enquiries",
          },
        },
      },
      {
        $lookup: {
          from: "assetmodels",
          localField: "vendorData._id",
          foreignField: "sourceId",
          as: "vendorData.portfolio",
        },
      },
      {
        $lookup: {
          from: "questionmodels",
          localField: "vendorData.additionalQA.questionId",
          foreignField: "_id",
          as: "vendorData.questionsData",
        },
      },
      {
        $lookup: {
          from: "vendorcategorymodels",
          localField: "vendorData.category",
          foreignField: "_id",
          as: "vendorData.categoryData",
        },
      },
      {
        $lookup: {
          from: "statemodels",
          localField: "vendorData.state",
          foreignField: "_id",
          as: "vendorData.state",
        },
      },
      {
        $lookup: {
          from: "citymodels",
          localField: "vendorData.city",
          foreignField: "_id",
          as: "vendorData.city",
        },
      },
      {
        $lookup: {
          from: "wishlistmodels",
          localField: "vendorData._id",
          foreignField: "itemId",
          as: "wishlist",
        },
      },
      {
        $project: {
          itemType: 1,
          userId: 1,
          _id: 1,
          itemId: 1,
          vendorData: 1,
        },
      },
    ];
    // const blogQuery = [
    //   {
    //     $lookup: {
    //       from: "blogmodels",
    //       localField: "itemId",
    //       foreignField: "_id",
    //       as: "blogData",
    //     },
    //   },
    //   // Stage 3: Unwind the blogData array
    //   {
    //     $unwind: "$blogData",
    //   },
    //   // Stage 4: Lookup common category details
    //   {
    //     $lookup: {
    //       from: "commoncategorymodels",
    //       localField: "blogData.category",
    //       foreignField: "_id",
    //       as: "blogData.categoryDetails",
    //     },
    //   },
    //   // Stage 5: Unwind the categoryDetails array
    //   {
    //     $unwind: "$blogData.categoryDetails",
    //   },
    //   // Stage 6: Lookup assets
    //   {
    //     $lookup: {
    //       from: "assetmodels",
    //       localField: "blogData._id",
    //       foreignField: "sourceId",
    //       as: "blogData.assets",
    //     },
    //   },
    //   // Stage 7: Convert tags to ObjectId
    //   {
    //     $addFields: {
    //       "blogData.convertedTags": {
    //         $map: {
    //           input: "$blogData.tags",
    //           as: "tag",
    //           in: { $toObjectId: "$$tag" },
    //         },
    //       },
    //     },
    //   },
    //   // Stage 8: Lookup tag details
    //   {
    //     $lookup: {
    //       from: "tagmodels",
    //       let: { tags: "$blogData.convertedTags" },
    //       pipeline: [
    //         {
    //           $match: {
    //             $expr: {
    //               $or: [
    //                 { $in: ["$_id", "$$tags"] },
    //                 { $in: ["$subTags._id", "$$tags"] },
    //               ],
    //             },
    //           },
    //         },
    //         {
    //           $addFields: {
    //             matchedSubTags: {
    //               $filter: {
    //                 input: "$subTags",
    //                 as: "subTag",
    //                 cond: { $in: ["$$subTag._id", "$$tags"] },
    //               },
    //             },
    //             isMatchedDirectly: { $in: ["$_id", "$$tags"] },
    //           },
    //         },
    //         {
    //           $project: {
    //             _id: 1,
    //             tagLabel: 1,
    //             tagSlug: 1,
    //             tagDescription: 1,
    //             createdAt: 1,
    //             updatedAt: 1,
    //             __v: 1,
    //             views: 1,
    //             subTags: 1,
    //             matchedSubTags: 1,
    //             isDirectMatch: "$isMatchedDirectly",
    //           },
    //         },
    //       ],
    //       as: "blogData.tagDetails",
    //     },
    //   },
    //   // Stage 9: Lookup wishlist
    //   {
    //     $lookup: {
    //       from: "wishlistmodels",
    //       localField: "blogData._id",
    //       foreignField: "itemId",
    //       as: "wishlist",
    //     },
    //   },
    //   // Stage 10: Project the final data in the required format
    //   {
    //     $project: {
    //       itemType: 1,
    //       userId: 1,
    //       _id: 1,
    //       itemId: 1,
    //       blogData: "$blogData",
    //     },
    //   },
    // ];
    const inviteQuery = [
      {
        $lookup: {
          from: "invitemodels",
          localField: "itemId",
          foreignField: "_id",
          as: "inviteData",
        },
      },
      // Stage 3: Unwind the inviteData array
      {
        $unwind: "$inviteData",
      },
      // Stage 4: Lookup assets
      {
        $lookup: {
          from: "assetmodels",
          localField: "inviteData._id",
          foreignField: "sourceId",
          as: "inviteData.assets",
        },
      },
      // Stage 5: Lookup wedding theme details
      {
        $lookup: {
          from: "commoncategorymodels",
          localField: "inviteData.weddingThemeId",
          foreignField: "_id",
          as: "inviteData.weddingTheme",
        },
      },
      // Stage 6: Lookup wedding culture details
      {
        $lookup: {
          from: "commoncategorymodels",
          localField: "inviteData.weddingCultureId",
          foreignField: "_id",
          as: "inviteData.weddingCulture",
        },
      },
      // Stage 7: Lookup wishlist
      {
        $lookup: {
          from: "wishlistmodels",
          localField: "inviteData._id",
          foreignField: "itemId",
          as: "wishlist",
        },
      },
      // Stage 8: Project the final data in the required format
      {
        $project: {
          itemType: 1,
          userId: 1,
          _id: 1,
          itemId: 1,
          inviteData: "$inviteData",
        },
      },
    ];
    // const realWeddingQuery = [
    //   {
    //     $lookup: {
    //       from: "realweddingmodels",
    //       localField: "itemId",
    //       foreignField: "_id",
    //       as: "realWeddingData",
    //     },
    //   },
    //   // Stage 3: Unwind the realWeddingData array
    //   {
    //     $unwind: "$realWeddingData",
    //   },
    //   // Stage 4: Lookup wedding theme details
    //   {
    //     $lookup: {
    //       from: "commoncategorymodels",
    //       localField: "realWeddingData.weddingThemeId",
    //       foreignField: "_id",
    //       as: "realWeddingData.weddingThemeDetails",
    //     },
    //   },
    //   // Stage 5: Unwind the weddingThemeDetails array
    //   {
    //     $unwind: "$realWeddingData.weddingThemeDetails",
    //   },
    //   // Stage 6: Lookup wedding culture details
    //   {
    //     $lookup: {
    //       from: "commoncategorymodels",
    //       localField: "realWeddingData.weddingCultureId",
    //       foreignField: "_id",
    //       as: "realWeddingData.weddingCultureDetails",
    //     },
    //   },
    //   // Stage 7: Unwind the weddingCultureDetails array
    //   {
    //     $unwind: "$realWeddingData.weddingCultureDetails",
    //   },
    //   // Stage 8: Lookup city details
    //   {
    //     $lookup: {
    //       from: "citymodels",
    //       localField: "realWeddingData.weddingCity",
    //       foreignField: "_id",
    //       as: "realWeddingData.cityDetails",
    //     },
    //   },
    //   // Stage 9: Unwind the cityDetails array
    //   {
    //     $unwind: "$realWeddingData.cityDetails",
    //   },
    //   // Stage 10: Lookup state details within cityDetails
    //   {
    //     $lookup: {
    //       from: "statemodels",
    //       localField: "realWeddingData.cityDetails.stateId",
    //       foreignField: "_id",
    //       as: "realWeddingData.cityDetails.state",
    //     },
    //   },
    //   // Stage 11: Unwind the state array within cityDetails
    //   {
    //     $unwind: "$realWeddingData.cityDetails.state",
    //   },
    //   // Stage 12: Lookup assets
    //   {
    //     $lookup: {
    //       from: "assetmodels",
    //       localField: "_id",
    //       foreignField: "sourceId",
    //       as: "realWeddingData.assets",
    //     },
    //   },
    //   // Stage 13: Convert tags to ObjectId
    //   {
    //     $addFields: {
    //       "realWeddingData.convertedTags": {
    //         $map: {
    //           input: "$realWeddingData.tags",
    //           as: "tag",
    //           in: { $toObjectId: "$$tag" },
    //         },
    //       },
    //     },
    //   },
    //   // Stage 14: Lookup tag details
    //   {
    //     $lookup: {
    //       from: "tagmodels",
    //       let: { tags: "$realWeddingData.convertedTags" },
    //       pipeline: [
    //         {
    //           $match: {
    //             $expr: {
    //               $or: [
    //                 { $in: ["$_id", "$$tags"] },
    //                 { $in: ["$subTags._id", "$$tags"] },
    //               ],
    //             },
    //           },
    //         },
    //         {
    //           $addFields: {
    //             matchedSubTags: {
    //               $filter: {
    //                 input: "$subTags",
    //                 as: "subTag",
    //                 cond: { $in: ["$$subTag._id", "$$tags"] },
    //               },
    //             },
    //             isMatchedDirectly: { $in: ["$_id", "$$tags"] },
    //           },
    //         },
    //         {
    //           $project: {
    //             _id: 1,
    //             tagLabel: 1,
    //             tagSlug: 1,
    //             tagDescription: 1,
    //             createdAt: 1,
    //             updatedAt: 1,
    //             __v: 1,
    //             views: 1,
    //             subTags: 1,
    //             matchedSubTags: 1,
    //             isDirectMatch: "$isMatchedDirectly",
    //           },
    //         },
    //       ],
    //       as: "realWeddingData.tagDetails",
    //     },
    //   },
    //   // Stage 15: Lookup tagged vendor data
    //   {
    //     $lookup: {
    //       from: "vendormodels",
    //       localField: "realWeddingData.taggedVendors",
    //       foreignField: "_id",
    //       as: "realWeddingData.taggedVendorData",
    //     },
    //   },
    //   // Stage 16: Lookup wishlist
    //   {
    //     $lookup: {
    //       from: "wishlistmodels",
    //       localField: "realWeddingData._id",
    //       foreignField: "itemId",
    //       as: "wishlist",
    //     },
    //   },
    //   // Stage 17: Project the final data in the required format
    //   {
    //     $project: {
    //       itemType: 1,
    //       userId: 1,
    //       _id: 1,
    //       itemId: 1,
    //       realWeddingData: "$realWeddingData",
    //     },
    //   },
    // ];
    let query = [
      // Stage 1: Match itemType "vendor"
      {
        $match: {
          userId: new Types.ObjectId(userId),
          itemType: queryParams.itemType,
        },
      },
    ];

    if (queryParams.itemType === "vendor") {
      query.push(...vendorQuery);
    }
    // if (queryParams.itemType === "blog") {
    //   query.push(...blogQuery);
    // }
    if (queryParams.itemType === "invite") {
      query.push(...inviteQuery);
    }
    // if (queryParams.itemType === "realWedding") {
    //   query.push(...realWeddingQuery);
    // }
    query = generateAggregationPipeline(queryParams, query);
    const result = await getAllWishlist(query);
    return OK(res, result, " wishlist fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}
