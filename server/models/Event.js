const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  venue: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  bannerImage: { type: String, default: '' },
  organizerEmail: { type: String, required: true, lowercase: true, trim: true },
  organizerPhone: { type: String, required: true, trim: true },
  capacity: { type: Number, required: true },
  registeredCount: { type: Number, default: 0 },
  availableSeats: { type: Number, default: 0 },
  organizer: { type: String, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending', 'approved', 'cancelled'], default: 'approved' },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Event', eventSchema);
