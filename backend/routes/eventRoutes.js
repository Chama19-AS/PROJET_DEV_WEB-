
import express from 'express';
import { Op } from 'sequelize';
import Event from '../models/Event.js';
import Category from '../models/Category.js';
import checkUser from '../middlewares/authMiddleware.js';
import checkAdmin from '../middlewares/adminMiddleware.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { search, categoryId, date } = req.query;
    const where = {};

    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
        { location: { [Op.iLike]: `%${search}%` } },
      ];
    }

    if (categoryId) {
      where.categoryId = categoryId;
    }

    if (date) {
      const startOfDay = new Date(`${date}T00:00:00.000Z`);
      const endOfDay = new Date(`${date}T23:59:59.999Z`);
      where.date = { [Op.between]: [startOfDay, endOfDay] };
    }

    const events = await Event.findAll({
      where,
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['date', 'ASC']],
    });

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des événements', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'description'] }],
    });

    if (!event) {
      return res.status(404).json({ message: 'Événement introuvable' });
    }

    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération de l’événement', error: error.message });
  }
});

// POST /api/events - Création réservée aux administrateurs
router.post('/', checkUser, checkAdmin, async (req, res) => {
  try {
    const { title, description, date, location, capacity, categoryId } = req.body;
    const event = await Event.create({
      title,
      description,
      date,
      location,
      capacity,
      categoryId,
    });
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ message: 'Erreur lors de la création de l’événement', error: error.message });
  }
});

// PUT /api/events/:id - Modification réservée aux administrateurs
router.put('/:id', checkUser, checkAdmin, async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Événement introuvable' });
    }

    await event.update(req.body);
    res.status(200).json(event);
  } catch (error) {
    res.status(400).json({ message: 'Erreur lors de la modification de l’événement', error: error.message });
  }
});

// DELETE /api/events/:id - Suppression réservée aux administrateurs
router.delete('/:id', checkUser, checkAdmin, async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Événement introuvable' });
    }

    await event.destroy();
    res.status(200).json({ message: 'Événement supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la suppression de l’événement', error: error.message });
  }
});

export default router;