const { Schema } = require('mongodb');

const itemSchema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
});

module.exports = itemSchema;
