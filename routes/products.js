import express from "express";
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/products.js";
import validate from "../middleware/validate.js";
import isAdmin from "../middleware/isAdmin.js";
import {
  createProductSchema,
  updateProductSchema,
  productIdSchema,
} from "../validations/products.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", validate(productIdSchema), getProduct);
router.post("/", isAdmin, validate(createProductSchema), createProduct);
router.patch("/:id", isAdmin, validate(updateProductSchema), updateProduct);
router.delete("/:id", isAdmin, validate(productIdSchema), deleteProduct);

export default router;
