import { Router } from "express";
import {
  getAllBlogsController,
  getSingleBlogController,
  deleteBlogController,
  createNewBlogController,
  updateBlogController,
} from "../controllers/blog.controller";
import auth from "../middleware/auth";
import { uploadFileToS3 } from "../utils/s3.utils";

const router = Router();

router.get("/get-all-blogs", getAllBlogsController);

router.get("/get-blog", getSingleBlogController);

router.delete("/delete-blog", auth, deleteBlogController);

router.post(
  "/create-blog",
  auth,
  uploadFileToS3().fields([{ name: "banner", maxCount: 1 }]),
  createNewBlogController
);

router.patch(
  "/update-blog",
  auth,
  uploadFileToS3().fields([{ name: "banner", maxCount: 1 }]),
  updateBlogController
);

export default router;
