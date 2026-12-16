const express = require('express');
const { repository } = require('../config/db');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    ok: true,
    service: 'TM Kanoon API',
    storageMode: repository.getMode(),
    timestamp: new Date().toISOString(),
  });
});

router.get('/services', async (req, res) => {
  try {
    const services = await repository.getServices();
    res.json({ ok: true, services });
  } catch (err) {
    res.status(500).json({ ok: false, error: 'Failed to fetch services.' });
  }
});

router.get('/plans', async (req, res) => {
  try {
    const plans = await repository.getPlans();
    res.json({ ok: true, plans });
  } catch (err) {
    res.status(500).json({ ok: false, error: 'Failed to fetch pricing plans.' });
  }
});

router.get('/stats', (req, res) => {
  res.json({
    ok: true,
    stats: [
      { value: '5,000+', label: 'Trademarks Filed', icon: 'document' },
      { value: '95%', label: 'Success Rate', icon: 'check' },
      { value: '500+', label: 'Businesses Served', icon: 'users' },
      { value: '10+ Years', displayHeadline: 'Years', label: 'of Industry Experience', icon: 'calendar' },
    ],
  });
});

const handleTrademarkSearch = async (req, res) => {
  try {
    const query = req.query.q || req.body?.query || '';
    const tmClass = req.query.tmClass || req.body?.tmClass || 'All';

    if (!String(query).trim() || String(query).trim().length < 2) {
      return res.status(400).json({
        ok: false,
        error: 'Please enter at least 2 characters for your brand or trademark search.',
      });
    }

    const report = await repository.searchTrademarks(query, tmClass);
    return res.json({ ok: true, report });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: 'Unable to run trademark search right now.',
    });
  }
};

router.get('/trademarks/search', handleTrademarkSearch);
router.post('/trademarks/search', handleTrademarkSearch);

router.post('/inquiries', async (req, res) => {
  try {
    const { fullName, email, phone, serviceInterested, selectedPlan, brandName, message, type } =
      req.body || {};

    if (!fullName || String(fullName).trim().length < 2) {
      return res.status(400).json({ ok: false, error: 'Please enter your full name.' });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(String(email).trim())) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    }
    const cleanPhone = String(phone || '').replace(/[^\d+]/g, '');
    if (cleanPhone.length < 8) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid phone number.' });
    }

    const inquiry = await repository.createInquiry({
      type,
      fullName,
      email,
      phone,
      serviceInterested,
      selectedPlan,
      brandName,
      message,
    });

    return res.status(201).json({
      ok: true,
      message:
        'Thank you for reaching out to TM Kanoon. Our trademark legal specialist will contact you shortly.',
      inquiry,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: 'Unable to submit your request at the moment. Please try again.',
    });
  }
});

router.get('/inquiries', async (req, res) => {
  try {
    const inquiries = await repository.getInquiries();
    res.json({ ok: true, count: inquiries.length, inquiries });
  } catch (err) {
    res.status(500).json({ ok: false, error: 'Failed to retrieve inquiries.' });
  }
});

module.exports = router;

