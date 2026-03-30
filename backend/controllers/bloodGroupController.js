const { BloodGroup } = require('../models');

exports.getAll = async (req, res, next) => {
  try {
    const data = await BloodGroup.findAll();
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.updateUnits = async (req, res, next) => {
  try {
    const { type, units } = req.body;
    let bg = await BloodGroup.findOne({ where: { type } });
    if (bg) {
      bg.units = units;
      await bg.save();
    } else {
      bg = await BloodGroup.create({ type, units });
    }

    res.json(bg);
  } catch (err) {
    next(err);
  }
};
