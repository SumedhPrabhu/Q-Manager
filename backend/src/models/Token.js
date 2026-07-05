const mongoose = require('mongoose');

const tokenSchema = new mongoose.Schema(
  {
    queue: { type: mongoose.Schema.Types.ObjectId, ref: 'Queue', required: true },
    tokenNumber: { type: Number, required: true },
    personName: { type: String, required: true },
    position: { type: Number, required: true },
    status: {
      type: String,
      enum: ['waiting', 'serving', 'completed', 'cancelled'],
      default: 'waiting',
    },
    meetLink: { type: String, default: null },
    calledAt: { type: Date, default: null },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Token', tokenSchema);