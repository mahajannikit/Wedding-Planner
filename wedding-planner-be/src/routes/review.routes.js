import { Router } from "express";
import {
  getAllReviewsController,
  createReviewController,
  deleteReviewController,
} from "../controllers/review.controller";
import auth from "../middleware/auth";

const router = Router();

router.get("/get-all-reviews", getAllReviewsController);
router.post("/create-review", auth, createReviewController);
router.delete("/delete-review", auth, deleteReviewController);

export default router;
