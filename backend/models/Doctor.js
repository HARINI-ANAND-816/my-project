const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Doctor = sequelize.define('Doctor', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  specialization: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  experience: {
    type: DataTypes.INTEGER,
  },
  casesHandled: {
    type: DataTypes.JSON, // Stores array of strings
    defaultValue: []
  },
  diseasesTreated: {
    type: DataTypes.JSON, // Stores array of strings
    defaultValue: []
  },
  availability: {
    type: DataTypes.JSON, // Stores map/object e.g., { monday: ['09:00', '10:00'] }
  },
  bio: {
    type: DataTypes.TEXT,
  },
  contact: {
    type: DataTypes.STRING,
  },
  isAvailable: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  timestamps: true,
});

module.exports = Doctor;
