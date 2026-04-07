import { Router } from "express";
import auth from "../middleware/auth";
import {
  deleteImageController,
  multerErrorHandler,
  uploadImageController,
} from "../controllers/upload.controller";
import { uploadFileToS3 } from "../utils/s3.utils";

const router = Router();

router.post(
  "/upload-image",
  auth,
  uploadFileToS3().array("image", 5),
  multerErrorHandler,
  uploadImageController
);

router.delete("/delete-image", auth, deleteImageController);

export default router;
