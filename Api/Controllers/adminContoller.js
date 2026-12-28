// controllers/adminController.js
import { Op } from "sequelize";
import { User, Order, Product } from "../Models/index.js";
import { normalize, publicUser } from "../utils/response.js";
export const verifySeller = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.status = "verified";
    await user.save();

    res.json({ message: "Seller verified successfully", user: publicUser(user) });
  } catch (err) {
    console.error("Error verifying seller:", err);
    res.status(500).json({ message: "Server error" });
  }
};
// Get all sellers
export const getAllSellers = async (req, res) => {
  try {
    const sellers = await User.findAll({
      where: { role: "seller" },
      attributes: ["id", "name", "email", "status", "createdAt"],
    });
    res.json(normalize(sellers));
  } catch (err) {
    console.error("Error fetching sellers:", err);
    res.status(500).json({ message: "Server error" });
  }
};



export const getSellerStats = async (req, res) => {
  try {
    const { month, year } = req.query;
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const orders = await Order.findAll({
      where: { status: "completed", createdAt: { [Op.between]: [startDate, endDate] } },
      include: [
        { model: Product, as: "product", attributes: ["id", "name", "price"] },
        { model: User, as: "seller", attributes: ["id", "name", "email"] },
      ],
    });

    // Group by seller
    const sellerMap = new Map();
    for (const order of orders) {
      const plain = normalize(order);
      const sellerId = plain.seller?.id;
      if (!sellerId) continue;
      if (!sellerMap.has(sellerId)) {
        sellerMap.set(sellerId, {
          sellerId,
          sellerName: plain.seller?.name || "Unknown",
          sellerEmail: plain.seller?.email || "",
          totalRevenue: 0,
          totalOrders: 0,
          productsSold: 0
        });
      }
      const stat = sellerMap.get(sellerId);
      stat.totalRevenue += plain.product?.price || 0;
      stat.totalOrders += 1;
      stat.productsSold += 1;
    }

    const result = Array.from(sellerMap.values()).sort((a, b) => b.totalRevenue - a.totalRevenue);
    res.json(result);
  } catch (err) {
    console.error("Error in getSellerStats:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getTopBuyers = async (req, res) => {
  try {
    const { month, year, limit = 10 } = req.query;
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const orders = await Order.findAll({
      where: { status: "completed", createdAt: { [Op.between]: [startDate, endDate] } },
      include: [
        { model: Product, as: "product", attributes: ["id", "name", "price"] },
        { model: User, as: "buyer", attributes: ["id", "name", "email"] },
      ],
    });

    // Group by buyer
    const buyerMap = new Map();
    for (const order of orders) {
      const plain = normalize(order);
      const buyerId = plain.buyer?.id;
      if (!buyerId) continue;
      if (!buyerMap.has(buyerId)) {
        buyerMap.set(buyerId, {
          buyerId,
          buyerName: plain.buyer?.name || "Unknown",
          buyerEmail: plain.buyer?.email || "",
          totalSpent: 0,
          orderCount: 0
        });
      }
      const stat = buyerMap.get(buyerId);
      stat.totalSpent += plain.product?.price || 0;
      stat.orderCount += 1;
    }

    const result = Array.from(buyerMap.values())
      .sort((a, b) => b.totalSpent - a.totalSpent)
      .slice(0, parseInt(limit));
    res.json(result);
  } catch (err) {
    console.error("Error in getTopBuyers:", err);
    res.status(500).json({ message: err.message });
  }
};