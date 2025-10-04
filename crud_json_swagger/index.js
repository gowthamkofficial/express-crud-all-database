// app.js

const express = require('express');
const swaggerUI = require('swagger-ui-express');
const YAML = require('yamljs');
const routes = require('./routes');

const app = express();

// Parse JSON request body
app.use(express.json());

// Use the routes defined in routes.js
app.use('/items', routes);

// Swagger API documentation
const swaggerDocument = YAML.load('./swagger.yaml'); 
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));

// Start the server
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
