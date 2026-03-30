const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Technology = sequelize.define('Technology', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
}, {
  timestamps: false, // Wait, mongoose had no timestamps for this originally, but I'll set it to true if I want. Original schema had no timestamps: true. So false is good.
});

module.exports = Technology;
