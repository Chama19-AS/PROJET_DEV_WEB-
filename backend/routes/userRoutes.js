
import { Router } from "express";
import User from "../models/User.js";
import checkUser from "../middlewares/authMiddleware.js";

const router = Router();

// CONSULTER SON PROFIL
router.get("/me", checkUser, async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: [
                "id",
                "first_name",
                "last_name",
                "email",
                "dob",
                "role"
            ]
        });

        if (!user) {
            return res.status(404).json({
                message: "Utilisateur introuvable."
            });
        }

        return res.status(200).json(user);

    } catch (error) {
        console.error("Erreur récupération profil :", error);

        return res.status(500).json({
            message: "Erreur interne du serveur."
        });
    }
});

// MODIFIER SON PROFIL
router.put("/me", checkUser, async (req, res) => {
    try {
        const { first_name, last_name, email, dob } = req.body;

        // Préparer uniquement les champs envoyés
        const updates = {};

        if (first_name !== undefined) {
            if (typeof first_name !== "string" || !first_name.trim()) {
                return res.status(400).json({
                    message: "Le prénom est invalide."
                });
            }

            updates.first_name = first_name.trim();
        }

        if (last_name !== undefined) {
            if (typeof last_name !== "string" || !last_name.trim()) {
                return res.status(400).json({
                    message: "Le nom est invalide."
                });
            }

            updates.last_name = last_name.trim();
        }

        if (email !== undefined) {
            if (typeof email !== "string") {
                return res.status(400).json({
                    message: "L'adresse email est invalide."
                });
            }

            const cleanEmail = email.trim().toLowerCase();

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
                return res.status(400).json({
                    message: "Format d'adresse email invalide."
                });
            }

            const existingUser = await User.findOne({
                where: { email: cleanEmail }
            });

            if (existingUser && existingUser.id !== req.user.id) {
                return res.status(409).json({
                    message: "Cette adresse email est déjà utilisée."
                });
            }

            updates.email = cleanEmail;
        }

        if (dob !== undefined) {
            updates.dob = dob || null;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "Aucune information à modifier."
            });
        }

        // Appliquer les modifications
        await req.user.update(updates);

        const updatedUser = await User.findByPk(req.user.id, {
            attributes: [
                "id",
                "first_name",
                "last_name",
                "email",
                "dob",
                "role"
            ]
        });

        return res.status(200).json({
            message: "Profil mis à jour avec succès.",
            user: updatedUser
        });

    } catch (error) {
        console.error("Erreur modification profil :", error);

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

export default router;
