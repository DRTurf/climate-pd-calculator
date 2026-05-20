/**
 * All 43 Indian sectors with climate sensitivity pillar scores
 * Source: Climate_Adjusted_PD_Methodology_India_FINAL_v2.docx (Section 5)
 * Classification: MoSPI NIC 2008
 */

const sectors = [
  // ENERGY & EXTRACTIVES
  { id: 1,  category: 'Energy & Extractives',              sector: 'Thermal Power (Coal)',              nic: '35101', p1: 10, p2: 10, p3: 6, p4: 2 },
  { id: 2,  category: 'Energy & Extractives',              sector: 'Coal Mining',                       nic: '05100', p1: 9,  p2: 10, p3: 7, p4: 2 },
  { id: 3,  category: 'Energy & Extractives',              sector: 'Oil & Gas E&P',                     nic: '06100', p1: 9,  p2: 9,  p3: 7, p4: 3 },
  { id: 4,  category: 'Energy & Extractives',              sector: 'Petroleum Refining',                nic: '19201', p1: 8,  p2: 8,  p3: 5, p4: 4 },
  { id: 5,  category: 'Energy & Extractives',              sector: 'Natural Gas Distribution',          nic: '35203', p1: 6,  p2: 6,  p3: 5, p4: 5 },
  { id: 6,  category: 'Energy & Extractives',              sector: 'Nuclear Power',                     nic: '35102', p1: 3,  p2: 4,  p3: 5, p4: 4 },
  // HEAVY INDUSTRY
  { id: 7,  category: 'Heavy Industry',                    sector: 'Steel & Iron',                      nic: '24101', p1: 9,  p2: 8,  p3: 5, p4: 3 },
  { id: 8,  category: 'Heavy Industry',                    sector: 'Cement',                            nic: '23941', p1: 9,  p2: 7,  p3: 5, p4: 3 },
  { id: 9,  category: 'Heavy Industry',                    sector: 'Aluminium',                         nic: '24201', p1: 8,  p2: 7,  p3: 4, p4: 3 },
  { id: 10, category: 'Heavy Industry',                    sector: 'Copper & Zinc Smelting',            nic: '24202', p1: 7,  p2: 6,  p3: 4, p4: 3 },
  { id: 11, category: 'Heavy Industry',                    sector: 'Petrochemicals',                    nic: '20130', p1: 8,  p2: 8,  p3: 4, p4: 3 },
  { id: 12, category: 'Heavy Industry',                    sector: 'Fertilisers & Agrochemicals',       nic: '20120', p1: 7,  p2: 6,  p3: 5, p4: 4 },
  { id: 13, category: 'Heavy Industry',                    sector: 'Chlor-Alkali & Specialty Chemicals',nic: '20110', p1: 6,  p2: 5,  p3: 4, p4: 4 },
  { id: 14, category: 'Heavy Industry',                    sector: 'Glass Manufacturing',               nic: '23101', p1: 6,  p2: 5,  p3: 3, p4: 4 },
  { id: 15, category: 'Heavy Industry',                    sector: 'Ceramics & Refractories',           nic: '23201', p1: 6,  p2: 5,  p3: 4, p4: 4 },
  { id: 16, category: 'Heavy Industry',                    sector: 'Bricks & Building Materials',       nic: '23901', p1: 5,  p2: 4,  p3: 5, p4: 3 },
  // MANUFACTURING
  { id: 17, category: 'Manufacturing',                     sector: 'Automobiles & Auto Ancillaries',    nic: '29100', p1: 5,  p2: 6,  p3: 3, p4: 5 },
  { id: 18, category: 'Manufacturing',                     sector: 'Textiles & Garments',               nic: '13111', p1: 4,  p2: 4,  p3: 5, p4: 4 },
  { id: 19, category: 'Manufacturing',                     sector: 'Leather & Footwear',                nic: '15201', p1: 3,  p2: 3,  p3: 5, p4: 4 },
  { id: 20, category: 'Manufacturing',                     sector: 'Pulp & Paper',                      nic: '17010', p1: 5,  p2: 4,  p3: 6, p4: 5 },
  { id: 21, category: 'Manufacturing',                     sector: 'Rubber & Plastics',                 nic: '22110', p1: 5,  p2: 5,  p3: 4, p4: 4 },
  { id: 22, category: 'Manufacturing',                     sector: 'Pharmaceuticals (API)',              nic: '21001', p1: 4,  p2: 3,  p3: 4, p4: 6 },
  { id: 23, category: 'Manufacturing',                     sector: 'Food & Beverage Processing',        nic: '10101', p1: 4,  p2: 3,  p3: 6, p4: 5 },
  { id: 24, category: 'Manufacturing',                     sector: 'Tobacco',                           nic: '12001', p1: 3,  p2: 3,  p3: 4, p4: 5 },
  { id: 25, category: 'Manufacturing',                     sector: 'Paints & Coatings',                 nic: '20221', p1: 5,  p2: 4,  p3: 3, p4: 5 },
  { id: 26, category: 'Manufacturing',                     sector: 'Dyes & Pigments',                   nic: '20222', p1: 5,  p2: 4,  p3: 3, p4: 4 },
  // INFRASTRUCTURE & BUILT ENVIRONMENT
  { id: 27, category: 'Infrastructure & Built Environment', sector: 'Real Estate & Construction',       nic: '41001', p1: 4,  p2: 4,  p3: 7, p4: 4 },
  { id: 28, category: 'Infrastructure & Built Environment', sector: 'Roads & Highways',                 nic: '42110', p1: 3,  p2: 3,  p3: 7, p4: 3 },
  { id: 29, category: 'Infrastructure & Built Environment', sector: 'Railways',                         nic: '49100', p1: 3,  p2: 3,  p3: 5, p4: 5 },
  { id: 30, category: 'Infrastructure & Built Environment', sector: 'Airports & Aviation Infra',        nic: '52231', p1: 4,  p2: 5,  p3: 6, p4: 4 },
  { id: 31, category: 'Infrastructure & Built Environment', sector: 'Ports & Coastal Infra',            nic: '52221', p1: 3,  p2: 3,  p3: 9, p4: 3 },
  { id: 32, category: 'Infrastructure & Built Environment', sector: 'Urban Water & Sanitation',         nic: '36001', p1: 3,  p2: 2,  p3: 7, p4: 4 },
  { id: 33, category: 'Infrastructure & Built Environment', sector: 'Electricity T&D',                  nic: '35301', p1: 4,  p2: 4,  p3: 7, p4: 4 },
  // AGRICULTURE & LAND USE
  { id: 34, category: 'Agriculture & Land Use',            sector: 'Crop Farming & Agribusiness',       nic: '01110', p1: 4,  p2: 3,  p3: 9, p4: 3 },
  { id: 35, category: 'Agriculture & Land Use',            sector: 'Dairy & Livestock',                 nic: '01410', p1: 5,  p2: 4,  p3: 8, p4: 3 },
  { id: 36, category: 'Agriculture & Land Use',            sector: 'Fisheries & Aquaculture',           nic: '03110', p1: 3,  p2: 3,  p3: 9, p4: 2 },
  { id: 37, category: 'Agriculture & Land Use',            sector: 'Forestry & Timber',                 nic: '02100', p1: 3,  p2: 2,  p3: 8, p4: 4 },
  { id: 38, category: 'Agriculture & Land Use',            sector: 'Plantation Crops',                  nic: '01271', p1: 3,  p2: 3,  p3: 9, p4: 3 },
  { id: 39, category: 'Agriculture & Land Use',            sector: 'Sugar & Ethanol',                   nic: '10721', p1: 5,  p2: 4,  p3: 8, p4: 4 },
  // TRANSPORT & LOGISTICS
  { id: 40, category: 'Transport & Logistics',             sector: 'Aviation (Airlines)',                nic: '51101', p1: 8,  p2: 8,  p3: 5, p4: 3 },
  { id: 41, category: 'Transport & Logistics',             sector: 'Shipping & Maritime',               nic: '50111', p1: 7,  p2: 7,  p3: 6, p4: 3 },
  { id: 42, category: 'Transport & Logistics',             sector: 'Road Freight & Trucking',           nic: '49231', p1: 6,  p2: 6,  p3: 5, p4: 4 },
  { id: 43, category: 'Transport & Logistics',             sector: 'Cold Chain & Warehousing',          nic: '52101', p1: 4,  p2: 3,  p3: 5, p4: 5 },
];

function getSectorById(id) {
  return sectors.find(s => s.id === id) || null;
}

function getSectorsByCategory(category) {
  return sectors.filter(s => s.category === category);
}

function getCategories() {
  return [...new Set(sectors.map(s => s.category))];
}

module.exports = { sectors, getSectorById, getSectorsByCategory, getCategories };
