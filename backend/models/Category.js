
import { DataTypes } from "sequelize";
import connection from "../db.js";

const Category = connection.define("Category", {
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      notEmpty: true,
    },
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  tableName: "categories",
  timestamps: true,
});

export default Category;
