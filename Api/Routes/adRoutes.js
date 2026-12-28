import express from "express";
import { Op } from "sequelize";
import { authMiddleware } from "../middleware/auth.js";
import { Ad, Product, User } from "../Models/index.js";
import { normalize } from "../utils/response.js";

const router = express.Router();

router.get("/active", async (req, res) => {
  try {
    const now = new Date();
    const ads = await Ad.findAll({
      where: { status: "active", startDate: { [Op.lte]: now }, endDate: { [Op.gte]: now } },
      include: [{ model: Product, as: "product", attributes: ["id", "name", "price", "images"] }],
      limit: 10,
    });
    res.json(normalize(ads));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/my-ads", authMiddleware, async (req, res) => {
  try {
    const ads = await Ad.findAll({
      where: { sellerId: req.user._id },
      include: [{ model: Product, as: "product", attributes: ["id", "name", "price"] }],
    });
    res.json(normalize(ads));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/create", authMiddleware, async (req, res) => {
  try {
    const { productId, title, description, image, endDate, link } = req.body;
    const product = await Product.findOne({ where: { id: productId, sellerId: req.user._id } });
    if (!product) return res.status(403).json({ message: "You can only advertise your own products" });
    const ad = await Ad.create({
      sellerId: req.user._id,
      productId,
      title,
      description,
      image,
      link,
      endDate: new Date(endDate),
      status: "draft",
    });
    res.status(201).json(normalize(ad));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put("/:id/pay", authMiddleware, async (req, res) => {
  try {
    const ad = await Ad.findOne({ where: { id: req.params.id, sellerId: req.user._id } });
    if (!ad) return res.status(404).json({ message: "Ad not found" });
    if (ad.status !== "draft") return res.status(400).json({ message: "Ad already processed" });
    ad.status = "pending";
    ad.pricePaid = 1000;
    ad.paymentMethod = "simulated";
    await ad.save();
    res.json({ message: "Payment recorded, ad pending admin approval", ad: normalize(ad) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const ad = await Ad.findOne({ where: { id: req.params.id, sellerId: req.user._id } });
    if (!ad) return res.status(404).json({ message: "Ad not found" });
    await ad.destroy();
    res.json({ message: "Ad deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/admin/pending", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden. Admin only." });
  const ads = await Ad.findAll({
    where: { status: "pending" },
    include: [
      { model: User, as: "seller", attributes: ["id", "name", "email"] },
      { model: Product, as: "product", attributes: ["id", "name", "price", "images"] },
    ],
  });
  res.json(normalize(ads));
});

router.patch("/admin/:id/approve", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden. Admin only." });
  const ad = await Ad.findByPk(req.params.id);
  if (!ad) return res.status(404).json({ message: "Ad not found" });
  ad.status = "active";
  ad.startDate = new Date();
  await ad.save();
  res.json({ message: "Ad approved successfully", ad: normalize(ad) });
});

router.patch("/admin/:id/reject", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden. Admin only." });
  const ad = await Ad.findByPk(req.params.id);
  if (!ad) return res.status(404).json({ message: "Ad not found" });
  ad.status = "rejected";
  await ad.save();
  res.json({ message: "Ad rejected", ad: normalize(ad) });
});

export default router;
