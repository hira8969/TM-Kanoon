const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { Trademark, SearchLog } = require('../models/Trademark');
const Inquiry = require('../models/Inquiry');
const { Service, Plan } = require('../models/Catalog');
const { SEED_SERVICES, SEED_PLANS, SEED_TRADEMARKS } = require('../data/seedData');

const FALLBACK_FILE = path.join(__dirname, '..', 'data', 'runtime-store.json');

let isMongoConnected = false;

function readFallbackStore() {
  try {
    if (fs.existsSync(FALLBACK_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(FALLBACK_FILE, 'utf8'));
      return {
        services: parsed.services?.length ? parsed.services : SEED_SERVICES,
        plans: parsed.plans?.length ? parsed.plans : SEED_PLANS,
        trademarks: parsed.trademarks?.length ? parsed.trademarks : SEED_TRADEMARKS,
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
        searchLogs: Array.isArray(parsed.searchLogs) ? parsed.searchLogs : [],
      };
    }
  } catch (err) {
    console.warn('Re-initializing local store:', err.message);
  }
  const initial = {
    services: SEED_SERVICES,
    plans: SEED_PLANS,
    trademarks: SEED_TRADEMARKS,
    inquiries: [],
    searchLogs: [],
  };
  fs.writeFileSync(FALLBACK_FILE, JSON.stringify(initial, null, 2), 'utf8');
  return initial;
}

function writeFallbackStore(data) {
  fs.writeFileSync(FALLBACK_FILE, JSON.stringify(data, null, 2), 'utf8');
}

async function seedMongoIfNeeded() {
  const [serviceCount, planCount, tmCount] = await Promise.all([
    Service.countDocuments(),
    Plan.countDocuments(),
    Trademark.countDocuments(),
  ]);

  if (serviceCount === 0) {
    await Service.insertMany(SEED_SERVICES);
  }
  if (planCount === 0) {
    await Plan.insertMany(SEED_PLANS);
  }
  if (tmCount === 0) {
    await Trademark.insertMany(SEED_TRADEMARKS);
  }
}

async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tmkanoon';
  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    isMongoConnected = true;
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
    await seedMongoIfNeeded();
  } catch (err) {
    isMongoConnected = false;
    readFallbackStore();
    console.log(
      `MongoDB daemon not detected at ${uri} (${err.message}). Running with Mongoose schema-aligned persistent JSON store until MONGO_URI is online.`
    );
  }
}

const repository = {
  getMode() {
    return isMongoConnected ? 'mongodb' : 'persistent-json-fallback';
  },

  async getServices() {
    if (isMongoConnected) {
      return Service.find().sort({ order: 1 }).lean();
    }
    return readFallbackStore().services.sort((a, b) => a.order - b.order);
  },

  async getPlans() {
    if (isMongoConnected) {
      return Plan.find().sort({ order: 1 }).lean();
    }
    return readFallbackStore().plans.sort((a, b) => a.order - b.order);
  },

  async searchTrademarks(rawQuery, tmClassFilter) {
    const query = String(rawQuery || '').trim();
    const normalized = query.toLowerCase();
    const classNum = tmClassFilter && tmClassFilter !== 'All' ? Number(tmClassFilter) : null;

    let allMatches = [];
    if (isMongoConnected) {
      const escaped = normalized.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const tokens = normalized
        .split(/\s+/)
        .filter((t) => t.length >= 3)
        .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      const regexPattern = tokens.length ? `(${escaped}|${tokens.join('|')})` : escaped;
      const filter = {
        normalizedName: { $regex: regexPattern, $options: 'i' },
      };
      if (classNum) filter.tmClass = classNum;
      allMatches = await Trademark.find(filter).limit(8).lean();
    } else {
      const store = readFallbackStore();
      const tokens = normalized.split(/\s+/).filter((t) => t.length >= 3);
      allMatches = store.trademarks.filter((item) => {
        if (classNum && item.tmClass !== classNum) return false;
        if (
          item.normalizedName.includes(normalized) ||
          normalized.includes(item.normalizedName)
        ) {
          return true;
        }
        return tokens.some((tok) => item.normalizedName.includes(tok));
      });
    }

    const exactMatch = allMatches.find((m) => m.normalizedName === normalized);
    let availabilityStatus = 'Available';
    let riskLevel = 'Low Risk';
    let summary = `"${query}" appears distinctive with no direct conflicts found in our preliminary screening. Recommended for immediate TM-A filing.`;

    if (exactMatch) {
      availabilityStatus = 'Conflict Detected';
      riskLevel = 'High Risk';
      summary = `An identical mark "${exactMatch.name}" (App #${exactMatch.applicationNumber}, Class ${exactMatch.tmClass}) is already on record (${exactMatch.status}). Our attorneys can advise on alternative classes or distinctive prefixes.`;
    } else if (allMatches.length > 0) {
      availabilityStatus = 'Similar Marks Found';
      riskLevel = 'Moderate Risk';
      summary = `We found ${allMatches.length} phonetically or visually similar record(s). A legal distinctiveness review & device mark strategy is recommended before filing.`;
    }

    const logEntry = {
      query,
      tmClass: classNum ? `Class ${classNum}` : 'All Classes',
      matchesCount: allMatches.length,
      availabilityStatus,
      createdAt: new Date().toISOString(),
    };

    if (isMongoConnected) {
      await SearchLog.create(logEntry);
    } else {
      const store = readFallbackStore();
      store.searchLogs.unshift(logEntry);
      store.searchLogs = store.searchLogs.slice(0, 200);
      writeFallbackStore(store);
    }

    return {
      query,
      selectedClass: classNum ? `Class ${classNum}` : 'All Classes (1–45)',
      availabilityStatus,
      riskLevel,
      registrationProbability: exactMatch ? '25%' : allMatches.length > 0 ? '68%' : '94%',
      summary,
      matches: allMatches,
      checkedAt: new Date().toISOString(),
    };
  },

  async createInquiry(payload) {
    const referenceId = `TMK-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      referenceId,
      type: payload.type || 'contact',
      fullName: String(payload.fullName || '').trim(),
      email: String(payload.email || '').trim().toLowerCase(),
      phone: String(payload.phone || '').trim(),
      serviceInterested: payload.serviceInterested || 'Trademark Registration',
      selectedPlan: payload.selectedPlan || '',
      brandName: String(payload.brandName || '').trim(),
      message: String(payload.message || '').trim(),
      status: 'New',
    };

    if (isMongoConnected) {
      const doc = await Inquiry.create(record);
      return doc.toObject();
    }

    const store = readFallbackStore();
    const saved = {
      _id: `inq_${Date.now()}`,
      ...record,
      createdAt: new Date().toISOString(),
    };
    store.inquiries.unshift(saved);
    writeFallbackStore(store);
    return saved;
  },

  async getInquiries() {
    if (isMongoConnected) {
      return Inquiry.find().sort({ createdAt: -1 }).limit(50).lean();
    }
    return readFallbackStore().inquiries.slice(0, 50);
  },
};

module.exports = { connectDB, repository };

