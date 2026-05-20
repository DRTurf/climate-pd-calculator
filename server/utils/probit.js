/**
 * Probit utility functions — pure JavaScript
 * Φ (standard normal CDF) and Φ⁻¹ (inverse / probit)
 * Source: Abramowitz & Stegun approximation, accurate to ~10⁻⁷
 */

// Standard Normal CDF — Φ(z)
function normCDF(z) {
  if (z < -8) return 0;
  if (z > 8) return 1;

  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;

  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);

  return 0.5 * (1.0 + sign * y);
}

// Inverse Standard Normal (Probit) — Φ⁻¹(p)
// Rational approximation by Peter Acklam
function normInv(p) {
  if (p <= 0) return -8;
  if (p >= 1) return 8;
  if (p === 0.5) return 0;

  const a = [
    -3.969683028665376e+01, 2.209460984245205e+02,
    -2.759285104469687e+02, 1.383577518672690e+02,
    -3.066479806614716e+01, 2.506628277459239e+00
  ];
  const b = [
    -5.447609879822406e+01, 1.615858368580409e+02,
    -1.556989798598866e+02, 6.680131188771972e+01,
    -1.328068155288572e+01
  ];
  const c = [
    -7.784894002430293e-03, -3.223964580411365e-01,
    -2.400758277161838e+00, -2.549732539343734e+00,
    4.374664141464968e+00, 2.938163982698783e+00
  ];
  const d = [
    7.784695709041462e-03, 3.224671290700398e-01,
    2.445134137142996e+00, 3.754408661907416e+00
  ];

  const pLow = 0.02425;
  const pHigh = 1 - pLow;
  let q, r;

  if (p < pLow) {
    q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
           ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  } else if (p <= pHigh) {
    q = p - 0.5;
    r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
           (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  } else {
    q = Math.sqrt(-2 * Math.log(1 - p));
    return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
            ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
}

/**
 * Calculate Climate-Adjusted PD
 * Core formula: PD_C = Φ[ Φ⁻¹(PD_TTC) + α(r) × (CCSS / 100) ]
 */
function calculateClimatePD({ pdTTC, alphaR, ccss }) {
  const zOld = normInv(pdTTC);
  const deltaZ = alphaR * (ccss / 100);
  const zNew = zOld + deltaZ;
  const pdClimate = normCDF(zNew);
  const sf = pdClimate / pdTTC;
  const absDiff = pdClimate - pdTTC;
  const relDiff = pdTTC > 0 ? absDiff / pdTTC : 0;

  return { zOld, deltaZ, zNew, pdClimate, sf, absDiff, relDiff };
}

/**
 * Calculate CCSS from pillar scores and weights
 * CCSS = (P1×w1 + P2×w2 + P3×w3 + (10−P4)×w4) × 10
 */
function calculateCCSS({ p1, p2, p3, p4, w1 = 0.35, w2 = 0.25, w3 = 0.20, w4 = 0.20 }) {
  return (p1 * w1 + p2 * w2 + p3 * w3 + (10 - p4) * w4) * 10;
}

/**
 * Get risk tier from CCSS
 */
function getRiskTier(ccss) {
  if (ccss >= 75) return 'Extreme';
  if (ccss >= 60) return 'High';
  if (ccss >= 55) return 'Mod-High';
  if (ccss >= 40) return 'Moderate';
  if (ccss >= 35) return 'Low-Mod';
  return 'Low';
}

module.exports = { normCDF, normInv, calculateClimatePD, calculateCCSS, getRiskTier };
