import { Router } from "express";
import { getAllSiteGlobal } from "../controllers/siteGlobal.controller";

const router = Router();

router.post("/get-all-siteglobal",getAllSiteGlobal);

export default router;
