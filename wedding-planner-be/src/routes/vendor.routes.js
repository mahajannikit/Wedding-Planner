import { Router } from "express";
import {
  vendorSignUpController,
  vendorLoginController,
  requestResetPasswordController,
  tokenVerificationController,
  resetPasswordController,
  updateVendorController,
  createVendorPortfolioController,
  updateVendorPortfolioController,
  deleteVendorPortfolioController,
  getVendorPortfolioController,
  getVendorDashboardDataController,
  getVendorByIdController,
  getVendorIdController,
  getVendorDashboardGraphData,
} from "../controllers/vendor.controller";
import {
  addVendorWeddingPlanController,
  getVendorWeddingPlansController,
  updateVendorWeddingPlanController,
  deleteVendorWeddingPlanController,
} from "../controllers/weddingPlan.controller";

import auth from "../middleware/auth";
import { requireVendor } from "../middleware/requireRole";
import { uploadFileToS3 } from "../utils/s3.utils";

const router = Router();

router.post(
  "/signup",
  uploadFileToS3().fields([
    {
      name: "profileImage",
      maxCount: 1,
    },
  ]),
  vendorSignUpController
);

router.post("/signin", vendorLoginController);
router.post("/login", vendorLoginController);

router.post("/forgot-password", requestResetPasswordController);

router.get("/reset-password/:token", tokenVerificationController);

router.post("/reset-password", resetPasswordController);

router.put(
  "/update-vendor",
  auth,
  uploadFileToS3().fields([
    {
      name: "profileImage",
      maxCount: 1,
    },
  ]),
  updateVendorController
);

router.post(
  "/create-vendor-portfolio",
  auth,
  uploadFileToS3().any(),
  createVendorPortfolioController
);

router.put(
  "/update-vendor-portfolio",
  auth,
  uploadFileToS3().any(),
  updateVendorPortfolioController
);

router.delete(
  "/delete-vendor-portfolio",
  auth,
  deleteVendorPortfolioController
);

router.get("/get-vendor-portfolio", getVendorPortfolioController);

router.get("/get-vendor-dashboard", auth, getVendorDashboardDataController);

router.get("/get-vendor", auth, getVendorByIdController);
router.get("/get-vendor-dashboard-graph", auth, getVendorDashboardGraphData);
router.get("/get-vendor-id", getVendorIdController);

router.post("/add-plan", auth, requireVendor, addVendorWeddingPlanController);
router.get("/plans", auth, requireVendor, getVendorWeddingPlansController);
router.put(
  "/plans/:planId",
  auth,
  requireVendor,
  updateVendorWeddingPlanController
);
router.delete(
  "/plans/:planId",
  auth,
  requireVendor,
  deleteVendorWeddingPlanController
);

export default router;
