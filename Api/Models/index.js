import User from "./User.js";
import Product from "./Product.js";
import Order from "./Order.js";
import Message from "./Message.js";
import Review from "./Review.js";
import Ad from "./Ad.js";

User.hasMany(Product, { foreignKey: { name: "sellerId", allowNull: false }, as: "products" });
Product.belongsTo(User, { foreignKey: { name: "sellerId", allowNull: false }, as: "seller" });

User.hasMany(Order, { foreignKey: { name: "buyerId", allowNull: false }, as: "buyerOrders" });
User.hasMany(Order, { foreignKey: { name: "sellerId", allowNull: false }, as: "sellerOrders" });
Product.hasMany(Order, { foreignKey: { name: "productId", allowNull: false }, as: "orders" });
Order.belongsTo(User, { foreignKey: "buyerId", as: "buyer" });
Order.belongsTo(User, { foreignKey: "sellerId", as: "seller" });
Order.belongsTo(Product, { foreignKey: "productId", as: "product" });

User.hasMany(Message, { foreignKey: { name: "senderId", allowNull: false }, as: "sentMessages" });
User.hasMany(Message, { foreignKey: { name: "receiverId", allowNull: false }, as: "receivedMessages" });
Message.belongsTo(User, { foreignKey: "senderId", as: "sender" });
Message.belongsTo(User, { foreignKey: "receiverId", as: "receiver" });

User.hasMany(Review, { foreignKey: { name: "reviewerId", allowNull: false }, as: "writtenReviews" });
User.hasMany(Review, { foreignKey: { name: "sellerId", allowNull: false }, as: "receivedReviews" });
Review.belongsTo(User, { foreignKey: "reviewerId", as: "reviewer" });
Review.belongsTo(User, { foreignKey: "sellerId", as: "seller" });

User.hasMany(Ad, { foreignKey: { name: "sellerId", allowNull: false }, as: "ads" });
Product.hasMany(Ad, { foreignKey: { name: "productId", allowNull: false }, as: "ads" });
Ad.belongsTo(User, { foreignKey: "sellerId", as: "seller" });
Ad.belongsTo(Product, { foreignKey: "productId", as: "product" });

export { User, Product, Order, Message, Review, Ad };
