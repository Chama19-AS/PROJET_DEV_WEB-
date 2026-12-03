
import { Router } from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const router = Router();

// INSCRIPTION
router.post("/register", async (req, res) => {
    try {
        const { first_name, last_name, email, password, dob } = req.body;

        // Vérifier les champs obligatoires
        if (!first_name || !last_name || !email || !password) {
            return res.status(400).json({
                message: "Veuillez remplir tous les champs obligatoires."
            });
        }

        // Nettoyer les informations
        const cleanEmail = email.trim().toLowerCase();
        const cleanFirstName = first_name.trim();
        const cleanLastName = last_name.trim();

        // Vérifier le format de l'email
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({
                message: "Adresse email invalide."
            });
        }

        // Vérifier si l'utilisateur existe déjà
        const existingUser = await User.findOne({
            where: { email: cleanEmail }
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Cette adresse email est déjà utilisée."
            });
        }

        // Créer l'utilisateur
        const user = await User.create({
            first_name: cleanFirstName,
            last_name: cleanLastName,
            email: cleanEmail,
            password,
            dob: dob || null
        });

        return res.status(201).json({
            message: "Inscription réussie.",
            user: {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Erreur inscription :", error);

        if (error.name === "SequelizeValidationError") {
            return res.status(400).json({
                message: error.errors.map(e => e.message)
            });
        }

        if (error.name === "SequelizeUniqueConstraintError") {
            return res.status(409).json({
                message: "Cette adresse email est déjà utilisée."
            });
        }

        return res.status(500).json({
            message: "Erreur interne du serveur."
        });
    }
});

// CONNEXION
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Veuillez saisir votre email et votre mot de passe."
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            where: { email: cleanEmail }
        });

        if (!user) {
            return res.status(401).json({
                message: "Email ou mot de passe incorrect."
            });
        }

        const passwordIsValid = await user.comparePassword(password);

        if (!passwordIsValid) {
            return res.status(401).json({
                message: "Email ou mot de passe incorrect."
            });
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET n'est pas configuré.");
        }

        const token = jwt.sign(
            { sub: user.id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            message: "Connexion réussie.",
            token
        });

    } catch (error) {
        console.error("Erreur connexion :", error);

        return res.status(500).json({
            message: "Erreur interne du serveur."
        });
    }
});

export default router;
