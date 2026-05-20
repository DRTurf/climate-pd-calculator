const mongoose = require('mongoose');

const calculationSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  sectorId: { type: Number, required: true },
  sectorName: { type: String, required: true },
  category: { type: String, required: true },
  rating: { type: String, required: true },
  // Inputs
  p1: Number, p2: Number, p3: Number, p4: Number,
  w1: Number, w2: Number, w3: Number, w4: Number,
  pdTTC: Number,
  // Outputs
  ccss: Number,
  alphaR: Number,
  zOld: Number,
  deltaZ: Number,
  zNew: Number,
  pdClimate: Number,
  sf: Number,
  absDiff: Number,
  relDiff: Number,
  riskTier: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Calculation', calculationSchema);
