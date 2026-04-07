import { Router } from "express";
import {
  getAllQuestionsController,
  deleteQuestionController,
  createNewQuestionController,
} from "../controllers/question.controller";

import auth from "../middleware/auth";

const router = Router();

router.post("/get-all-questions", getAllQuestionsController);

router.delete("/delete-question", auth, deleteQuestionController);

router
  .route("/create-question")
  .all(auth)
  .post(createNewQuestionController)
  .put(createNewQuestionController);

export default router;
