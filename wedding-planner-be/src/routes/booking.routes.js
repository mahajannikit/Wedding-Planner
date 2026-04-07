import { Router } from "express";
import auth from "../middleware/auth";
import { requireCustomer } from "../middleware/requireRole";
import { createBookingController } from "../controllers/booking.controller";

const router = Router();

router.post("/", auth, requireCustomer, createBookingController);

export default router;
