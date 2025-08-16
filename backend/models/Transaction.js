const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['gig_payment', 'refund', 'bonus', 'withdrawal', 'deposit', 'points_earned', 'points_spent']
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'USD'
  },
  points: {
    type: Number,
    default: 0
  },
  fromUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  toUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  gig: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Gig'
  },
  description: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    required: true,
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    enum: ['wallet', 'points', 'external'],
    default: 'wallet'
  },
  transactionId: {
    type: String,
    unique: true,
    sparse: true
  },
  metadata: {
    type: Map,
    of: String
  },
  processedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Index for user transactions
transactionSchema.index({ fromUser: 1, createdAt: -1 });
transactionSchema.index({ toUser: 1, createdAt: -1 });

// Index for gig-related transactions
transactionSchema.index({ gig: 1, createdAt: -1 });

// Index for transaction status
transactionSchema.index({ status: 1, createdAt: -1 });

// Pre-save middleware to generate transaction ID
transactionSchema.pre('save', function(next) {
  if (!this.transactionId) {
    this.transactionId = `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  next();
});

// Method to mark transaction as completed
transactionSchema.methods.complete = function() {
  this.status = 'completed';
  this.processedAt = new Date();
  return this.save();
};

// Method to mark transaction as failed
transactionSchema.methods.fail = function() {
  this.status = 'failed';
  this.processedAt = new Date();
  return this.save();
};

// Virtual for isCredit
transactionSchema.virtual('isCredit').get(function() {
  return ['gig_payment', 'bonus', 'deposit', 'points_earned'].includes(this.type);
});

// Virtual for isDebit
transactionSchema.virtual('isDebit').get(function() {
  return ['refund', 'withdrawal', 'points_spent'].includes(this.type);
});

// Ensure virtual fields are serialized
transactionSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Transaction', transactionSchema); 