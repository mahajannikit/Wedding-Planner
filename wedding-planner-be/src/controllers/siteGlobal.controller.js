import { getBlogByAggregation } from "../services/blog.service";
import {
  getAllCommonCatagories,
  getAllVendorCatagories,
} from "../services/category.service";
import { getAllCities } from "../services/city.service";
import { getAllRealWeddings } from "../services/realWedding.service";
import { getAllStates } from "../services/state.service";
import { getTagsAggregate } from "../services/tags.service";
import { generateAggregationPipeline } from "../utils/generatePipeline";
import { OK, UNKNOWN } from "../utils/responseHelper";

export async function getAllSiteGlobal(req, res) {
  try {
    const params = req.body;
    const {
      vendorCategoryParams,
      statesParams,
      citiesParams,
      allTagsParams,
      commonCategoriesParams,
      blogsParams,
      tagsUngroupedParams,
      weddingTalesParams,
    } = params;

    // 1. vendorCategories
    const vendorCategoriesMatchQuery = {};
    if (vendorCategoryParams?.isActive) {
      vendorCategoriesMatchQuery.isActive = vendorCategoryParams?.isActive;
    }

    let vendorCategoriespipeline = [
      {
        $match: vendorCategoriesMatchQuery,
      },
      {
        $lookup: {
          from: "vendormodels",
          localField: "_id",
          foreignField: "category",
          as: "vendorData",
        },
      },
    ];
    vendorCategoriespipeline = generateAggregationPipeline(
      vendorCategoryParams,
      vendorCategoriespipeline,
      vendorCategoryParams?.sortOn,
      true
    );

    // 2. States
    const StatesMatchQuery = {};
    if (statesParams?.isActive) {
      StatesMatchQuery.isActive = statesParams?.isActive;
    }

    let Statespipeline = [
      {
        $match: StatesMatchQuery,
      },
      {
        $lookup: {
          from: "citymodels",
          localField: "_id",
          foreignField: "stateId",
          as: "cityData",
        },
      },
    ];
    Statespipeline = generateAggregationPipeline(
      statesParams,
      Statespipeline,
      statesParams?.sortOn,
      true
    );

    // 3. Cities
    const CitiesMatchQuery = {};
    if (citiesParams?.isActive) {
      CitiesMatchQuery.isActive = citiesParams?.isActive;
    }

    let Citiespipeline = [
      {
        $match: CitiesMatchQuery,
      },
      {
        $lookup: {
          from: "statemodels",
          localField: "stateId",
          foreignField: "_id",
          as: "state",
        },
      },
    ];
    Citiespipeline = generateAggregationPipeline(
      citiesParams,
      Citiespipeline,
      citiesParams?.sortOn,
      true
    );

    // 4. Tags
    const TagsMatchQuery = {};
    if (allTagsParams?.isActive) {
      TagsMatchQuery.isActive = allTagsParams?.isActive;
    }

    let TagsMatchQuerypipeline = [
      {
        $match: TagsMatchQuery,
      },
    ];
    TagsMatchQuerypipeline = generateAggregationPipeline(
      allTagsParams,
      TagsMatchQuerypipeline,
      allTagsParams?.sortOn,
      true
    );

    // 5. CommonCategories
    const CommonCategoriesMatchQuery = {};
    if (commonCategoriesParams?.isActive) {
      CommonCategoriesMatchQuery.isActive = commonCategoriesParams?.isActive;
    }

    let CommonCategoriespipeline = [
      {
        $match: CommonCategoriesMatchQuery,
      },
    ];
    CommonCategoriespipeline = generateAggregationPipeline(
      commonCategoriesParams,
      CommonCategoriespipeline,
      commonCategoriesParams?.sortOn,
      true
    );

    // 6.blogsParams

    let Blogspipeline = [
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
      },
    ];
    Blogspipeline = generateAggregationPipeline(
      blogsParams,
      Blogspipeline,
      blogsParams?.sortOn,
      true
    );

    // 7. TagsUngrouped
    const sortOn = tagsUngroupedParams?.sortOn || "createdAt";
    const skip =
      ((parseInt(tagsUngroupedParams?.page, 10) || 1) - 1) *
      (parseInt(tagsUngroupedParams?.limit, 10) || 10);
    const getTagsAggregatePipeline = [
      { $sort: { [sortOn]: parseInt(tagsUngroupedParams?.sort, 10) || -1 } },
      { $skip: skip },
    ];
    if (tagsUngroupedParams?.limit) {
      getTagsAggregatePipeline.push({
        $limit: parseInt(tagsUngroupedParams.limit, 10),
      });
    }
    const TagsUngroupedpipeline = [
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
          data: getTagsAggregatePipeline,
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

    // 8. WeddingTales
    const WeddingTalesMatchQuery = {};
    if (weddingTalesParams?.isActive) {
      WeddingTalesMatchQuery.isActive = weddingTalesParams?.isActive;
    }

    let WeddingTalespipeline = [
      {
        $match: WeddingTalesMatchQuery,
      },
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
    ];
    WeddingTalespipeline = generateAggregationPipeline(
      weddingTalesParams,
      WeddingTalespipeline,
      weddingTalesParams?.sortOn,
      true
    );
    const result = await Promise.all([
      getAllVendorCatagories(vendorCategoriespipeline),
      getAllStates(Statespipeline),
      getAllCities(Citiespipeline),
      getTagsAggregate(TagsMatchQuerypipeline),
      getAllCommonCatagories(CommonCategoriespipeline),
      getBlogByAggregation(Blogspipeline),
      getTagsAggregate(TagsUngroupedpipeline),
      getAllRealWeddings(WeddingTalespipeline),
    ]);
    return OK(res, result, "Data fetched successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong !!");
  }
}
