
import express from 'express';
import Category from '../models/Category.js';
import checkUser from '../middlewares/authMiddleware.js';
import checkAdmin from '../middlewares/adminMiddleware.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const categories = await Category.findAll({
      order: [['name', 'ASC']],
    });
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Erreur lors de la récupération des catégories', error: error.message });
  }
});

router.post('/', checkUser, checkAdmin, async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = await Category.create({ name, description });
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: 'Erreur lors de la création de la catégorie', error: error.message });
  }
});

export default router;