
const Joi = require('joi');

const fields = {
  title: Joi.string().trim().min(1).max(150).required(),

  description: Joi.string().trim().max(5000).allow('').default(''),

  location: Joi.string().trim().min(1).max(300).required(),

  startDate: Joi.date().iso().required(),

  endDate: Joi.date().iso().greater(Joi.ref('startDate')).required(),

  // Total ticket capacity
  capacity: Joi.number()
    .integer()
    .min(1)
    .max(Number.MAX_SAFE_INTEGER)
    .required(),

  // Price of one ticket
  ticketPrice: Joi.number()
    .min(0)
    .required()
};

const eventBody = Joi.object(fields).required();

const eventId = Joi.object({
  id: Joi.string().hex().length(24).required()
});

const listQuery = Joi.object({
  page: Joi.number().integer().min(1).max(1000000).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  status: Joi.string().valid('draft', 'published')
});

module.exports = { eventBody, eventId, listQuery };
