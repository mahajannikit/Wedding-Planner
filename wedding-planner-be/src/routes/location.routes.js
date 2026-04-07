import { Router } from "express";
import {
  getAllCitiesController,
  createNewCityController,
  deleteCityController,
} from "../controllers/city.controller";
import {
  getAllStatesController,
  createNewStateController,
  deleteStateController,
} from "../controllers/state.controller";

import auth from "../middleware/auth";
import { uploadFileToS3 } from "../utils/s3.utils";

const router = Router();

// @ States
router.get("/get-all-states", getAllStatesController);

router
  .route("/create-state")
  .all(auth)
  .post(createNewStateController)
  .patch(createNewStateController);

router.delete("/delete-state", auth, deleteStateController);

// @ Cities
router.get("/get-all-cities", getAllCitiesController);

router
  .route("/create-city")
  .all(auth)
  .all(
    uploadFileToS3().fields([
      {
        name: "thumbnail",
        maxCount: 1,
      },
    ])
  )
  .post(createNewCityController)
  .put(createNewCityController);

router.delete("/delete-city", auth, deleteCityController);

export default router;
