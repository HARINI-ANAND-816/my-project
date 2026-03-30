const express = require('express');
const router = express.Router();

exports.getAllBloodGroups = async (req, res, next) => {
  try {
    const BloodGroup = require('../models/BloodGroup');
    const bloodGroups = await BloodGroup.find({});
    res.json(bloodGroups);
  } catch (err) {
    next(err);
  }
};

exports.getBloodGroupByType = async (req, res, next) => {
  try {
    const BloodGroup = require('../models/BloodGroup');
    const bloodGroup = await BloodGroup.findOne({ type: req.params.type });
    if (!bloodGroup) return res.status(404).json({ message: 'Blood group not found' });
    res.json(bloodGroup);
  } catch (err) {
    next(err);
  }
};

router.get('/', exports.getAllBloodGroups);
router.get('/:type', exports.getBloodGroupByType);

module.exports = router;
