const express = require('express');
// Removed mongoose
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// CORS middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true,
}));

app.use(express.json());

// Health
app.get('/', (req, res) => res.send({ status: 'ok', env: process.env.NODE_ENV || 'development' }));

// Mount available routes
try {
  app.use('/api/auth', require('./routes/auth'));
} catch (err) {
  console.warn('auth route not mounted:', err.message);
}
try {
  app.use('/api/users', require('./routes/users'));
} catch (err) {
  console.warn('users route not mounted:', err.message);
}
try {
  app.use('/api/doctors', require('./routes/doctors'));
} catch (err) {
  console.warn('doctors route not mounted:', err.message);
}
try {
  app.use('/api/patients', require('./routes/patients'));
} catch (err) {
  console.warn('patients route not mounted:', err.message);
}
try {
  app.use('/api/bookings', require('./routes/bookings'));
} catch (err) {
  console.warn('bookings route not mounted:', err.message);
}
try {
  app.use('/api/blood-groups', require('./routes/bloodGroups'));
} catch (err) {
  console.warn('blood-groups route not mounted:', err.message);
}
try {
  app.use('/api/technologies', require('./routes/technologies'));
} catch (err) {
  console.warn('technologies route not mounted:', err.message);
}

app.use(errorHandler);

const { sequelize, connectDB } = require('./config/db');

// Sync Sequelize models
const syncModels = async () => {
  try {
    // This will create tables if they don't exist
    // force: false ensures we don't drop existing tables
    await sequelize.sync({ force: false });
    console.log('Database synced successfully');
  } catch (error) {
    console.error('Error syncing database:', error);
  }
};

const start = async () => {
  await connectDB();
  await syncModels();

  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

start();
