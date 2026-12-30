import { Router } from "express";
import { protect, authorize } from "../../middlewares/auth.middleware.js";
import {
  addProduct,
  getProducts,
  getSingleProduct,
  editProduct,
  removeProduct,
} from "./product.controller.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getSingleProduct);

router.post("/", protect, authorize("admin", "editor"), addProduct);
router.patch("/:id", protect, authorize("admin", "editor"), editProduct);
router.delete("/:id", protect, authorize("admin", "editor"), removeProduct);

export default router;
