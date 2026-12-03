// backend/models/Event.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // à adapter selon votre fichier db
const Category = require('./Category');

const Event = sequelize.define('Event', {
  title: {
    type: DataTypes.STRING(150),
    allowNull: false,
    validate: {
      notEmpty: true,
    },
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING(150),
    allowNull: false,
  },
  capacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
    },
  },
  categoryId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Category,
      key: 'id',
    },
  },
}, {
  tableName: 'events',
  timestamps: true,
});

Category.hasMany(Event, { foreignKey: 'categoryId', as: 'events' });
Event.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });

module.exports = Event;