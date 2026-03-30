const { Technology } = require('../models');

exports.getAllTechnologies = async (req, res, next) => {
  try {
    const technologies = await Technology.findAll();
    res.json(technologies);
  } catch (err) {
    next(err);
  }
};
