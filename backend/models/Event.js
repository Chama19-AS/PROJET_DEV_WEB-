
import { DataTypes } from "sequelize";
import connection from "../db.js";
import Category from "./Category.js";

const Event = connection.define("Event", {
  title: {
    type: DataTypes.STRING(150),
    allowNull: false,
    validate: {
      notEmpty: true,
    },
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
    },
  },
  categoryId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Category,
      key: "id",
    },
  },
}, {
  tableName: "events",
  timestamps: true,
});

Category.hasMany(Event, { foreignKey: "categoryId", as: "events" });
Event.belongsTo(Category, { foreignKey: "categoryId", as: "category" });

export default Event;
