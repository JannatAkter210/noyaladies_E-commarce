import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import { Size } from "./size.model.js";

const router = Router();

// সব সাইজ দেখা (প্রথমবার ফাঁকা থাকলে ডিফল্ট সাইজ তৈরি করে নেবে)
router.get("/", async (req, res, next) => {
  try {
    let sizes = await Size.find().sort({ createdAt: 1 });
    if (sizes.length === 0) {
      const defaults = ["S", "M", "L", "XL", "XXL", "28", "30", "32", "34", "36"];
      sizes = await Size.insertMany(defaults.map((name) => ({ name, status: "Active" })));
    }
    res.status(200).json({ success: true, data: sizes });
  } catch (err) {
    next(err);
  }
});

// নতুন সাইজ যোগ করা (Admin & Editor)
router.post("/", protect, authorize("admin", "editor"), async (req, res, next) => {
  try {
    const size = await Size.create({ name: req.body.name, status: req.body.status || "Active" });
    res.status(201).json({ success: true, data: size });
  } catch (err) {
    next(err);
  }
});

// সাইজ আপডেট বা Active/Inactive করা
router.patch("/:id", protect, authorize("admin", "editor"), async (req, res, next) => {
  try {
    const size = await Size.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, data: size });
  } catch (err) {
    next(err);
  }
});

// সাইজ ডিলিট করা
router.delete("/:id", protect, authorize("admin", "editor"), async (req, res, next) => {
  try {
    await Size.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Size deleted" });
  } catch (err) {
    next(err);
  }
});

export default router;
