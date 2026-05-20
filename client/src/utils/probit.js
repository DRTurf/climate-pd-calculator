/** Client-side probit math — mirrors server/utils/probit.js for instant calculations */

export function normCDF(z) {
  if (z < -8) return 0;
  if (z > 8) return 1;
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
  return 0.5 * (1.0 + sign * y);
}

export function normInv(p) {
  if (p <= 0) return -8; if (p >= 1) return 8; if (p === 0.5) return 0;
  const a = [-3.969683028665376e+01,2.209460984245205e+02,-2.759285104469687e+02,1.383577518672690e+02,-3.066479806614716e+01,2.506628277459239e+00];
  const b = [-5.447609879822406e+01,1.615858368580409e+02,-1.556989798598866e+02,6.680131188771972e+01,-1.328068155288572e+01];
  const c = [-7.784894002430293e-03,-3.223964580411365e-01,-2.400758277161838e+00,-2.549732539343734e+00,4.374664141464968e+00,2.938163982698783e+00];
  const d = [7.784695709041462e-03,3.224671290700398e-01,2.445134137142996e+00,3.754408661907416e+00];
  const pLow = 0.02425, pHigh = 1 - pLow;
  let q, r;
  if (p < pLow) { q = Math.sqrt(-2*Math.log(p)); return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
  else if (p <= pHigh) { q = p-0.5; r = q*q; return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1); }
  else { q = Math.sqrt(-2*Math.log(1-p)); return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1); }
}

export function calculateCCSS({ p1, p2, p3, p4, w1=0.35, w2=0.25, w3=0.20, w4=0.20 }) {
  return (p1*w1 + p2*w2 + p3*w3 + (10-p4)*w4) * 10;
}

export function calculateClimatePD({ pdTTC, alphaR, ccss }) {
  const zOld = normInv(pdTTC);
  const deltaZ = alphaR * (ccss / 100);
  const zNew = zOld + deltaZ;
  const pdClimate = normCDF(zNew);
  const sf = pdClimate / pdTTC;
  return { zOld, deltaZ, zNew, pdClimate, sf, absDiff: pdClimate - pdTTC, relDiff: pdTTC > 0 ? (pdClimate - pdTTC) / pdTTC : 0 };
}

export function getRiskTier(ccss) {
  if (ccss >= 75) return 'Extreme';
  if (ccss >= 60) return 'High';
  if (ccss >= 55) return 'Mod-High';
  if (ccss >= 40) return 'Moderate';
  if (ccss >= 35) return 'Low-Mod';
  return 'Low';
}

export const RATINGS = [
  { rating: 'AAA', pdTTC: 0.0001, ebitda: 0.22, icr: 9.00, beta: 0.150, alpha: 0.02025 },
  { rating: 'AA',  pdTTC: 0.0003, ebitda: 0.18, icr: 6.50, beta: 0.254, alpha: 0.03429 },
  { rating: 'A',   pdTTC: 0.0008, ebitda: 0.14, icr: 4.00, beta: 0.530, alpha: 0.07155 },
  { rating: 'BBB', pdTTC: 0.002,  ebitda: 0.115,icr: 2.50, beta: 1.033, alpha: 0.13945 },
  { rating: 'BB',  pdTTC: 0.015,  ebitda: 0.095,icr: 1.75, beta: 1.786, alpha: 0.24111 },
  { rating: 'B',   pdTTC: 0.05,   ebitda: 0.075,icr: 1.25, beta: 3.168, alpha: 0.42768 },
  { rating: 'CCC', pdTTC: 0.15,   ebitda: 0.045,icr: 0.75, beta: 8.800, alpha: 1.18800 },
];

