const { Booking, Doctor, User, Patient } = require('../models');
const { Op } = require('sequelize');
const sendEmail = require('../utils/sendEmail');

// conflict detection & token generation
exports.createBooking = async (req, res, next) => {
  try {
    const { doctor: doctorId, date, time, reason, phone, bloodGroup } = req.body;
    const userId = req.user.id;

    // check doctor exists
    const doctor = await Doctor.findByPk(doctorId);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    // prevent double booking
    const exists = await Booking.findOne({ where: { doctorId, date, time } });
    if (exists) {
      return res.status(400).json({ message: 'Slot already booked' });
    }

    // auto token: count today's bookings +1
    const start = new Date(date);
    start.setHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setHours(23, 59, 59, 999);

    const count = await Booking.count({
      where: {
        doctorId,
        date: { [Op.gte]: start, [Op.lte]: end }
      }
    });

    const token = count + 1;
    const booking = await Booking.create({ patientId: userId, doctorId, date, time, token });

    // fetch user details up front
    const user = await User.findByPk(userId);

    // also add an entry to the Patient collection for display purposes
    try {
      await Patient.create({
        name: user.name,
        email: user.email,
        phone: phone || user.phone || '',
        bloodGroup: bloodGroup || user.bloodGroup || '',
        reason: reason || '',
        doctorId: doctorId,
        bookingDate: date,
        bookingTime: time,
        token,
        status: 'Pending',
      });
    } catch (patientErr) {
      console.warn('Failed to create patient record for booking:', patientErr.message);
    }

    // send confirmation email
    try {
      await sendEmail({
        to: user.email,
        subject: 'Appointment confirmed',
        text: `Dear ${user.name},\nYour appointment with Dr. ${doctor.name} (${doctor.specialization}) is confirmed.\nToken: ${token}\nDate: ${date}\nTime: ${time}`,
      });
    } catch (emailErr) {
      console.warn('Appointment created but email failed to send:', emailErr.message);
    }

    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};

exports.getTodayBookings = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const bookings = await Booking.findAll({
      where: { date: { [Op.gte]: today, [Op.lte]: end } },
      include: [
        { model: Doctor, as: 'doctor' },
        { model: User, as: 'patient', attributes: { exclude: ['password'] } }
      ]
    });

    res.json(bookings);
  } catch (err) {
    next(err);
  }
};

exports.getStats = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const total = await Booking.count({ where: { date: { [Op.gte]: today } } });
    const completed = await Booking.count({ where: { status: 'Completed', date: { [Op.gte]: today } } });
    const pending = await Booking.count({ where: { status: 'Pending', date: { [Op.gte]: today } } });
    const doctorsAvailable = await Doctor.count({ where: { isAvailable: true } });

    res.json({ total, completed, pending, doctorsAvailable });
  } catch (err) {
    next(err);
  }
};
