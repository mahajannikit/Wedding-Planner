const { Router } = require("express");
const {
  getAssetsByTags,
  getAssetByUrl,
} = require("../controllers/assets.controller");

const router = Router();

router.post("/get-assets-by-tag", getAssetsByTags);
router.get("/get-asset-by-url", getAssetByUrl);

module.exports = router;
