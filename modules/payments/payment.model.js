const mongoose = require('mongoose');
const PaymentSchema = new mongoose.Schema({
    userId: { type: mongoose.ObjectId, ref: 'User' },
    subscriptionPlanId: { type: mongoose.ObjectId, ref: 'SubscriptionPlan' },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'USD' },
    status: { type: String, enum: ['pending','paid','failed','refunded'], default: 'pending' },
    transactionId: { type: String, default: null }, 
    paidAt: { type: Date, default: Date.now }
  });
module.exports = mongoose.model('Payment', PaymentSchema);