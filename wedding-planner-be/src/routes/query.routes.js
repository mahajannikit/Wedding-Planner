import { Router } from "express";
import multer from "multer";

import auth from "../middleware/auth";
import {
  contactUsController,
  deleteQueryController,
  getAllQueriesController,
  raiseQueryController,
  resolveQueryController,
  sendBudgetEnquiryMailtoAdmin,
  careerFormController,
} from "../controllers/query.controller";

const router = Router();
const upload = multer({ dest: "uploads/" }); // Specify the upload destination

router.get("/get-all-queries", auth, getAllQueriesController);
router.post("/raise-query", raiseQueryController);
router.post(
  "/raise-budget-info-query-admin",
  auth,
  sendBudgetEnquiryMailtoAdmin
);
router.post("/raise-support-query", contactUsController);
router.patch("/resolve-query", auth, resolveQueryController);
router.delete("/delete-query", auth, deleteQueryController);

router.post("/careers-query", upload.single("resume"), careerFormController); // Use multer to handle the file upload

export default router;
