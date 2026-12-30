import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import { Setting } from "./setting.model.js";

const router = Router();

// Public: হোমপেজের বর্তমান ডিজাইন ও ব্যানার ডাটা আনা
router.get("/", async (req, res, next) => {
  try {
    let setting = await Setting.findOne();
    if (!setting) {
      setting = await Setting.create({});
    }
    res.status(200).json({ success: true, data: setting });
  } catch (err) {
    next(err);
  }
});

// Admin & Editor: হোমপেজের ব্যানার ও লেখা আপডেট করা
router.put("/", protect, authorize("admin", "editor"), async (req, res, next) => {
  try {
    let setting = await Setting.findOne();
    if (!setting) {
      setting = await Setting.create(req.body);
    } else {
      Object.assign(setting, req.body);
      await setting.save();
    }
    res.status(200).json({ success: true, message: "Home page updated!", data: setting });
  } catch (err) {
    next(err);
  }
});

export default router;
