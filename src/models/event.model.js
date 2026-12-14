
const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150
  },

  description: {
    type: String,
    default: '',
    maxlength: 5000
  },

  location: {
    type: String,
    required: true,
    trim: true,
    maxlength: 300
  },

  startDate: {
    type: Date,
    required: true
  },

  endDate: {
    type: Date,
    required: true
  },

  // Total ticket capacity
  capacity: {
    type: Number,
    required: true,
    min: 1
  },

  // Price of one ticket
  ticketPrice: {
    type: Number,
    required: true,
    min: 0
  },

  // Remaining available tickets
  availableSeats: {
    type: Number,
    required: true,
    min: 0
  },

  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'draft'
  },

  publishedAt: {
    type: Date,
    default: null
  },

  // User who created this event
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  }

}, {
  timestamps: true,
  versionKey: false
});

eventSchema.index({ status: 1, startDate: 1 });
eventSchema.index({ createdBy: 1 });

module.exports = mongoose.model('Event', eventSchema);

   
