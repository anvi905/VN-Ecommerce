import { Router } from "express";
import {
  getProducts,
  createProduct,
  searchProducts,
} from "../controllers/productController.js";
import upload from "../config/multer.js";

const router = Router();

router.get("/", getProducts);
router.post("/", upload.single("image"), createProduct);
router.get("/search", searchProducts);

export default router;