import { Router } from "express";

import {
  createViewContoller,
  getViewController,
  increaseViewCount,
} from "../controllers/view.controller";

const router = Router();

router.get("/get-views", getViewController);
router.post("/create-view", createViewContoller);
router.get("/increment-view-count", increaseViewCount);

export default router;
