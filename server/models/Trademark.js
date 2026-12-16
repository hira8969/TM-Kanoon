const mongoose = require('mongoose');

const trademarkSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    normalizedName: { type: String, required: true, lowercase: true, index: true },
    tmClass: { type: Number, required: true },
    classDescription: { type: String, required: true },
    status: {
      type: String,
      enum: ['Registered', 'Published', 'Objected', 'Examined', 'Pending'],
      default: 'Registered',
    },
    applicationNumber: { type: String, required: true, unique: true },
    proprietor: { type: String, required: true },
    filingDate: { type: String, required: true },
  },
  { timestamps: true }
);

const searchLogSchema = new mongoose.Schema(
  {
    query: { type: String, required: true, trim: true },
    tmClass: { type: String, default: 'All Classes' },
    matchesCount: { type: Number, default: 0 },
    availabilityStatus: { type: String, required: true },
  },
  { timestamps: true }
);

const Trademark = mongoose.models.Trademark || mongoose.model('Trademark', trademarkSchema);
const SearchLog = mongoose.models.SearchLog || mongoose.model('SearchLog', searchLogSchema);

module.exports = { Trademark, SearchLog };

