import User from "./User.js";
import Event from "./Event.js";
import { DataTypes } from "sequelize";
import connection from "../db.js";

const Registration = connection.define("Registration", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  eventId: { type: DataTypes.INTEGER, allowNull: false },
  status: { type: DataTypes.STRING, defaultValue: "active" }, // active ou cancelled
}, {
  indexes: [
    // empêche de s'inscrire 2 fois au même événement
    { unique: true, fields: ["userId", "eventId"] },
  ],
});

Registration.belongsTo(User, { foreignKey: "userId", as: "user" });
Registration.belongsTo(Event, { foreignKey: "eventId", as: "event" });
export default Registration;