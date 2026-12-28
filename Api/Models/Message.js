import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Message extends Model {}

Message.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    content: { type: DataTypes.TEXT, allowNull: false },
  },
  { sequelize, modelName: "Message", tableName: "messages" }
);

export default Message;
