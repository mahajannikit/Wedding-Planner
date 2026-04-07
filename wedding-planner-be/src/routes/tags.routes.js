import { Router } from "express";
import {
  getAllTagsController,
  deleteTagController,
  createNewTagController,
  getAllTagsUngroupedController,
  getTagDetailsController,
} from "../controllers/tags.controller";
import auth from "../middleware/auth";

const router = Router();

router.get("/get-all-tags", getAllTagsController);

router.post("/get-tag-details", getTagDetailsController);

router.get("/get-all-tags-ungrouped", getAllTagsUngroupedController);

router.delete("/delete-tag", auth, deleteTagController);

router
  .route("/create-tag")
  .all(auth)
  .post(createNewTagController)
  .patch(createNewTagController);

export default router;
