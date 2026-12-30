import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import User from "./user.model.js";

const router = Router();

// সব ইউজার দেখা (Admin Only)
router.get("/", protect, authorize("admin"), async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: users });
  } catch (err) {
    next(err);
  }
});

// ইউজারের রোল আপডেট করা (Admin Only)
router.patch("/:id/role", protect, authorize("admin"), async (req, res, next) => {
  try {
    const { role } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select("-password");
    res.status(200).json({ success: true, message: "Role updated!", data: updatedUser });
  } catch (err) {
    next(err);
  }
});

export default router;
