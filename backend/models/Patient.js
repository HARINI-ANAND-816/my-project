const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Patient = sequelize.define('Patient', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
  },
  phone: {
    type: DataTypes.STRING,
  },
  bloodGroup: {
    type: DataTypes.STRING,
  },
  reason: {
    type: DataTypes.TEXT,
  },
  doctorId: {
    type: DataTypes.INTEGER,
  },
  bookingDate: {
    type: DataTypes.DATEONLY,
  },
  bookingTime: {
    type: DataTypes.STRING,
  },
  token: {
    type: DataTypes.INTEGER,
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Completed'),
    defaultValue: 'Pending',
  },
}, {
  timestamps: true,
});

module.exports = Patient;
