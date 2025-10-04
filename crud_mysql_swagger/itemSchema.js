const Joi = require('joi');

const itemSchema = Joi.object({
  id: Joi.number().integer(),
  name: Joi.string().required(),
});

module.exports = itemSchema;
