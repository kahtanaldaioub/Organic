import express from "express";
import { createProduct, getProducts } from "../Controllers/productController.js";
import { authMiddleware } from "../middleware/auth.js";
import { deleteProduct } from "../Controllers/productController.js";
import { Product, User } from "../Models/index.js";
import { normalize } from "../utils/response.js";

const router = express.Router();

router.post("/", authMiddleware, createProduct);   // Seller adds product
router.get("/", getProducts); 
router.delete("/:id", authMiddleware, deleteProduct);  
// Get single product by ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{ model: User, as: "seller", attributes: ["id", "name", "email"] }],
    });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    // If you have a seller field, populate it
    res.json(normalize(product));
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).json({ message: "Server error" });
  }
});
export default router;
