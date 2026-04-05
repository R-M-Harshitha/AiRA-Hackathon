const mongoose = require('mongoose');

const routeUpdateSchema = new mongoose.Schema({
  source: {
    type: String,
    required: true
  },
  destination: {
    type: String,
    required: true
  },
  riskFactor: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    required: true
  },
  reviewDetails: {
    type: String,
    required: true
  },
  thumbsUp: {
    type: Number,
    default: 0
  },
  thumbsDown: {
    type: Number,
    default: 0
  },
  dateSubmitted: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('RouteUpdate', routeUpdateSchema);
