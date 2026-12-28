import { Order, Product, User } from "../Models/index.js";
import { normalize } from "../utils/response.js";

export const createOrder = async (req, res) => {
  try {
    const { productId } = req.body;
    const buyerId = req.user.id;

    const product = await Product.findByPk(productId, { include: [{ model: User, as: "seller" }] });
    if (!product) return res.status(404).json({ message: "Product not found" });

    const order = await Order.create({
      productId: product.id,
      buyerId,
      sellerId: product.sellerId,
      status: "pending",
      statusHistory: [{ status: "pending", date: new Date() }],
    });

    res.status(201).json(normalize(order));
  } catch (err) {
    console.error("❌ Error creating order:", err);
    res.status(400).json({ error: err.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    let orders;
    const userId = req.user._id;
    const include = [
      { model: Product, as: "product", attributes: ["id", "name", "price", "category", "unit"] },
      { model: User, as: "buyer", attributes: ["id", "name", "email"] },
      { model: User, as: "seller", attributes: ["id", "name", "email"] },
    ];

    // Admin sees all orders
    if (req.user.role === "admin") {
      orders = await Order.findAll({ include, order: [["createdAt", "DESC"]] });
    }
    // Seller sees their received orders
    else if (req.user.role === "seller") {
      orders = await Order.findAll({ where: { sellerId: userId }, include, order: [["createdAt", "DESC"]] });
    }
    // Buyer sees their purchased orders
    else {
      orders = await Order.findAll({ where: { buyerId: userId }, include, order: [["createdAt", "DESC"]] });
    }

    res.status(200).json(normalize(orders));
  } catch (err) {
    console.error("❌ Error fetching orders:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByPk(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.sellerId !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    order.status = status;
    order.statusHistory = [...(order.statusHistory || []), { status, date: new Date() }];
    await order.save();

    await order.reload();
    res.json(normalize(order));
  } catch (err) {
    res.status(500).json({ message: "Error updating order status", error: err.message });
  }
};

