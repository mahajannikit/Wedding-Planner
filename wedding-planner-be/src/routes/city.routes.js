import { Router } from "express";
import {
  createNewCityController,
  deleteCityController,
  getAllCitiesController,
} from "../controllers/city.controller";

import auth from "../middleware/auth";
import { uploadFileToS3 } from "../utils/s3.utils";

const router = Router();

router.get("/get-cities", getAllCitiesController);

router.post(
  "/create-city",
  auth,
  uploadFileToS3().any(),
  createNewCityController
);

router.put(
  "/update-city",
  auth,
  uploadFileToS3().any(),
  createNewCityController
);

router.delete("/delete-city", auth, deleteCityController);

export default router;