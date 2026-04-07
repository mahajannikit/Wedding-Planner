import { Router } from "express";
import {
  adminLogin,
  requestAdminResetPassword,
  adminTokenVerification,
  resetAdminPassword,
  getDashboardDataCount,
  // getDashboardGraphData,
  changeVendorActiveStatus,
  changeUserActiveStatus,
  getAllUsersController,
  getAllVendorsController,
  deleteUserController,
  deleteVendorController,
  adminSignup,
  getVendorCountByCategory,
} from "../controllers/admin.controller";
import {
  getAllRealWeddingsController,
  getSingleWeddingController,
  createRealWeddingController,
  updateWeddingDataController,
  deleteRealWeddingController,
} from "../controllers/realWedding.controller";
import {
  getAllCitiesController,
  createNewCityController,
  deleteCityController,
} from "../controllers/city.controller";
import {
  getAllStatesController,
  createNewStateController,
  deleteStateController,
} from "../controllers/state.controller";
import {
  getAllVendorCategoriesController,
  getAllCommonCategoriesController,
  createVendorCategoryController,
  updateVendorCategoryController,
  deleteVendorCategoryController,
  createCommonCategoryController,
  updateCommonCategoryController,
  deleteCommonCategoryController,
} from "../controllers/category.controller";
import { getAssetsByTags } from "../controllers/assets.controller";
import auth from "../middleware/auth";
import { requireAdmin } from "../middleware/requireRole";
import { uploadFileToS3 } from "../utils/s3.utils";

const router = Router();

// @ Admin auth >>
router.post("/login", adminLogin);
router.post("/signup", adminSignup);
router.post("/forgot-password", requestAdminResetPassword);
router.get("/reset-password/:id/:token", adminTokenVerification);
router.post("/reset-password", resetAdminPassword);

// @ Admin Management >>

router.get("/get-all-users", auth, getAllUsersController);
router.post("/get-all-vendors", getAllVendorsController);

// router.update('/update-vendor',auth,updateVendorCn)

router.delete("/delete-user", auth, deleteUserController);
router.get("/delete-vendor", auth, deleteVendorController);

router.get("/dashboard", auth, getDashboardDataCount);
router.get("/dashboard-graph", auth, getVendorCountByCategory);

router.patch("/change-active-status", auth, changeVendorActiveStatus);
router.post("/block-unblock-user", auth, changeUserActiveStatus);

// @ Admin platform data (wedding projects, locations, gallery, categories) — requires admin JWT
router.post(
  "/platform/wedding-tales/list",
  auth,
  requireAdmin,
  getAllRealWeddingsController
);
router.get(
  "/platform/wedding-tale",
  auth,
  requireAdmin,
  getSingleWeddingController
);
router.post(
  "/platform/wedding-tales",
  auth,
  requireAdmin,
  uploadFileToS3().fields([
    { name: "banner", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  createRealWeddingController
);
router.patch(
  "/platform/wedding-tales",
  auth,
  requireAdmin,
  uploadFileToS3().fields([
    { name: "banner", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  updateWeddingDataController
);
router.delete(
  "/platform/wedding-tales",
  auth,
  requireAdmin,
  deleteRealWeddingController
);

router.get(
  "/platform/locations/states",
  auth,
  requireAdmin,
  getAllStatesController
);
router
  .route("/platform/locations/states/manage")
  .all(auth)
  .all(requireAdmin)
  .post(createNewStateController)
  .patch(createNewStateController);
router.delete(
  "/platform/locations/states",
  auth,
  requireAdmin,
  deleteStateController
);

router.get(
  "/platform/locations/cities",
  auth,
  requireAdmin,
  getAllCitiesController
);
router
  .route("/platform/locations/cities/manage")
  .all(auth)
  .all(requireAdmin)
  .all(
    uploadFileToS3().fields([
      {
        name: "thumbnail",
        maxCount: 1,
      },
    ])
  )
  .post(createNewCityController)
  .put(createNewCityController);
router.delete(
  "/platform/locations/cities",
  auth,
  requireAdmin,
  deleteCityController
);

router.get(
  "/platform/categories/vendor",
  auth,
  requireAdmin,
  getAllVendorCategoriesController
);
router.get(
  "/platform/categories/common",
  auth,
  requireAdmin,
  getAllCommonCategoriesController
);
router.post(
  "/platform/categories/vendor",
  auth,
  requireAdmin,
  uploadFileToS3().any(),
  createVendorCategoryController
);
router.put(
  "/platform/categories/vendor",
  auth,
  requireAdmin,
  uploadFileToS3().any(),
  updateVendorCategoryController
);
router.delete(
  "/platform/categories/vendor",
  auth,
  requireAdmin,
  deleteVendorCategoryController
);
router.post(
  "/platform/categories/common",
  auth,
  requireAdmin,
  uploadFileToS3().any(),
  createCommonCategoryController
);
router.patch(
  "/platform/categories/common",
  auth,
  requireAdmin,
  uploadFileToS3().any(),
  updateCommonCategoryController
);
router.delete(
  "/platform/categories/common",
  auth,
  requireAdmin,
  deleteCommonCategoryController
);

router.post(
  "/platform/gallery/search",
  auth,
  requireAdmin,
  getAssetsByTags
);

export default router;
