
import express from "express";
import cors from "cors";
import connection from "./db.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";

const app = express();


app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/events", eventRoutes);
app.use("/categories", categoryRoutes);
app.use("/", registrationRoutes);

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connection.authenticate();
        console.log("Connexion à PostgreSQL réussie");

        app.listen(PORT, () => {
            console.log(`Serveur lancé sur le port ${PORT}`);
        });
    } catch (error) {
        console.error("Erreur de connexion à PostgreSQL :", error.message);
    }
}

startServer();
