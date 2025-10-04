const express = require('express');
const routes = require('./routes');
const schema = require('./schema');
const database = require('./database');

const app = express();

// Middleware
app.use(express.json());

var mysql = require('mysql');
var con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Nigar@28',
  database: 'first_database'
});

con.connect(function (err) {
  if (err) throw err;
  console.log("Connected!");
});

// Mount the router
app.use('/api', routes);

// Start the server
const port = 3000;
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
