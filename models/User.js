const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  nickname: { type: String, required: true },
  phoneNumber: { type: String, required: true, unique: true },
  
  // SUBSCRIPTION DATA
  isPaid: { type: Boolean, default: false },
  expiryDate: { type: Date },
  credits: { type: Number, default: 0 }, // For PT sessions

  // GAMIFICATION DATA
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  
  // TRACKING
  workoutsCompleted: { type: Number, default: 0 },
  lastAttendance: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);