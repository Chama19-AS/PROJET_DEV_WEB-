// backend/routes/categoryRoutes.js
const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const { protect, isAdmin } = require('../middlewares/authMiddleware'); // à adapter selon les noms exportés

// GET /api/categories - Liste publique des catégories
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

// POST /api/categories - Création réservée aux administrateurs
router.post('/', protect, isAdmin, async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = await Category.create({ name, description });
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: 'Erreur lors de la création de la catégorie', error: error.message });
  }
});

module.exports = router;