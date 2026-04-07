import { Router } from "express";
import {
  getWeddingInvites,
  createWeddingInvite,
  deleteWeddingInvite,
  updateWeddingInvite,
} from "../controllers/invite.controller";
import auth from "../middleware/auth";
import { uploadFileToS3 } from "../utils/s3.utils";

const router = Router();

router.post("/get-invites", getWeddingInvites);

router.post(
  "/create-invite",
  auth,
  uploadFileToS3().fields([
    {
      name: "images",
      maxCount: 5,
    },
    {
      name: "videoFile",
      maxCount: 1,
    },
  ]),
  createWeddingInvite
);

router.put(
  "/update-invite",
  auth,
  uploadFileToS3().fields([
    {
      name: "images",
      maxCount: 5,
    },
    {
      name: "videoFile",
      maxCount: 1,
    },
  ]),
  updateWeddingInvite
);

router.delete("/delete-invite", auth, deleteWeddingInvite);

export default router;
