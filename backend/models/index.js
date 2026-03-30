const User = require('./User');
const Doctor = require('./Doctor');
const Booking = require('./Booking');
const Patient = require('./Patient');
const BloodGroup = require('./BloodGroup');
const Technology = require('./Technology');

// Define Associations
User.hasMany(Booking, { foreignKey: 'patientId' });
Booking.belongsTo(User, { foreignKey: 'patientId', as: 'patient' });

Doctor.hasMany(Booking, { foreignKey: 'doctorId' });
Booking.belongsTo(Doctor, { foreignKey: 'doctorId', as: 'doctor' });

Doctor.hasMany(Patient, { foreignKey: 'doctorId' });
Patient.belongsTo(Doctor, { foreignKey: 'doctorId', as: 'doctorObj' });

module.exports = {
    User,
    Doctor,
    Booking,
    Patient,
    BloodGroup,
    Technology
};
