const mongoose = require('mongoose');

const gigSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },
  category: {
    type: String,
    required: true,
    enum: ['academic', 'delivery', 'errands', 'tutoring', 'creative', 'technical', 'other']
  },
  budget: {
    amount: {
      type: Number,
      required: true,
      min: 1
    },
    type: {
      type: String,
      required: true,
      enum: ['fixed', 'hourly', 'negotiable']
    },
    currency: {
      type: String,
      default: 'USD'
    }
  },
  location: {
    address: {
      type: String,
      required: true,
      trim: true
    },
    coordinates: {
      lat: Number,
      lng: Number
    },
    campus: {
      type: String,
      required: true,
      trim: true
    }
  },
  deadline: {
    type: Date,
    required: true
  },
  estimatedDuration: {
    type: Number, // in hours
    min: 0.5,
    max: 168 // 1 week max
  },
  skills: [{
    type: String,
    trim: true
  }],
  attachments: [{
    filename: String,
    url: String,
    type: String
  }],
  status: {
    type: String,
    required: true,
    enum: ['open', 'in-progress', 'completed', 'cancelled'],
    default: 'open'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  applications: [{
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    proposal: {
      type: String,
      required: true,
      maxlength: 500
    },
    proposedAmount: {
      type: Number,
      min: 1
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending'
    },
    appliedAt: {
      type: Date,
      default: Date.now
    }
  }],
  tags: [{
    type: String,
    trim: true
  }],
  views: {
    type: Number,
    default: 0
  },
  isUrgent: {
    type: Boolean,
    default: false
  },
  isFeatured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for location-based queries
gigSchema.index({ 'location.coordinates': '2dsphere' });

// Index for search functionality
gigSchema.index({ 
  title: 'text', 
  description: 'text', 
  category: 'text',
  tags: 'text'
});

// Virtual for time remaining
gigSchema.virtual('timeRemaining').get(function() {
  const now = new Date();
  const remaining = this.deadline - now;
  return remaining > 0 ? remaining : 0;
});

// Virtual for isExpired
gigSchema.virtual('isExpired').get(function() {
  return new Date() > this.deadline;
});

// Method to check if user can apply
gigSchema.methods.canApply = function(userId) {
  return this.status === 'open' && 
         this.postedBy.toString() !== userId.toString() &&
         !this.applications.some(app => app.applicant.toString() === userId.toString());
};

// Method to add application
gigSchema.methods.addApplication = function(application) {
  if (this.canApply(application.applicant)) {
    this.applications.push(application);
    return true;
  }
  return false;
};

// Ensure virtual fields are serialized
gigSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Gig', gigSchema); 