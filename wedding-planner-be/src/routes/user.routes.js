import { Router } from "express";
import {
  userLoginController,
  userSignUpController,
  verifyEmailController,
  requestResetPasswordController,
  tokenVerificationController,
  resetPasswordController,
  getUserByIdController,
  updateUserController,
  resendVerificationMail,
  changePasswordController,
} from "../controllers/user.controller";
import auth from "../middleware/auth";
import { uploadFileToS3 } from "../utils/s3.utils";

const router = Router();

// @ User auth >>
router.post("/login", userLoginController);

router.post(
  "/signup",
  uploadFileToS3().fields([
    {
      name: "profileImage",
      maxCount: 1,
    },
  ]),
  userSignUpController
);

router.get("/verify-email", verifyEmailController);
router.post("/forgot-password", requestResetPasswordController);
router.get("/reset-password/:token", tokenVerificationController);
router.post("/reset-password", resetPasswordController);
router.get("/resend-verification", auth, resendVerificationMail);

// @ User Management >>
router.get("/get-user", auth, getUserByIdController);

router.put(
  "/update-user",
  auth,
  uploadFileToS3().fields([
    {
      name: "profileImage",
      maxCount: 1,
    },
  ]),
  updateUserController
);

router.patch("/change-password", auth, changePasswordController);

export default router;
