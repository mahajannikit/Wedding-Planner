import VendorModel from "../mongoDB/models/vendorModel"; // Vendor model
import { OK, BAD } from "../utils/responseHelper"; // Response helper functions
import { generateAggregationPipeline } from "../utils/generatePipeline";

export const getVendorsByCategory = async (req, res) => {
  try {
    const queryParams = req.query;
    const { budget, category } = req.body;
    const { sortOn } = queryParams;

    if (!budget) {
      return BAD(res, null, "Budget category is required");
    }

    const budgetRanges = {
      1000000: [
        { category: "venues", max: 300000 },
        { category: "catering", max: 350000 },
        { category: "decor and gifts", max: 150000 },
        { category: "photographers", max: 120000 },
        { category: "makeup artist", max: 30000 },
        { category: "entertainment", max: 80000 },
      ],
      2000000: [
        { category: "venues", max: 700000 },
        { category: "catering", max: 600000 },
        { category: "decor and gifts", max: 400000 },
        { category: "photographers", max: 200000 },
        { category: "makeup artist", max: 70000 },
        { category: "entertainment", max: 150000 },
      ],
      3000000: [
        { category: "venues", max: 1000000 },
        { category: "catering", max: 900000 },
        { category: "decor and gifts", max: 500000 },
        { category: "photographers", max: 400000 },
        { category: "makeup artist", max: 250000 },
        { category: "entertainment", max: 250000 },
      ],
    };

    const ranges = budgetRanges[budget];
    if (!ranges) {
      return BAD(res, null, "Invalid budget category");
    }

    // Map price conditions based on budget
    let priceConditions = ranges.map((range) => ({
      "categoryData.categoryName": range.category,
      mainServicePrice: { $lte: range.max },
    }));

    // Filter conditions if category is provided
    if (category) {
      priceConditions = priceConditions.filter(
        (condition) => condition["categoryData.categoryName"] === category
      );

      if (priceConditions.length === 0) {
        return BAD(
          res,
          null,
          `No price range found for the category: ${category}`
        );
      }
    }

    // Build the match query
    const matchQuery = { $or: priceConditions };

    // Start building the aggregation pipeline
    let pipeline = [
      {
        $match: {
          isSubscriptionActive: true,
          activeStatus: "active",
        },
      },
      {
        $lookup: {
          from: "vendorcategorymodels",
          localField: "category",
          foreignField: "_id",
          as: "categoryData",
        },
      },
      { $unwind: { path: "$categoryData" } },
      { $match: matchQuery },
      {
        $lookup: {
          from: "reviewmodels",
          localField: "_id",
          foreignField: "vendorId",
          as: "reviews",
        },
      },
      {
        $addFields: {
          reviewCount: { $size: "$reviews" },
          averageRatingStar: { $avg: "$reviews.reviewStar" },
        },
      },
      {
        $lookup: {
          from: "enquirymodels",
          localField: "_id",
          foreignField: "vendorInfo",
          as: "enquiries",
        },
      },
      {
        $addFields: {
          enquiryCount: { $size: "$enquiries" },
        },
      },
      {
        $lookup: {
          from: "assetmodels",
          localField: "_id",
          foreignField: "sourceId",
          as: "portfolio",
        },
      },
      {
        $lookup: {
          from: "questionmodels",
          localField: "additionalQA.questionId",
          foreignField: "_id",
          as: "questionsData",
        },
      },
      {
        $lookup: {
          from: "statemodels",
          localField: "state",
          foreignField: "_id",
          as: "state",
        },
      },
      {
        $lookup: {
          from: "citymodels",
          localField: "city",
          foreignField: "_id",
          as: "city",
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
        $group: {
          _id: "$_id",
          vendorDetails: { $first: "$$ROOT" },
        },
      },
      {
        $replaceRoot: { newRoot: "$vendorDetails" },
      },
    ];

    if (queryParams?.excludeVendorSlug) {
      pipeline.push({
        $sample: { size: 10 }, // Sample a larger set to ensure diversity before applying sort and limit
      });
    }

    // Add sorting and pagination
    pipeline = generateAggregationPipeline(
      queryParams,
      pipeline,
      sortOn || "createdAt",
      true,
      {
        isFeatured: -1,
      }
    );

    // Fetch data from the database
    const [data] = await VendorModel.aggregate(pipeline);

    delete data?.data?.password;

    return OK(res, data, "Data fetched successfully!");
  } catch (error) {
    return BAD(res, error.message, "Server Error");
  }
};
