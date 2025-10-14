const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, index: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['student','instructor','admin'], default: 'student' },
    profile: {
      avatarUrl: { type: String, default: null },
      bio: { type: String, default: null },
      nativeLanguage: { type: String, default: null },
      learningLanguages: { type: [String], default: [] },
      level: { type: String, enum: ['A1','A2','B1','B2','C1','C2'], default: 'A1' }
    },
    subscription: {
      planId: { type: mongoose.ObjectId, ref: 'SubscriptionPlan' },   // link to SubscriptionPlan
      status: { type: String, enum: ['active','canceled','expired'], default: 'active' },
      startDate: { type: Date, default: Date.now },
      endDate: { type: Date, default: Date.now },
      renewalDate: { type: Date, default: Date.now },
      stripeCustomerId: { type: String, default: null },    // external billing system
    },
    streak: { type: Number, default: 0 },    // daily practice streak
    createdAt: { type: Date, default: Date.now },
    lastLogin: { type: Date, default: Date.now },

    resetPasswordToken: String,
    resetPasswordExpire: Date,
    resetPasswordCode: String,
    resetPasswordCodeExpire: Date,
    
    isActive: {
      type: Boolean,
      default: true
    }
  });
module.exports = mongoose.model('User', UserSchema);  