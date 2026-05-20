const express = require('express');
const router = express.Router();
const { sectors, getSectorById, getCategories } = require('../data/sectors');
const { ratings, getRatingData } = require('../data/ratings');
const { calculateClimatePD, calculateCCSS, getRiskTier } = require('../utils/probit');

// GET /api/sectors — all 43 sectors grouped by category
router.get('/sectors', (req, res) => {
  const categories = getCategories();
  const grouped = categories.map(cat => ({
    category: cat,
    sectors: sectors.filter(s => s.category === cat),
  }));
  res.json(grouped);
});

// GET /api/ratings — all 7 rating tiers with parameters
router.get('/ratings', (req, res) => {
  res.json(ratings);
});

// POST /api/calculate — main calculation endpoint
router.post('/calculate', (req, res) => {
  try {
    const {
      companyName = 'Unnamed',
      sectorId,
      rating,
      pdTTCOverride,
      p1Override, p2Override, p3Override, p4Override,
      w1Override, w2Override, w3Override, w4Override,
    } = req.body;

    // Validate sector
    const sectorData = getSectorById(Number(sectorId));
    if (!sectorData) {
      return res.status(400).json({ error: 'Invalid sector ID. Must be 1-43.' });
    }

    // Validate rating
    const ratingData = getRatingData(rating);
    if (!ratingData) {
      return res.status(400).json({ error: 'Invalid rating. Must be AAA, AA, A, BBB, BB, B, or CCC.' });
    }

    // Use overrides or defaults
    const p1 = p1Override != null ? Number(p1Override) : sectorData.p1;
    const p2 = p2Override != null ? Number(p2Override) : sectorData.p2;
    const p3 = p3Override != null ? Number(p3Override) : sectorData.p3;
    const p4 = p4Override != null ? Number(p4Override) : sectorData.p4;
    const w1 = w1Override != null ? Number(w1Override) : 0.35;
    const w2 = w2Override != null ? Number(w2Override) : 0.25;
    const w3 = w3Override != null ? Number(w3Override) : 0.20;
    const w4 = w4Override != null ? Number(w4Override) : 0.20;
    const pdTTC = pdTTCOverride != null ? Number(pdTTCOverride) : ratingData.pdTTC;

    // Calculate CCSS
    const ccss = calculateCCSS({ p1, p2, p3, p4, w1, w2, w3, w4 });

    // Get alpha(r)
    const alphaR = ratingData.alpha;

    // Calculate Climate PD
    const result = calculateClimatePD({ pdTTC: pdTTC, alphaR, ccss });
    const riskTier = getRiskTier(ccss);

    const output = {
      // Input echo
      companyName,
      sector: sectorData.sector,
      category: sectorData.category,
      nic: sectorData.nic,
      rating: ratingData.rating,
      // Pillar inputs used
      pillars: {
        p1, p2, p3, p4,
        p1Default: sectorData.p1, p2Default: sectorData.p2,
        p3Default: sectorData.p3, p4Default: sectorData.p4,
        p1Overridden: p1Override != null, p2Overridden: p2Override != null,
        p3Overridden: p3Override != null, p4Overridden: p4Override != null,
      },
      weights: {
        w1, w2, w3, w4,
        w1Default: 0.35, w2Default: 0.25, w3Default: 0.20, w4Default: 0.20,
        w1Overridden: w1Override != null, w2Overridden: w2Override != null,
        w3Overridden: w3Override != null, w4Overridden: w4Override != null,
      },
      // Rating parameters
      ratingParams: {
        pdTTC,
        pdTTCDefault: ratingData.pdTTC,
        pdTTCOverridden: pdTTCOverride != null,
        ebitda: ratingData.ebitda,
        icr: ratingData.icr,
        beta: ratingData.beta,
        alphaR: ratingData.alpha,
      },
      // Results
      ccss: Math.round(ccss * 10) / 10,
      riskTier,
      zOld: Math.round(result.zOld * 10000) / 10000,
      deltaZ: Math.round(result.deltaZ * 10000) / 10000,
      zNew: Math.round(result.zNew * 10000) / 10000,
      pdClimate: result.pdClimate,
      scalingFactor: Math.round(result.sf * 1000) / 1000,
      absDiff: result.absDiff,
      relDiff: result.relDiff,
    };

    // Save to MongoDB if connected
    saveToHistory(output).catch(() => {});

    res.json(output);
  } catch (err) {
    res.status(500).json({ error: 'Calculation failed: ' + err.message });
  }
});

// GET /api/history — recent calculations
router.get('/history', async (req, res) => {
  try {
    const Calculation = require('../models/Calculation');
    const history = await Calculation.find().sort({ createdAt: -1 }).limit(50).lean();
    res.json(history);
  } catch {
    res.json([]);
  }
});

async function saveToHistory(data) {
  try {
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) return;
    const Calculation = require('../models/Calculation');
    await Calculation.create({
      companyName: data.companyName,
      sectorId: data.sectorId,
      sectorName: data.sector,
      category: data.category,
      rating: data.rating,
      p1: data.pillars.p1, p2: data.pillars.p2,
      p3: data.pillars.p3, p4: data.pillars.p4,
      w1: data.weights.w1, w2: data.weights.w2,
      w3: data.weights.w3, w4: data.weights.w4,
      pdTTC: data.ratingParams.pdTTC,
      ccss: data.ccss, alphaR: data.ratingParams.alphaR,
      zOld: data.zOld, deltaZ: data.deltaZ, zNew: data.zNew,
      pdClimate: data.pdClimate, sf: data.scalingFactor,
      absDiff: data.absDiff, relDiff: data.relDiff,
      riskTier: data.riskTier,
    });
  } catch {}
}

module.exports = router;
