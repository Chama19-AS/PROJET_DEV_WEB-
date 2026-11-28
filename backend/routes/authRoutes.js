
import { Router } from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const router = Router();

// INSCRIPTION
router.post("/register", async (req, res) => {
    try {
        const { first_name, last_name, email, password, dob } = req.body;

        if (!first_name || !last_name || !email || !password) {
            return res.sendStatus(400);
        }

        const existingUser = await User.findOne({ where: { email } });

        if (existingUser) {
            return res.sendStatus(409);
        }

        const user = await User.create({
            first_name,
            last_name,
            email,
            password,
            dob
        });

        res.status(201).json({
            id: user.id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email
        });

    } catch (error) {
        console.error(error);
        return res.sendStatus(500);
    }
});

// CONNEXION
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.sendStatus(400);
        }

        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.sendStatus(401);
        }

        const ok = await user.comparePassword(password);

        if (!ok) {
            return res.sendStatus(401);
        }

        const token = jwt.sign(
            { sub: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({ token });

    } catch (error) {
        console.error(error);
        return res.sendStatus(500);
    }
});

export default router;
