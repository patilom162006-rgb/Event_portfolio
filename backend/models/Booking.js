const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false  // Optional - allow public bookings without login
  },
  eventType: {
    type: String,
    required: [true, 'Please select an event type'],
    enum: [
      'corporate',
      'wedding',
      'private_planning',
      'birthday',
      'engagement',
      'music',
      'entertainment',
      'festive',
      'christmas',
      'other'
    ]
  },
  facilities: {
    type: String,
    default: ''
  },
  guests: {
    type: Number,
    required: [true, 'Please provide number of guests'],
    min: [1, 'At least 1 guest is required']
  },
  eventDate: {
    type: Date,
    required: [true, 'Please select an event date']
  },
  budget: {
    type: String,
    required: [true, 'Please select a budget range']
  },
  message: {
    type: String,
    maxlength: [500, 'Message cannot be more than 500 characters']
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  contactName: {
    type: String,
    required: [true, 'Please provide contact name']
  },
  contactEmail: {
    type: String,
    required: [true, 'Please provide contact email'],
    lowercase: true
  },
  contactPhone: {
    type: String,
    required: [true, 'Please provide contact phone']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
bookingSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('Booking', bookingSchema);

