const { Patient, Doctor } = require('../models');
const { Op } = require('sequelize');

exports.addPatient = async (req, res, next) => {
  try {
    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (err) {
    next(err);
  }
};

exports.getAllPatients = async (req, res, next) => {
  try {
    const patients = await Patient.findAll({
      include: [
        { model: Doctor, as: 'doctorObj', attributes: ['name', 'specialization', 'contact'] }
      ]
    });
    res.json(patients);
  } catch (err) {
    next(err);
  }
};

exports.getTodayPatients = async (req, res, next) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const patients = await Patient.findAll({
      where: {
        bookingDate: {
          [Op.gte]: start,
          [Op.lte]: end,
        }
      },
      include: [
        { model: Doctor, as: 'doctorObj', attributes: ['name', 'specialization', 'contact'] }
      ]
    });
    res.json(patients);
  } catch (err) {
    next(err);
  }
};

// search by doctor / date / patient
exports.search = async (req, res, next) => {
  try {
    const { doctor, date, name } = req.query;
    const filter = {};
    if (doctor) filter.doctorId = doctor; // ensure this matches the query param logic
    if (date) filter.bookingDate = new Date(date);
    if (name) filter.name = { [Op.like]: `%${name}%` };

    const patients = await Patient.findAll({
      where: filter,
      include: [
        { model: Doctor, as: 'doctorObj', attributes: ['name', 'specialization', 'contact'] }
      ]
    });
    res.json(patients);
  } catch (err) {
    next(err);
  }
};

exports.getStats = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const total = await Patient.count({ where: { bookingDate: { [Op.gte]: today } } });
    const completed = await Patient.count({ where: { status: 'Completed', bookingDate: { [Op.gte]: today } } });
    const pending = await Patient.count({ where: { status: 'Pending', bookingDate: { [Op.gte]: today } } });

    res.json({ total, completed, pending });
  } catch (err) {
    next(err);
  }
};
