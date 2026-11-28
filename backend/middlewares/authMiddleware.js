import jwt from "jsonwebtoken";
import User from "../models/User.js";

export default async function checkUser(req, res, next) {
    const { authorization } = req.headers;

    // Vérifier la présence du token
    if (!authorization) {
        return res.sendStatus(401);
    }

    // Séparer Bearer et le token
    const [type, token] = authorization.split(" ");

    if (type !== "Bearer" || !token) {
        return res.sendStatus(401);
    }

    try {
        // Vérifier le token
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        // Récupérer l'utilisateur
        const user = await User.findByPk(Number(payload.sub));

        // Vérifier que l'utilisateur existe
        if (!user) {
            return res.sendStatus(401);
        }

        // Rendre l'utilisateur accessible aux routes suivantes
        req.user = user;

        next();

    } catch (error) {
        return res.sendStatus(401);
    }
}