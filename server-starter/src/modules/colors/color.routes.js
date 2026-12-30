import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import { Color } from "./color.model.js";

const router = Router();

// সব কালার দেখা (ফাঁকা থাকলে ডিফল্ট কালার তৈরি করবে)
router.get("/", async (req, res, next) => {
  try {
    let colors = await Color.find().sort({ createdAt: 1 });
    if (colors.length === 0) {
      const defaults = [
        { name: "Black", hexCode: "#111827" },
        { name: "White", hexCode: "#ffffff" },
        { name: "Maroon", hexCode: "#881337" },
        { name: "Pink", hexCode: "#ec4899" },
        { name: "Navy Blue", hexCode: "#1e3a8a" },
        { name: "Ruby Red", hexCode: "#dc2626" },
        { name: "Nude Rose", hexCode: "#d98a8c" },
      ];
      colors = await Color.insertMany(defaults);
    }
    res.status(200).json({ success: true, data: colors });
  } catch (err) {
    next(err);
  }
});

// নতুন কালার যোগ করা (Admin & Editor)
router.post("/", protect, authorize("admin", "editor"), async (req, res, next) => {
  try {
    const color = await Color.create({
      name: req.body.name,
      hexCode: req.body.hexCode || "#000000",
      status: "Active",
    });
    res.status(201).json({ success: true, data: color });
  } catch (err) {
    next(err);
  }
});

// কালার আপডেট বা Active/Inactive করা
router.patch("/:id", protect, authorize("admin", "editor"), async (req, res, next) => {
  try {
    const color = await Color.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json({ success: true, data: color });
  } catch (err) {
    next(err);
  }
});

// কালার ডিলিট করা
router.delete("/:id", protect, authorize("admin", "editor"), async (req, res, next) => {
  try {
    await Color.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Color deleted" });
  } catch (err) {
    next(err);
  }
});

export default router;
