// app.js

const express = require('express');
const app = express();
const routes = require('./routes');
const swaggerUI=require('swagger-ui-express')

const YAML = require('yamljs');


// Parse JSON request body
app.use(express.json());

// Use the routes defined in routes.js
app.use('/items', routes);


const swaggerDocument=YAML.load('./swagger.yaml');
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));


// Start the server
app.listen(4000, () => {
  console.log('Server is running on http://localhost:4000');
});
