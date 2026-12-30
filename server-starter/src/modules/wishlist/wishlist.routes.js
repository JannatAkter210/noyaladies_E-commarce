import { Router } from "express";
import { protect } from "../../middlewares/auth.middleware.js";
import { getMyWishlist, toggleWishlist } from "./wishlist.controller.js";

const router = Router();

// শুধুমাত্র লগইন করা ইউজার উইশলিস্ট ব্যবহার করতে পারবে
router.get("/", protect, getMyWishlist);
router.post("/toggle", protect, toggleWishlist);

export default router;
