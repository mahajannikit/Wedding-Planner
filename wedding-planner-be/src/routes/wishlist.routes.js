import { Router } from "express";

import auth from "../middleware/auth";
import {
  addWishlistItemController,
  getAllWishlistController,
  removeWishlistItemController,
  wishlistItem,
} from "../controllers/wishlist.controller";

const router = Router();

router.post("/wishlist-item", auth, wishlistItem);
router.post("/add-item", auth, addWishlistItemController);
router.delete("/remove-item", auth, removeWishlistItemController);
router.get("/get-wishlist", auth, getAllWishlistController);

export default router;
