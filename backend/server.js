
import express from "express";
import connection from "./db.js";
import User from "./models/User.js"

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/users", userRoutes);

const PORT = process.env.PORT

async function startServer() {
    try {
        await connection.authenticate();
        await connection.sync();
        console.log("Connexion à PostgreSQL réussie");

        app.listen(PORT, () => {
            console.log(`Serveur lancé sur le port ${PORT}`);
        });
    } catch (error) {
        console.error("Erreur de connexion à PostgreSQL :", error.message);
    }
}

startServer();
