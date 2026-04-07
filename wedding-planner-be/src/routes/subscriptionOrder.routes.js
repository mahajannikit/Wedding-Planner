// routes/orderRoutes.js
import express from "express";
import {
  createSubscriptionOrder,
  postPaymentWebhookController,
} from "../controllers/subscriptionOrder.controller";
import auth from "../middleware/auth";

const router = express.Router();

router.post("/order", auth, createSubscriptionOrder);
router.post("/razorpay-webhook", postPaymentWebhookController);

export default router;
