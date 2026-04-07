import { Router } from "express";
import { 
  getPublicWeddingPlansController,
  addVendorWeddingPlanController
} from "../controllers/weddingPlan.controller";

const router = Router();

router.get("/", getPublicWeddingPlansController);

// NEW API
router.post("/add", addVendorWeddingPlanController);

export default router;