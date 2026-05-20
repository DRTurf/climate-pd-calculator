/**
 * Rating parameters — CRISIL-Derived Rating-Differentiated α(r)
 * Source: CRISIL Rating Criteria for Indian Corporates (crisil.com/ratings/criteria)
 *         Merton, R.C. (1974); UNEP FI 'Bridging Climate and Credit Risk' (2020)
 */

const ALPHA_BASE = 0.135; // India CCTS base, calibrated to Rs 800-1000/tCO2e

const ratings = [
  { rating: 'AAA', pdTTC: 0.0001, ebitda: 0.22, icr: 9.00, beta: 0.150, alpha: 0.02025 },
  { rating: 'AA',  pdTTC: 0.0003, ebitda: 0.18, icr: 6.50, beta: 0.254, alpha: 0.03429 },
  { rating: 'A',   pdTTC: 0.0008, ebitda: 0.14, icr: 4.00, beta: 0.530, alpha: 0.07155 },
  { rating: 'BBB', pdTTC: 0.0020, ebitda: 0.115,icr: 2.50, beta: 1.033, alpha: 0.13945 },
  { rating: 'BB',  pdTTC: 0.0150, ebitda: 0.095,icr: 1.75, beta: 1.786, alpha: 0.24111 },
  { rating: 'B',   pdTTC: 0.0500, ebitda: 0.075,icr: 1.25, beta: 3.168, alpha: 0.42768 },
  { rating: 'CCC', pdTTC: 0.1500, ebitda: 0.045,icr: 0.75, beta: 8.800, alpha: 1.18800 },
];

function getRatingData(ratingName) {
  return ratings.find(r => r.rating === ratingName) || null;
}

module.exports = { ALPHA_BASE, ratings, getRatingData };
