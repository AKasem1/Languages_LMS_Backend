const mongoose = require('mongoose');
const SubscriptionPlanSchema = new mongoose.Schema({
    name: { type: String, required: true },              // e.g. "Basic", "Pro", "Family"
    description: { type: String, required: true },
    price: { type: Number, required: true },             // monthly price
    currency: { type: String, default: "USD" },
    interval: { type: String, enum: ['monthly','yearly'], required: true },
    features: { type: [String], default: [] },        // e.g. ["Unlimited courses", "Offline access"]
    isActive: { type: Boolean, default: true }
  });
module.exports = mongoose.model('SubscriptionPlan', SubscriptionPlanSchema);