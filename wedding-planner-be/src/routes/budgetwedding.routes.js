import express from "express";
import { getVendorsByCategory } from "../controllers/budget.wedding.controller"; // Adjust the import based on the actual location of the controller

const router = express.Router();

// Route to get categories with budget
router.post("/get-category-with-budget", getVendorsByCategory);

export default router;
