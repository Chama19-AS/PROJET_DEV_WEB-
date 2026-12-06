import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async function checkAdmin(req, res, next) {
    if (req.user.role !== "ADMIN"){
        return res.sendStatus(403);
    }
    next();
}