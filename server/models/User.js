const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  profileImage: { type: String, default: '' },
  phone: { type: String, trim: true, default: '' },
  headline: { type: String, trim: true, maxlength: 120, default: '' },
  bio: { type: String, trim: true, maxlength: 1000, default: '' },
  education: { institution: { type: String, trim: true, default: '' }, degree: { type: String, trim: true, default: '' }, graduationYear: { type: String, trim: true, default: '' } },
  socialLinks: { linkedin: { type: String, trim: true, default: '' }, website: { type: String, trim: true, default: '' }, instagram: { type: String, trim: true, default: '' } },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('User', userSchema);
