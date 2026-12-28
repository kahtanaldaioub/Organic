import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Ad extends Model {}

Ad.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    image: { type: DataTypes.STRING, allowNull: false },
    link: { type: DataTypes.STRING, allowNull: false, defaultValue: "" },
    startDate: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    endDate: { type: DataTypes.DATE, allowNull: false },
    status: {
      type: DataTypes.ENUM("draft", "pending", "active", "rejected", "expired"),
      allowNull: false,
      defaultValue: "draft",
    },
    pricePaid: { type: DataTypes.DOUBLE, allowNull: false, defaultValue: 0 },
    paymentMethod: { type: DataTypes.STRING, allowNull: false, defaultValue: "cash" },
    impressions: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
    clicks: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, defaultValue: 0 },
  },
  { sequelize, modelName: "Ad", tableName: "ads" }
);

export default Ad;