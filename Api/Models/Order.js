import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Order extends Model {}

Order.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    status: {
      type: DataTypes.ENUM("pending", "confirmed", "shipped", "completed"),
      allowNull: false,
      defaultValue: "pending",
    },
    statusHistory: { type: DataTypes.JSON, allowNull: false, defaultValue: [] },
  },
  { sequelize, modelName: "Order", tableName: "orders" }
);

export default Order;
