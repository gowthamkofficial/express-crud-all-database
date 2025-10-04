const express = require('express');
const app = express();
const itemController = require('./itemController');
const { connect } = require('./database');
const setupSwagger = require('./swagger');

const PORT = 3000;

app.use(express.json());

// Connect to the database
connect();

// Route for items
app.use('/items', itemController);

// Setup Swagger documentation
setupSwagger(app);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
