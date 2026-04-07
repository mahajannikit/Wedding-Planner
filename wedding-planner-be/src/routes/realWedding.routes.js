import { Router } from "express";
import {
  getAllRealWeddingsController,
  getSingleWeddingController,
  deleteRealWeddingController,
  createRealWeddingController,
  updateWeddingDataController,
} from "../controllers/realWedding.controller";
import auth from "../middleware/auth";
import { uploadFileToS3 } from "../utils/s3.utils";

const router = Router();

router.post("/get-all-wedding-tales", getAllRealWeddingsController);

router.get("/get-wedding-tale", getSingleWeddingController);

router.delete("/delete-wedding-tale", auth, deleteRealWeddingController);

router.post(
  "/create-wedding-tale",
  auth,
  uploadFileToS3().fields([
    { name: "banner", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  createRealWeddingController
);

router.patch(
  "/update-wedding-tale",
  auth,
  uploadFileToS3().fields([
    { name: "banner", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 },
  ]),
  updateWeddingDataController
);

export default router;
