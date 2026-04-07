import { Router } from "express";
import {
  createNewStateController,
  deleteStateController,
  getAllStatesController,
} from "../controllers/state.controller";

import auth from "../middleware/auth";

const router = Router();

router.get("/get-states", getAllStatesController);

router.post("/create-state", auth, createNewStateController);

router.patch("/update-state", auth, createNewStateController);

router.delete("/delete-state", auth, deleteStateController);

export default router;