import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Product extends Model {}

Product.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.DOUBLE, allowNull: false },
    category: { type: DataTypes.STRING, allowNull: false },
    unit: { type: DataTypes.STRING },
    images: { type: DataTypes.JSON, allowNull: false, defaultValue: [] },
  },
  { sequelize, modelName: "Product", tableName: "products" }
);

export default Product;
