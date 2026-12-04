import express from "express";
import checkUser from "../middlewares/authMiddleware.js";
import checkAdmin from "../middlewares/adminMiddleware.js";
import Registration from "../models/Registration.js";
import Event from "../models/Event.js";
import User from "../models/User.js";

const router = express.Router();


router.post("/events/:id/registrations", checkUser, async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Événement introuvable" });
    }

    if (new Date(event.date) < new Date()) {
      return res.status(400).json({ message: "Cet événement est terminé" });
    }

    
    const userId = req.user.id;

    const existing = await Registration.findOne({
      where: { userId, eventId: event.id },
    });
    if (existing && existing.status === "active") {
      return res.status(409).json({ message: "Tu es déjà inscrit" });
    }

    // les inscriptions annulées ne comptent pas dans la capacité
    const nbInscrits = await Registration.count({
      where: { eventId: event.id, status: "active" },
    });
    if (nbInscrits >= event.capacity) {
      return res.status(400).json({ message: "Événement complet" });
    }

    // si l'inscription avait été annulée, on la remet active
    if (existing) {
      existing.status = "active";
      await existing.save();
      return res.status(201).json(existing);
    }

    const registration = await Registration.create({ userId, eventId: event.id });
    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});


router.get("/registrations/me", checkUser, async (req, res) => {
  try {
    const registrations = await Registration.findAll({
      where: { userId: req.user.id },
      include: [{ model: Event, as: "event" }],
      order: [["createdAt", "DESC"]],
    });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});


router.delete("/registrations/:id", checkUser, async (req, res) => {
  try {
    const registration = await Registration.findByPk(req.params.id);
    if (!registration) {
      return res.status(404).json({ message: "Inscription introuvable" });
    }

    if (registration.userId !== req.user.id) {
      return res.status(403).json({ message: "Ce n'est pas ton inscription" });
    }

    registration.status = "cancelled";
    await registration.save();
    res.sendStatus(204);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

//  toutes les inscriptions
router.get("/admin/registrations", checkUser, checkAdmin, async (req, res) => {
  try {
    const registrations = await Registration.findAll({
      include: [
        { model: User, as: "user", attributes: ["first_name", "last_name", "email"] },
        { model: Event, as: "event", attributes: ["title"] },
      ],
      order: [["createdAt", "DESC"]],
    });
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// admin : participants d'un événement
router.get("/admin/events/:id/participants", checkUser, checkAdmin, async (req, res) => {
  try {
    const registrations = await Registration.findAll({
      where: { eventId: req.params.id, status: "active" },
      include: [{ model: User, as: "user", attributes: ["first_name", "last_name", "email"] }],
    });

    const participants = registrations.map((r) => ({
      id: r.id,
      nom: `${r.user.first_name} ${r.user.last_name}`,
      email: r.user.email,
      date: r.createdAt,
    }));

    res.json(participants);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

export default router;