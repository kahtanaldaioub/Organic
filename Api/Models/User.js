import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class User extends Model {}

User.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM("buyer", "seller", "admin"), allowNull: false, defaultValue: "buyer" },
    status: { type: DataTypes.ENUM("pending", "verified"), allowNull: false, defaultValue: "pending" },
  },
  { sequelize, modelName: "User", tableName: "users" }
);

export default User;
