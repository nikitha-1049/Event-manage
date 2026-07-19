const mongoose = require('mongoose');
const { seedData } = require('../utils/storage');

let isConnected = false;

async function connectDB() {
  if (isConnected) return;

  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!mongoUri) {
    console.log('No MONGO_URI provided. Running with in-memory demo data.');
    seedData();
    isConnected = false;
    return;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log('MongoDB connected');
    seedData();
  } catch (error) {
    console.error('MongoDB connection failed, continuing with in-memory data.', error.message);
    seedData();
  }
}

module.exports = {
  connectDB,
  isDbConnected: () => isConnected,
};
