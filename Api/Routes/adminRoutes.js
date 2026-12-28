// routes/adminRoutes.js
import express from "express";
import { verifySeller, getAllSellers, getSellerStats, getTopBuyers } from "../Controllers/adminContoller.js";
import { authMiddleware, adminOnly } from "../middleware/auth.js";
import { Ad, User, Product } from "../Models/index.js";
import { normalize } from "../utils/response.js";

const router = express.Router();

router.patch("/verify-seller/:id", authMiddleware,adminOnly, verifySeller);
router.get("/sellers", authMiddleware,adminOnly, getAllSellers);


router.get("/seller-stats", authMiddleware, adminOnly, getSellerStats);
router.get("/top-buyers", authMiddleware, adminOnly, getTopBuyers);

router.get("/admin/pending", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });
  const pendingAds = await Ad.findAll({
    where: { status: "pending" },
    include: [
      { model: User, as: "seller", attributes: ["id", "name", "email"] },
      { model: Product, as: "product", attributes: ["id", "name", "price", "images"] },
    ],
  });
  res.json(normalize(pendingAds));
});

router.patch("/admin/:id/approve", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });
  const ad = await Ad.findByPk(req.params.id);
  if (!ad) return res.status(404).json({ message: "Ad not found" });
  ad.status = "active";
  ad.startDate = new Date();
  await ad.save();
  res.json({ message: "Ad approved", ad: normalize(ad) });
});

router.patch("/admin/:id/reject", authMiddleware, async (req, res) => {
  if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });
  const ad = await Ad.findByPk(req.params.id);
  if (!ad) return res.status(404).json({ message: "Ad not found" });
  ad.status = "rejected";
  await ad.save();
  res.json({ message: "Ad rejected", ad: normalize(ad) });
});
export default router;
