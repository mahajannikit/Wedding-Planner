import { Router } from "express";
import {
  getAllVendorCategoriesController,
  createVendorCategoryController,
  updateVendorCategoryController,
  deleteVendorCategoryController,
  getAllCommonCategoriesController,
  createCommonCategoryController,
  deleteCommonCategoryController,
  updateCommonCategoryController,
  getCategoryDetailsController,
} from "../controllers/category.controller";
import auth from "../middleware/auth";
import { uploadFileToS3 } from "../utils/s3.utils";

const router = Router();

// Vendor categories routes
router.get("/get-vendor-categories", getAllVendorCategoriesController);

router.post(
  "/create-vendor-category",
  auth,
  uploadFileToS3().any(),
  createVendorCategoryController
);

router.put(
  "/update-vendor-category",
  auth,
  uploadFileToS3().any(),
  updateVendorCategoryController
);

router.delete("/delete-vendor-category", auth, deleteVendorCategoryController);

// Common categories routes

router.get("/get-common-categories", getAllCommonCategoriesController);

router.post("/get-common-category-details", getCategoryDetailsController);

router.post(
  "/create-common-category",
  auth,
  uploadFileToS3().any(),
  createCommonCategoryController
);

router.patch(
  "/update-common-category",
  auth,
  uploadFileToS3().any(),
  updateCommonCategoryController
);

router.delete("/delete-common-category", auth, deleteCommonCategoryController);

export default router;
