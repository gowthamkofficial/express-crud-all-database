const mysql = require('mysql');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Techno@123',
  database: 'sample',
});

const getConnection = (callback) => {
  pool.getConnection((err, connection) => {
    if (err) {
      console.error('Failed to get a database connection:', err);
      return callback(err);
    }
    callback(null, connection); 
  });
};

module.exports = {
  getConnection,
};
