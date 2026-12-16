const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    shortDescription: { type: String, required: true },
    detailedOverview: { type: String, required: true },
    iconKey: { type: String, required: true },
    timeline: { type: String, required: true },
    deliverables: [{ type: String }],
    documentsRequired: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const planSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    subtitle: { type: String, required: true },
    scopeNote: { type: String, required: true },
    price: { type: Number, required: true },
    formattedPrice: { type: String, required: true },
    govtFeesNote: { type: String, default: '+ Govt. Fees' },
    isPopular: { type: Boolean, default: false },
    badgeText: { type: String, default: '' },
    features: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Service = mongoose.models.Service || mongoose.model('Service', serviceSchema);
const Plan = mongoose.models.Plan || mongoose.model('Plan', planSchema);

module.exports = { Service, Plan };

