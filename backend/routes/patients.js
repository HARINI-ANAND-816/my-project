const express = require('express');
const { addPatient, getAllPatients, getTodayPatients, search, getStats } = require('../controllers/patientController');
const router = express.Router();

router.post('/', addPatient);
router.get('/', getAllPatients);
router.get('/today', getTodayPatients);
router.get('/search', search);
router.get('/stats', getStats);

module.exports = router;
