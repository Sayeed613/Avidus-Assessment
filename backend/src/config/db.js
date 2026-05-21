const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const logger = require('../utils/logger');

let mongoServer;

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    if (uri) {
      const conn = await mongoose.connect(uri);
      logger.info(`MongoDB connected: ${conn.connection.host}`);
    } else {
      mongoServer = await MongoMemoryServer.create();
      const memUri = mongoServer.getUri();
      const conn = await mongoose.connect(memUri);
      logger.info(`MongoDB in-memory server started: ${conn.connection.host}`);
    }
  } catch (err) {
    logger.error(`MongoDB connection error: ${err.message}`);
    logger.info('Attempting to start in-memory MongoDB...');
    try {
      mongoServer = await MongoMemoryServer.create();
      const memUri = mongoServer.getUri();
      const conn = await mongoose.connect(memUri);
      logger.info(`MongoDB in-memory server started: ${conn.connection.host}`);
    } catch (memErr) {
      logger.error(`In-memory MongoDB error: ${memErr.message}`);
      process.exit(1);
    }
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
};

module.exports = { connectDB, disconnectDB };

