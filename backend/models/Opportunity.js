const mongoose = require('mongoose');

const opportunitySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  category: {
    type: String,
    enum: ['internship', 'hackathon', 'campus_recruitment', 'scholarship', 'workshop'],
    required: true
  },
  conductedBy: { type: String },
  mode: { type: String, enum: ['online', 'offline', 'hybrid', ''], default: 'online' },
  place: { type: String },
  registrationStartDate: { type: Date, required: true },
  deadline: { type: Date, required: true },
  eligibilityCriteria: { type: String },
  registrationLink: { type: String },
  registeredCount: { type: Number, default: 0 },
  details: { type: mongoose.Schema.Types.Mixed, default: {} },
  isActive: { type: Boolean, default: true },
  reminderSent: { type: Boolean, default: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true, strict: false });

// delete cached model to avoid OverwriteModelError on hot reload
delete mongoose.connection.models['Opportunity'];

module.exports = mongoose.model('Opportunity', opportunitySchema);
