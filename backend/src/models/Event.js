const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, index: true, trim: true },
  description: { type: String, trim: true, maxlength: 1000 },
  date: { type: Date, required: true, index: true },
  endDate: { type: Date },
  location: { type: String, trim: true, maxlength: 200 },
  type: {
    type: String,
    enum: ['tournament', 'training', 'camp', 'social'],
    default: 'training',
    index: true
  },
  isPublic: { type: Boolean, default: true, index: true },
  image: { type: String, trim: true },
  maxParticipants: { type: Number, min: 1 },
  registeredCount: { type: Number, default: 0 },
  ageGroups: [{
    type: String,
    enum: ['U8', 'U10', 'U12', 'U15', 'U16', 'U18', 'Senior']
  }],
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for checking if event is upcoming
eventSchema.virtual('isUpcoming').get(function() {
  return this.date >= new Date();
});

// Virtual for checking if event has available spots
eventSchema.virtual('hasAvailability').get(function() {
  if (!this.maxParticipants) return true;
  return this.registeredCount < this.maxParticipants;
});

module.exports = mongoose.model('Event', eventSchema);