import { Types } from "mongoose";
import moment from "moment-timezone";
import {
  checkVendorService,
  updateVendorView,
} from "../services/vendor.service";
import { createView, getViewData } from "../services/view.service";
import { UNKNOWN, OK, BAD } from "../utils/responseHelper";
import { updateBlogView } from "../services/blog.service";
import { updateRealWeddingView } from "../services/realWedding.service";
import { updateInviteView } from "../services/invites.service";
import { updateTagView } from "../services/tags.service";
import { updateAssetView } from "../services/assets.service";

export async function createViewContoller(req, res) {
  try {
    const { vendorId } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    today.setDate(today.getDate() + 1);
    if (!vendorId) {
      return BAD(res, null, "vendor ID not present !!");
    }
    const vendorExists = await checkVendorService({
      _id: new Types.ObjectId(vendorId),
    });
    if (!vendorExists) {
      return BAD(res, null, "vendor not found !!");
    }
    const result = await createView({
      vendorId: new Types.ObjectId(vendorId),
      date: today,
    });
    await updateVendorView({
      _id: new Types.ObjectId(vendorId),
    });
    return OK(res, result, "View generated successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again");
  }
}

export async function getViewController(req, res) {
  try {
    const { vendorId, month, year } = req.params;

    let startDate;
    let endDate;
    if (month && year) {
      startDate = new Date(year, month - 1, 1);
      endDate = new Date(year, month, 0);
    } else {
      endDate = moment();
      startDate = moment(endDate.year(), endDate.month(), endDate.date() - 6);
    }
    const query = [
      {
        $match: {
          vendorId: new Types.ObjectId(vendorId),
          date: {
            $gte: startDate,
            $lte: endDate,
          },
        },
      },
      {
        $group: {
          _id: "$vendorId",
          totalViews: {
            $sum: "$views",
          },
        },
      },
      {
        $project: {
          vendorId: "$_id",
          totalViews: 1,
          _id: 0,
        },
      },
    ];
    const result = await getViewData(query);
    return OK(res, result, "Views fetched successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again");
  }
}

export async function increaseViewCount(req, res) {
  try {
    const { categoryName, categoryId } = req.query;
    if (!categoryName || !categoryId) {
      return BAD(res, null, "Please provide alll the fromd  fields !!");
    }
    const _id = new Types.ObjectId(categoryId);
    switch (categoryName.toLowerCase()) {
      case "blog":
        await updateBlogView({ _id });
        break;
      case "wedding":
        await updateRealWeddingView({ _id });
        break;
      case "invite":
        await updateInviteView({ _id });
        break;
      case "tag":
        await updateTagView({ _id });
        break;
      case "asset":
        await updateAssetView({ _id });
        break;
      default:
        return null;
    }
    return OK(res, null, "Count Incremented Successfully !!");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again !!");
  }
}
