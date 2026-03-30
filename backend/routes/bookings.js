const express = require('express');
const { createBooking, getTodayBookings, getStats } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', protect, createBooking);
router.get('/today', getTodayBookings);
router.get('/stats', getStats);

module.exports = router;
