const mongoose = require('mongoose');

// Connection URL
const url = 'mongodb://localhost:27017';

// Database Name
const dbName = 'your-database-name';

// Connect to the MongoDB server
const connectToDatabase = async () => {
  try {
    await mongoose.connect(`${url}/${dbName}`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected successfully to the database');
  } catch (err) {
    console.error('Failed to connect to the database:', err);
  }
};

// Close the database connection
const closeDatabase = () => mongoose.disconnect();

module.exports = {
  connectToDatabase,
  closeDatabase,
};
