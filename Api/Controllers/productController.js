import { Op } from "sequelize";
import { Product, User } from "../Models/index.js";
import { normalize } from "../utils/response.js";

const parsePositiveInteger = (value, fallback) => {
  if (value === undefined) return fallback;
  if (typeof value !== "string" || !/^[1-9]\d*$/.test(value)) return null;

  const parsed = Number(value);
  return Number.isSafeInteger(parsed) ? parsed : null;
};

export const createProduct = async (req, res) => {
  try {
    const user = await User.findByPk(req.user._id);

    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.role !== "seller")
      return res.status(403).json({ message: "Only sellers can create products" });
    if (user.status !== "verified")
      return res.status(403).json({ message: "Your seller account is pending approval." });

    const product = await Product.create({
      ...req.body,
      sellerId: req.user._id,
    });

    res.status(201).json(normalize(product));
  } catch (err) {
    console.error("Error creating product:", err);
    res.status(500).json({ message: "Server error" });
  }
};


export const getProducts = async (req, res) => {
  try {
    const {
      category,
      minPrice,
      maxPrice,
      search,
      sellerId,
    } = req.query;
    const page = parsePositiveInteger(req.query.page, 1);
    const requestedLimit = parsePositiveInteger(req.query.limit, 12);

    if (page === null || requestedLimit === null) {
      return res.status(400).json({
        message: "Page and limit must be positive integers",
      });
    }

    const min = minPrice === undefined || minPrice === "" ? null : Number(minPrice);
    const max = maxPrice === undefined || maxPrice === "" ? null : Number(maxPrice);
    if (
      (min !== null && (!Number.isFinite(min) || min < 0)) ||
      (max !== null && (!Number.isFinite(max) || max < 0)) ||
      (min !== null && max !== null && min > max)
    ) {
      return res.status(400).json({ message: "Price range is invalid" });
    }

    if (
      (search !== undefined && typeof search !== "string") ||
      (category !== undefined && typeof category !== "string") ||
      (sellerId !== undefined && typeof sellerId !== "string") ||
      (minPrice !== undefined && typeof minPrice !== "string") ||
      (maxPrice !== undefined && typeof maxPrice !== "string")
    ) {
      return res.status(400).json({ message: "Product filters are invalid" });
    }

    const limit = Math.min(requestedLimit, 100);
    const offset = (page - 1) * limit;
    if (!Number.isSafeInteger(offset)) {
      return res.status(400).json({ message: "Page is out of range" });
    }

    const where = {};
    if (category) where.category = category;
    if (min !== null || max !== null) {
      where.price = {};
      if (min !== null) where.price[Op.gte] = min;
      if (max !== null) where.price[Op.lte] = max;
    }
    if (search?.trim()) where.name = { [Op.like]: `%${search.trim()}%` };
    if (sellerId) where.sellerId = sellerId;

    const { count, rows } = await Product.findAndCountAll({
      where,
      include: [{ model: User, as: "seller", attributes: ["id", "name", "email"] }],
      order: [["id", "DESC"]],
      limit,
      offset,
      distinct: true,
    });

    res.json({
      products: normalize(rows),
      pagination: {
        page,
        limit,
        total: count,
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).json({ message: "Server error" });
  }
};
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    const userRole = req.user.role;

    // البحث عن المنتج
    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // التحقق من الصلاحية: المزارع صاحب المنتج أو المدير
    if (userRole !== "admin" && product.sellerId !== userId) {
      return res.status(403).json({ 
        message: "You are not authorized to delete this product" 
      });
    }

    await product.destroy();
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    console.error("Error deleting product:", err);
    res.status(500).json({ message: err.message });
  }
};


