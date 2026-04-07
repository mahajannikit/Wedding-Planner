import { Router } from "express";
import {
  createNewFilterController,
  deleteFilterController,
  getAllFiltersController,
} from "../controllers/filter.controller";
import auth from "../middleware/auth";

const router = Router();

router.route("/create-filter").all(auth).post(createNewFilterController).put(createNewFilterController);
router.delete("/delete-filter", auth, deleteFilterController);
router.get("/get-all-filters", getAllFiltersController);

export default router;
