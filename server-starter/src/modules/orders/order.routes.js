import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import {
  placeOrder,
  getOrders,
  getMyOrders,
  changeOrderStatus,
  dashboardStats,
} from "./order.controller.js";

const router = Router();

router.post("/", protect, placeOrder);
router.get("/my-orders", protect, getMyOrders);
router.patch("/:id/cancel", protect, (req, res, next) => {
  req.body.status = "Cancelled";
  changeOrderStatus(req, res, next);
});

router.get("/stats", protect, authorize("admin", "salesman", "editor"), dashboardStats);
router.get("/", protect, authorize("admin", "salesman"), getOrders);
router.patch("/:id/status", protect, authorize("admin", "salesman"), changeOrderStatus);

export default router;
