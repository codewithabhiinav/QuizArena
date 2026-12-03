const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error(
      'MONGODB_URI is missing. Configure MongoDB Atlas in Render.'
    );
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000
    });

    console.log(
      `[Database] MongoDB Connected: ${conn.connection.host}`
    );

    return conn;

  } catch (error) {
    console.error(
      '[Database] Connection failed:',
      error.message
    );

    throw error;
  }
};

module.exports = connectDB;
