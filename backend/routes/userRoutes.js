
import { Router } from "express";
import User from "../models/User.js";
import checkUser from "../middlewares/authMiddleware.js";

const router = Router();

// CONSULTER SON PROFIL
router.get("/me", checkUser, async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: ["id", "first_name", "last_name", "email", "dob", "role"]
        });

        if (!user) {
            return res.sendStatus(404);
        }

        return res.status(200).json(user);

    } catch (error) {
        console.error(error);
        return res.sendStatus(500);
    }
});

// MODIFIER SON PROFIL
router.put("/me", checkUser, async (req, res) => {
    try {
        const { first_name, last_name, email, dob } = req.body;

        // Vérifier si l'email est déjà utilisé
        if (email) {
            const existingUser = await User.findOne({
                where: { email }
            });

            if (existingUser && existingUser.id !== req.user.id) {
                return res.sendStatus(409);
            }
        }

        // Modifier uniquement les champs autorisés
        await req.user.update({
            first_name,
            last_name,
            email,
            dob
        });

        // Renvoyer les informations mises à jour
        const updatedUser = await User.findByPk(req.user.id, {
            attributes: ["id", "first_name", "last_name", "email", "dob", "role"]
        });

        return res.status(200).json(updatedUser);

    } catch (error) {
        console.error(error);
        return res.sendStatus(500);
    }
});

export default router;
