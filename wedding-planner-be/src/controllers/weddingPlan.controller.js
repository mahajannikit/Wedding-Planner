import { Types } from "mongoose";
import { OK, ERROR, UNKNOWN, BAD } from "../utils/responseHelper";
import { USER_STATUS } from "../lib/auth.constant";
import {
  createWeddingPlan,
  getPlansByVendorId,
  getPublicPlans,
  getPlanById,
  updateWeddingPlanForVendor,
  deleteWeddingPlanForVendor,
} from "../services/weddingPlan.service";
import { checkVendorService } from "../services/vendor.service";

const getAuthUserId = (user) => user?._id?.toString?.() || user?._doc?._id?.toString?.() || "";

export async function addVendorWeddingPlanController(req, res) {
  try {
    const vendorId = getAuthUserId(req.user);
    if (!vendorId) {
      return BAD(res, null, "Vendor id missing in auth token.");
    }
    const {
      title,
      description,
      price,
      images,
      location,
      category,
    } = req.body;

    if (!title || price === undefined || !location || !category) {
      return BAD(
        res,
        null,
        "title, price, location, and category are required."
      );
    }

    const vendor = await checkVendorService({ _id: new Types.ObjectId(vendorId) });
    if (!vendor) {
      return ERROR(res, null, "Vendor profile not found.");
    }

    let imageList = images;
    if (typeof images === "string") {
      try {
        imageList = JSON.parse(images);
      } catch {
        imageList = [];
      }
    }
    if (!Array.isArray(imageList)) {
      imageList = [];
    }

    const plan = await createWeddingPlan({
      title,
      description: description ?? "",
      price: Number(price),
      images: imageList,
      location: new Types.ObjectId(location),
      category: new Types.ObjectId(category),
      vendorId: new Types.ObjectId(vendorId),
    });

    const created = await getPlanById(plan._id);
    return OK(res, created, "Wedding plan created successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}

export async function getVendorWeddingPlansController(req, res) {
  try {
    const vendorId = getAuthUserId(req.user);
    if (!vendorId) {
      return BAD(res, null, "Vendor id missing in auth token.");
    }
    const plans = await getPlansByVendorId(vendorId);
    return OK(res, plans, "Wedding plans fetched successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}

export async function updateVendorWeddingPlanController(req, res) {
  try {
    const vendorId = getAuthUserId(req.user);
    if (!vendorId) {
      return BAD(res, null, "Vendor id missing in auth token.");
    }
    const { planId } = req.params;
    const {
      title,
      description,
      price,
      images,
      location,
      category,
      isActive,
    } = req.body;

    const updates = {};
    if (title !== undefined) {
      updates.title = title;
    }
    if (description !== undefined) {
      updates.description = description;
    }
    if (price !== undefined) {
      updates.price = Number(price);
    }
    if (isActive !== undefined) {
      updates.isActive = Boolean(isActive);
    }

    if (images !== undefined) {
      let imageList = images;
      if (typeof images === "string") {
        try {
          imageList = JSON.parse(images);
        } catch {
          imageList = [];
        }
      }
      updates.images = Array.isArray(imageList) ? imageList : [];
    }
    if (location !== undefined) {
      updates.location = new Types.ObjectId(location);
    }
    if (category !== undefined) {
      updates.category = new Types.ObjectId(category);
    }

    if (Object.keys(updates).length === 0) {
      return BAD(res, null, "No fields to update.");
    }

    const vendor = await checkVendorService({ _id: new Types.ObjectId(vendorId) });
    if (!vendor) {
      return ERROR(res, null, "Vendor profile not found.");
    }

    const updated = await updateWeddingPlanForVendor(planId, vendorId, updates);
    if (!updated) {
      return ERROR(res, null, "Plan not found or you do not have access.");
    }
    return OK(res, updated, "Wedding plan updated successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}

export async function deleteVendorWeddingPlanController(req, res) {
  try {
    const vendorId = getAuthUserId(req.user);
    if (!vendorId) {
      return BAD(res, null, "Vendor id missing in auth token.");
    }
    const { planId } = req.params;
    const removed = await deleteWeddingPlanForVendor(planId, vendorId);
    if (!removed) {
      return ERROR(res, null, "Plan not found or you do not have access.");
    }
    return OK(res, removed, "Wedding plan deleted successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}

export async function getPublicWeddingPlansController(req, res) {
  try {
    const { category, location: cityId } = req.query;
    const filter = {};
    if (category) {
      filter.category = new Types.ObjectId(category);
    }
    if (cityId) {
      filter.location = new Types.ObjectId(cityId);
    }
    const plans = await getPublicPlans(filter);
    const visible = plans.filter(
      (p) => p.vendorId && p.vendorId.activeStatus === USER_STATUS.ACTIVE
    );
    return OK(res, visible, "Wedding plans fetched successfully.");
  } catch (error) {
    return UNKNOWN(res, error, "Something went wrong, please try again.");
  }
}
