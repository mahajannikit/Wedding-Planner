import { Types } from "mongoose";
import { USER_TYPE } from "../lib/auth.constant";
import {
  getAllReviews,
  deleteReview,
  createReview,
  checkReview,
} from "../services/review.service";
import { checkVendorService } from "../services/vendor.service";
import { OK, ERROR, UNKNOWN, UNAUTHORIZED, BAD } from "../utils/responseHelper";
import { generateAggregationPipeline } from "../utils/generatePipeline";
import { resolveMessage } from "../utils/messageResolver";

export async function getAllReviewsController(req, res) {
  try {
    const queryParams = req.query;
    const matchQuery = {};

    const userId = queryParams?.userId
      ? new Types.ObjectId(queryParams?.userId)
      : "";
    let vendorId = queryParams?.vendorId
      ? new Types.ObjectId(queryParams?.vendorId)
      : "";

    const vendorSlug = queryParams?.vendorSlug;

    if (vendorSlug && !vendorId) {
      const vendorData = await checkVendorService({
        vendorSlug,
      });

      if (!vendorData) {
        return ERROR(res, null, "No vendor found with this slug");
      }

      vendorId = vendorData?._id;
    }

    if (userId) {
      matchQuery.userId = userId;
    }
    if (vendorId) {
      matchQuery.vendorId = vendorId;
    }

    let pipeline = [
      {
        $match: matchQuery,
      },
    ];

    pipeline.push(
      {
        $lookup: {
          from: "usermodels",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      {
        $lookup: {
          from: "vendormodels",
          localField: "vendorId",
          foreignField: "_id",
          as: "vendor",
        },
      }
    );
    if (queryParams.searchTerm) {
      pipeline.push({
        $match: {
          "vendor.businessName": {
            $regex: new RegExp(queryParams.searchTerm, "i"),
          },
        },
      });
    }

    pipeline = generateAggregationPipeline(
      queryParams,
      pipeline,
      "updatedAt",
      true
    );
    let indexOfFacet = -1;
    pipeline.forEach((obj, index) => {
      if (obj.$facet) {
        indexOfFacet = index;
      }
    });
    if (indexOfFacet !== -1) {
      pipeline[indexOfFacet].$facet.averageRating = [
        {
          $group: {
            _id: null,
            averageReview: { $avg: "$reviewStar" },
          },
        },
      ];
      pipeline[indexOfFacet].$facet.reviewDistribution = [
        {
          $group: {
            _id: "$reviewStar",
            count: { $sum: 1 },
          },
        },
      ];
    }
    const data = await getAllReviews(pipeline);
    return OK(res, data, "Reviews fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong please try  again later.");
  }
}

export async function deleteReviewController(req, res) {
  try {
    const { user } = req;
    if (
      !user ||
      (user.userType !== USER_TYPE.ADMIN &&
        user.userType !== USER_TYPE.CUSTOMER)
    ) {
      return UNAUTHORIZED(res, null, "Unautorized User !!");
    }
    const { _id, toggle } = req.query;
    const reviewExists = await checkReview({
      _id: new Types.ObjectId(_id),
    });
    if (!reviewExists) {
      return BAD(res, null, "Review with  given id does not exists !!");
    }
    const data = await deleteReview(_id, toggle);
    return OK(res, data, "Review deleted Successfully !!!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong please try  again later.");
  }
}

export async function createReviewController(req, res) {
  try {
    const { user } = req;
    if (!user || user.userType !== USER_TYPE.CUSTOMER) {
      return UNKNOWN(res, null, "Unauthorized User");
    }
    const reviewData = req.body;

    reviewData.userId = reviewData?.userId
      ? new Types.ObjectId(reviewData.userId)
      : "";

    reviewData.vendorId = reviewData?.vendorId
      ? new Types.ObjectId(reviewData.vendorId)
      : "";

    const vendorSlug = reviewData?.vendorSlug;

    if (vendorSlug && !reviewData.vendorId) {
      const vendorData = await checkVendorService({
        vendorSlug,
      });

      if (!vendorData) {
        return ERROR(res, null, "No vendor found with this slug");
      }

      reviewData.vendorId = vendorData?._id;
    }

    const reviewExists = await checkReview({
      userId: reviewData.userId,
      vendorId: reviewData.vendorId,
    });

    if (!reviewExists) {
      const savedData = await createReview(reviewData);
      return OK(res, savedData, "Your Review has been submitted successfully!");
    }
    return ERROR(res, null, resolveMessage("errors.duplicateReviewError"));
  } catch (error) {
    return UNKNOWN(
      res,
      error,
      "Something went wrongm please try  again later."
    );
  }
}
