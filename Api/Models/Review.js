import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

class Review extends Model {}

Review.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    rating: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, validate: { min: 1, max: 5 } },
    comment: { type: DataTypes.TEXT },
  },
  { sequelize, modelName: "Review", tableName: "reviews" }
);

export default Review;
