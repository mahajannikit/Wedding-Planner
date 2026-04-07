import { Router } from "express";
import auth from "../middleware/auth";
import {createOrderInviteController,postPaymentaymentWebhookController} from "../controllers/inviteOrder.controller";

const router = Router();

router.post("/create-order", auth, createOrderInviteController);

router.post("/razorpay-webhook", postPaymentaymentWebhookController);

export default  router;