const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017'; // MongoDB connection URL
const dbName = 'your-database-name'; // Name of your MongoDB database

let db;

async function connect() {
  try {
    const client = await MongoClient.connect(url);
    db = client.db(dbName);
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err);
  }
}

function getDB() {
  return db;
}

module.exports = {
  connect,
  getDB,
};