export const SECTORS = [
  { id:1,  category:'Energy & Extractives', sector:'Thermal Power (Coal)', nic:'35101', p1:10, p2:10, p3:6, p4:2 },
  { id:2,  category:'Energy & Extractives', sector:'Coal Mining', nic:'05100', p1:9, p2:10, p3:7, p4:2 },
  { id:3,  category:'Energy & Extractives', sector:'Oil & Gas E&P', nic:'06100', p1:9, p2:9, p3:7, p4:3 },
  { id:4,  category:'Energy & Extractives', sector:'Petroleum Refining', nic:'19201', p1:8, p2:8, p3:5, p4:4 },
  { id:5,  category:'Energy & Extractives', sector:'Natural Gas Distribution', nic:'35203', p1:6, p2:6, p3:5, p4:5 },
  { id:6,  category:'Energy & Extractives', sector:'Nuclear Power', nic:'35102', p1:3, p2:4, p3:5, p4:4 },
  { id:7,  category:'Heavy Industry', sector:'Steel & Iron', nic:'24101', p1:9, p2:8, p3:5, p4:3 },
  { id:8,  category:'Heavy Industry', sector:'Cement', nic:'23941', p1:9, p2:7, p3:5, p4:3 },
  { id:9,  category:'Heavy Industry', sector:'Aluminium', nic:'24201', p1:8, p2:7, p3:4, p4:3 },
  { id:10, category:'Heavy Industry', sector:'Copper & Zinc Smelting', nic:'24202', p1:7, p2:6, p3:4, p4:3 },
  { id:11, category:'Heavy Industry', sector:'Petrochemicals', nic:'20130', p1:8, p2:8, p3:4, p4:3 },
  { id:12, category:'Heavy Industry', sector:'Fertilisers & Agrochemicals', nic:'20120', p1:7, p2:6, p3:5, p4:4 },
  { id:13, category:'Heavy Industry', sector:'Chlor-Alkali & Specialty Chemicals', nic:'20110', p1:6, p2:5, p3:4, p4:4 },
  { id:14, category:'Heavy Industry', sector:'Glass Manufacturing', nic:'23101', p1:6, p2:5, p3:3, p4:4 },
  { id:15, category:'Heavy Industry', sector:'Ceramics & Refractories', nic:'23201', p1:6, p2:5, p3:4, p4:4 },
  { id:16, category:'Heavy Industry', sector:'Bricks & Building Materials', nic:'23901', p1:5, p2:4, p3:5, p4:3 },
  { id:17, category:'Manufacturing', sector:'Automobiles & Auto Ancillaries', nic:'29100', p1:5, p2:6, p3:3, p4:5 },
  { id:18, category:'Manufacturing', sector:'Textiles & Garments', nic:'13111', p1:4, p2:4, p3:5, p4:4 },
  { id:19, category:'Manufacturing', sector:'Leather & Footwear', nic:'15201', p1:3, p2:3, p3:5, p4:4 },
  { id:20, category:'Manufacturing', sector:'Pulp & Paper', nic:'17010', p1:5, p2:4, p3:6, p4:5 },
  { id:21, category:'Manufacturing', sector:'Rubber & Plastics', nic:'22110', p1:5, p2:5, p3:4, p4:4 },
  { id:22, category:'Manufacturing', sector:'Pharmaceuticals (API)', nic:'21001', p1:4, p2:3, p3:4, p4:6 },
  { id:23, category:'Manufacturing', sector:'Food & Beverage Processing', nic:'10101', p1:4, p2:3, p3:6, p4:5 },
  { id:24, category:'Manufacturing', sector:'Tobacco', nic:'12001', p1:3, p2:3, p3:4, p4:5 },
  { id:25, category:'Manufacturing', sector:'Paints & Coatings', nic:'20221', p1:5, p2:4, p3:3, p4:5 },
  { id:26, category:'Manufacturing', sector:'Dyes & Pigments', nic:'20222', p1:5, p2:4, p3:3, p4:4 },
  { id:27, category:'Infrastructure & Built Environment', sector:'Real Estate & Construction', nic:'41001', p1:4, p2:4, p3:7, p4:4 },
  { id:28, category:'Infrastructure & Built Environment', sector:'Roads & Highways', nic:'42110', p1:3, p2:3, p3:7, p4:3 },
  { id:29, category:'Infrastructure & Built Environment', sector:'Railways', nic:'49100', p1:3, p2:3, p3:5, p4:5 },
  { id:30, category:'Infrastructure & Built Environment', sector:'Airports & Aviation Infra', nic:'52231', p1:4, p2:5, p3:6, p4:4 },
  { id:31, category:'Infrastructure & Built Environment', sector:'Ports & Coastal Infra', nic:'52221', p1:3, p2:3, p3:9, p4:3 },
  { id:32, category:'Infrastructure & Built Environment', sector:'Urban Water & Sanitation', nic:'36001', p1:3, p2:2, p3:7, p4:4 },
  { id:33, category:'Infrastructure & Built Environment', sector:'Electricity T&D', nic:'35301', p1:4, p2:4, p3:7, p4:4 },
  { id:34, category:'Agriculture & Land Use', sector:'Crop Farming & Agribusiness', nic:'01110', p1:4, p2:3, p3:9, p4:3 },
  { id:35, category:'Agriculture & Land Use', sector:'Dairy & Livestock', nic:'01410', p1:5, p2:4, p3:8, p4:3 },
  { id:36, category:'Agriculture & Land Use', sector:'Fisheries & Aquaculture', nic:'03110', p1:3, p2:3, p3:9, p4:2 },
  { id:37, category:'Agriculture & Land Use', sector:'Forestry & Timber', nic:'02100', p1:3, p2:2, p3:8, p4:4 },
  { id:38, category:'Agriculture & Land Use', sector:'Plantation Crops', nic:'01271', p1:3, p2:3, p3:9, p4:3 },
  { id:39, category:'Agriculture & Land Use', sector:'Sugar & Ethanol', nic:'10721', p1:5, p2:4, p3:8, p4:4 },
  { id:40, category:'Transport & Logistics', sector:'Aviation (Airlines)', nic:'51101', p1:8, p2:8, p3:5, p4:3 },
  { id:41, category:'Transport & Logistics', sector:'Shipping & Maritime', nic:'50111', p1:7, p2:7, p3:6, p4:3 },
  { id:42, category:'Transport & Logistics', sector:'Road Freight & Trucking', nic:'49231', p1:6, p2:6, p3:5, p4:4 },
  { id:43, category:'Transport & Logistics', sector:'Cold Chain & Warehousing', nic:'52101', p1:4, p2:3, p3:5, p4:5 },
];

export const DEFAULT_WEIGHTS = { w1: 0.35, w2: 0.25, w3: 0.20, w4: 0.20 };
