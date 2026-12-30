const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  dob: { type: Date, required: true },
  ageGroup: { type: String, required: true, index: true, enum: ['U8', 'U10', 'U12', 'U15', 'U16', 'U18', 'Senior'] },
  parentName: { type: String, required: true, trim: true },
  parentEmail: { type: String, required: true, trim: true, lowercase: true },
  phone: { type: String, trim: true },
  emergencyContact: { type: String, trim: true },
  position: { type: String, trim: true, enum: ['goalkeeper', 'defender', 'midfielder', 'forward', 'flexible'] },
  experience: { type: String, trim: true, maxlength: 1000 },
  medicalNotes: { type: String, trim: true, maxlength: 1000 },
  gender: { type: String, trim: true, enum: ['male', 'female', 'other'] },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'waitlisted'],
    default: 'pending',
    index: true
  },
  notes: { type: String, trim: true, maxlength: 500 },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reviewedAt: { type: Date }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for player age
registrationSchema.virtual('age').get(function() {
  if (!this.dob) return null;
  const today = new Date();
  const birthDate = new Date(this.dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
});

// Index for search
registrationSchema.index({ parentEmail: 1 });
registrationSchema.index({ firstName: 'text', lastName: 'text' });

module.exports = mongoose.model('Registration', registrationSchema);