const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema(
  {
    referenceId: { type: String, required: true, unique: true },
    type: {
      type: String,
      enum: ['contact', 'consultation', 'plan'],
      default: 'contact',
    },
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    serviceInterested: { type: String, default: 'Trademark Registration' },
    selectedPlan: { type: String, default: '' },
    brandName: { type: String, default: '', trim: true },
    message: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['New', 'In Review', 'Scheduled'],
      default: 'New',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Inquiry || mongoose.model('Inquiry', inquirySchema);

