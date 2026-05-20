/**
 * Indian company database for vector search / fuzzy autocomplete
 * Maps companies to their sector IDs for auto-fill
 */

export const COMPANIES = [
  // ENERGY & EXTRACTIVES
  { name: 'NTPC Ltd', sector: 1, aliases: ['ntpc', 'national thermal power'] },
  { name: 'Adani Power Ltd', sector: 1, aliases: ['adani power'] },
  { name: 'Tata Power Company Ltd', sector: 1, aliases: ['tata power'] },
  { name: 'JSW Energy Ltd', sector: 1, aliases: ['jsw energy'] },
  { name: 'CESC Ltd', sector: 1, aliases: ['cesc', 'calcutta electric'] },
  { name: 'NHPC Ltd', sector: 6, aliases: ['nhpc', 'national hydroelectric'] },
  { name: 'Coal India Ltd', sector: 2, aliases: ['coal india', 'cil'] },
  { name: 'Singareni Collieries', sector: 2, aliases: ['singareni', 'sccl'] },
  { name: 'ONGC Ltd', sector: 3, aliases: ['ongc', 'oil and natural gas'] },
  { name: 'Oil India Ltd', sector: 3, aliases: ['oil india', 'oil'] },
  { name: 'Vedanta Ltd (Oil & Gas)', sector: 3, aliases: ['vedanta oil', 'cairn india', 'cairn'] },
  { name: 'Reliance Industries Ltd', sector: 4, aliases: ['reliance', 'ril', 'reliance industries'] },
  { name: 'Indian Oil Corporation', sector: 4, aliases: ['iocl', 'indian oil', 'ioc'] },
  { name: 'Bharat Petroleum', sector: 4, aliases: ['bpcl', 'bharat petroleum'] },
  { name: 'Hindustan Petroleum', sector: 4, aliases: ['hpcl', 'hindustan petroleum'] },
  { name: 'Chennai Petroleum', sector: 4, aliases: ['cpcl', 'chennai petroleum'] },
  { name: 'Mangalore Refinery', sector: 4, aliases: ['mrpl', 'mangalore refinery'] },
  { name: 'GAIL (India) Ltd', sector: 5, aliases: ['gail', 'gas authority'] },
  { name: 'Indraprastha Gas Ltd', sector: 5, aliases: ['igl', 'indraprastha gas'] },
  { name: 'Mahanagar Gas Ltd', sector: 5, aliases: ['mgl', 'mahanagar gas'] },
  { name: 'Gujarat Gas Ltd', sector: 5, aliases: ['gujarat gas'] },
  { name: 'Petronet LNG Ltd', sector: 5, aliases: ['petronet', 'petronet lng'] },
  { name: 'Nuclear Power Corporation', sector: 6, aliases: ['npcil', 'nuclear power'] },
  // HEAVY INDUSTRY
  { name: 'JSW Steel Ltd', sector: 7, aliases: ['jsw steel', 'jsw'] },
  { name: 'Tata Steel Ltd', sector: 7, aliases: ['tata steel', 'tisco'] },
  { name: 'Steel Authority of India', sector: 7, aliases: ['sail', 'steel authority'] },
  { name: 'Jindal Steel & Power', sector: 7, aliases: ['jspl', 'jindal steel'] },
  { name: 'NMDC Steel Ltd', sector: 7, aliases: ['nmdc steel', 'nmdc'] },
  { name: 'Rashtriya Ispat Nigam', sector: 7, aliases: ['rinl', 'vizag steel'] },
  { name: 'UltraTech Cement Ltd', sector: 8, aliases: ['ultratech', 'ultratech cement'] },
  { name: 'Ambuja Cements Ltd', sector: 8, aliases: ['ambuja', 'ambuja cements'] },
  { name: 'ACC Ltd', sector: 8, aliases: ['acc', 'associated cement'] },
  { name: 'Shree Cement Ltd', sector: 8, aliases: ['shree cement'] },
  { name: 'Dalmia Bharat Ltd', sector: 8, aliases: ['dalmia', 'dalmia bharat', 'dalmia cement'] },
  { name: 'JK Cement Ltd', sector: 8, aliases: ['jk cement'] },
  { name: 'Ramco Cements Ltd', sector: 8, aliases: ['ramco', 'ramco cements'] },
  { name: 'Hindalco Industries Ltd', sector: 9, aliases: ['hindalco', 'hindalco industries'] },
  { name: 'National Aluminium Co', sector: 9, aliases: ['nalco', 'national aluminium'] },
  { name: 'Vedanta Ltd (Aluminium)', sector: 9, aliases: ['vedanta aluminium'] },
  { name: 'Hindustan Zinc Ltd', sector: 10, aliases: ['hindustan zinc', 'hzl'] },
  { name: 'Hindustan Copper Ltd', sector: 10, aliases: ['hindustan copper', 'hcl copper'] },
  { name: 'Haldia Petrochemicals', sector: 11, aliases: ['haldia petrochem'] },
  { name: 'IOCL Petrochemicals', sector: 11, aliases: ['iocl petrochem'] },
  { name: 'Deepak Nitrite Ltd', sector: 11, aliases: ['deepak nitrite'] },
  { name: 'Gujarat Narmada Fertilizers', sector: 12, aliases: ['gnfc', 'gujarat narmada'] },
  { name: 'Coromandel International', sector: 12, aliases: ['coromandel', 'coromandel international'] },
  { name: 'Chambal Fertilisers', sector: 12, aliases: ['chambal', 'chambal fertilisers'] },
  { name: 'National Fertilizers Ltd', sector: 12, aliases: ['nfl', 'national fertilizers'] },
  { name: 'UPL Ltd', sector: 12, aliases: ['upl', 'united phosphorus'] },
  { name: 'PI Industries Ltd', sector: 12, aliases: ['pi industries'] },
  { name: 'Tata Chemicals Ltd', sector: 13, aliases: ['tata chemicals'] },
  { name: 'SRF Ltd', sector: 13, aliases: ['srf'] },
  { name: 'Aarti Industries Ltd', sector: 13, aliases: ['aarti industries'] },
  { name: 'Gujarat Fluorochemicals', sector: 13, aliases: ['gfl', 'gujarat fluoro'] },
  { name: 'Asahi India Glass Ltd', sector: 14, aliases: ['asahi glass', 'aig'] },
  { name: 'Saint-Gobain India', sector: 14, aliases: ['saint gobain'] },
  { name: 'Borosil Ltd', sector: 14, aliases: ['borosil'] },
  { name: 'CUMI (Carborundum Universal)', sector: 15, aliases: ['cumi', 'carborundum'] },
  { name: 'Orient Refractories', sector: 15, aliases: ['orient refractories'] },
  { name: 'RHI Magnesita India', sector: 15, aliases: ['rhi magnesita'] },
  // MANUFACTURING
  { name: 'Maruti Suzuki India', sector: 17, aliases: ['maruti', 'maruti suzuki'] },
  { name: 'Tata Motors Ltd', sector: 17, aliases: ['tata motors', 'tatamotors'] },
  { name: 'Mahindra & Mahindra Ltd', sector: 17, aliases: ['mahindra', 'm&m'] },
  { name: 'Bajaj Auto Ltd', sector: 17, aliases: ['bajaj auto'] },
  { name: 'Hero MotoCorp Ltd', sector: 17, aliases: ['hero', 'hero motocorp'] },
  { name: 'Ashok Leyland Ltd', sector: 17, aliases: ['ashok leyland'] },
  { name: 'Eicher Motors Ltd', sector: 17, aliases: ['eicher', 'royal enfield'] },
  { name: 'TVS Motor Company', sector: 17, aliases: ['tvs', 'tvs motor'] },
  { name: 'Motherson Sumi Systems', sector: 17, aliases: ['motherson', 'samvardhana'] },
  { name: 'Bosch Ltd', sector: 17, aliases: ['bosch'] },
  { name: 'MRF Ltd', sector: 21, aliases: ['mrf', 'madras rubber'] },
  { name: 'Apollo Tyres Ltd', sector: 21, aliases: ['apollo tyres'] },
  { name: 'CEAT Ltd', sector: 21, aliases: ['ceat'] },
  { name: 'Raymond Ltd', sector: 18, aliases: ['raymond'] },
  { name: 'Arvind Ltd', sector: 18, aliases: ['arvind'] },
  { name: 'Page Industries Ltd', sector: 18, aliases: ['page industries', 'jockey india'] },
  { name: 'Welspun India Ltd', sector: 18, aliases: ['welspun'] },
  { name: 'Vardhman Textiles', sector: 18, aliases: ['vardhman'] },
  { name: 'Bata India Ltd', sector: 19, aliases: ['bata', 'bata india'] },
  { name: 'Relaxo Footwears', sector: 19, aliases: ['relaxo'] },
  { name: 'JK Paper Ltd', sector: 20, aliases: ['jk paper'] },
  { name: 'West Coast Paper Mills', sector: 20, aliases: ['west coast paper'] },
  { name: 'ITC Ltd (Paper)', sector: 20, aliases: ['itc paper'] },
  { name: 'Sun Pharmaceutical', sector: 22, aliases: ['sun pharma', 'sun pharmaceutical'] },
  { name: 'Dr Reddys Laboratories', sector: 22, aliases: ['dr reddys', 'drl'] },
  { name: 'Cipla Ltd', sector: 22, aliases: ['cipla'] },
  { name: 'Lupin Ltd', sector: 22, aliases: ['lupin'] },
  { name: 'Aurobindo Pharma Ltd', sector: 22, aliases: ['aurobindo'] },
  { name: 'Divis Laboratories', sector: 22, aliases: ['divis', 'divi labs'] },
  { name: 'Biocon Ltd', sector: 22, aliases: ['biocon'] },
  { name: 'Torrent Pharmaceuticals', sector: 22, aliases: ['torrent pharma'] },
  { name: 'Nestle India Ltd', sector: 23, aliases: ['nestle', 'nestle india'] },
  { name: 'Britannia Industries', sector: 23, aliases: ['britannia'] },
  { name: 'ITC Ltd', sector: 24, aliases: ['itc'] },
  { name: 'Hindustan Unilever', sector: 23, aliases: ['hul', 'hindustan unilever'] },
  { name: 'Marico Ltd', sector: 23, aliases: ['marico'] },
  { name: 'Dabur India Ltd', sector: 23, aliases: ['dabur'] },
  { name: 'Godrej Consumer Products', sector: 23, aliases: ['gcpl', 'godrej consumer'] },
  { name: 'Tata Consumer Products', sector: 23, aliases: ['tata consumer', 'tata global'] },
  { name: 'VST Industries', sector: 24, aliases: ['vst industries'] },
  { name: 'Godfrey Phillips', sector: 24, aliases: ['godfrey phillips'] },
  { name: 'Asian Paints Ltd', sector: 25, aliases: ['asian paints'] },
  { name: 'Berger Paints India', sector: 25, aliases: ['berger paints'] },
  { name: 'Kansai Nerolac Paints', sector: 25, aliases: ['kansai nerolac', 'nerolac'] },
  { name: 'Akzo Nobel India', sector: 25, aliases: ['akzo nobel'] },
  { name: 'Atul Ltd', sector: 26, aliases: ['atul'] },
  { name: 'Sudarshan Chemical', sector: 26, aliases: ['sudarshan chemical'] },
  // INFRASTRUCTURE
  { name: 'DLF Ltd', sector: 27, aliases: ['dlf'] },
  { name: 'Godrej Properties', sector: 27, aliases: ['godrej properties', 'gpl'] },
  { name: 'Oberoi Realty', sector: 27, aliases: ['oberoi realty'] },
  { name: 'Prestige Estates', sector: 27, aliases: ['prestige'] },
  { name: 'Brigade Enterprises', sector: 27, aliases: ['brigade'] },
  { name: 'Larsen & Toubro Ltd', sector: 27, aliases: ['l&t', 'larsen toubro', 'larsen'] },
  { name: 'IRB Infrastructure', sector: 28, aliases: ['irb', 'irb infra'] },
  { name: 'Dilip Buildcon Ltd', sector: 28, aliases: ['dilip buildcon'] },
  { name: 'IRCON International', sector: 29, aliases: ['ircon'] },
  { name: 'RVNL', sector: 29, aliases: ['rvnl', 'rail vikas nigam'] },
  { name: 'Indian Railway Catering', sector: 29, aliases: ['irctc'] },
  { name: 'GMR Airports Infrastructure', sector: 30, aliases: ['gmr', 'gmr airports'] },
  { name: 'Adani Airports', sector: 30, aliases: ['adani airports'] },
  { name: 'Adani Ports & SEZ Ltd', sector: 31, aliases: ['adani ports', 'apsez'] },
  { name: 'JSW Infrastructure', sector: 31, aliases: ['jsw infra'] },
  { name: 'Power Grid Corporation', sector: 33, aliases: ['powergrid', 'pgcil', 'power grid'] },
  { name: 'Adani Energy Solutions', sector: 33, aliases: ['adani energy', 'adani transmission'] },
  // AGRICULTURE
  { name: 'ITC Ltd (Agri)', sector: 34, aliases: ['itc agri'] },
  { name: 'Kaveri Seed Company', sector: 34, aliases: ['kaveri seed'] },
  { name: 'Rallis India Ltd', sector: 34, aliases: ['rallis'] },
  { name: 'Amul (GCMMF)', sector: 35, aliases: ['amul', 'gcmmf'] },
  { name: 'Heritage Foods Ltd', sector: 35, aliases: ['heritage foods'] },
  { name: 'Hatsun Agro Product', sector: 35, aliases: ['hatsun'] },
  { name: 'Avanti Feeds Ltd', sector: 36, aliases: ['avanti feeds'] },
  { name: 'Waterbase Ltd', sector: 36, aliases: ['waterbase'] },
  { name: 'ITC Ltd (Paperboards)', sector: 37, aliases: ['itc paperboards'] },
  { name: 'Tata Coffee Ltd', sector: 38, aliases: ['tata coffee'] },
  { name: 'CCL Products India', sector: 38, aliases: ['ccl products'] },
  { name: 'Harrisons Malayalam', sector: 38, aliases: ['harrisons malayalam'] },
  { name: 'Balrampur Chini Mills', sector: 39, aliases: ['balrampur chini'] },
  { name: 'Triveni Engineering', sector: 39, aliases: ['triveni engineering'] },
  { name: 'Dwarikesh Sugar Industries', sector: 39, aliases: ['dwarikesh'] },
  { name: 'Shree Renuka Sugars', sector: 39, aliases: ['shree renuka'] },
  // TRANSPORT & LOGISTICS
  { name: 'IndiGo (InterGlobe Aviation)', sector: 40, aliases: ['indigo', 'interglobe'] },
  { name: 'SpiceJet Ltd', sector: 40, aliases: ['spicejet'] },
  { name: 'Air India Ltd', sector: 40, aliases: ['air india'] },
  { name: 'Akasa Air', sector: 40, aliases: ['akasa'] },
  { name: 'Shipping Corporation of India', sector: 41, aliases: ['sci', 'shipping corp'] },
  { name: 'Great Eastern Shipping', sector: 41, aliases: ['great eastern', 'ges'] },
  { name: 'TCI Express Ltd', sector: 42, aliases: ['tci express', 'tci'] },
  { name: 'VRL Logistics Ltd', sector: 42, aliases: ['vrl', 'vrl logistics'] },
  { name: 'Blue Dart Express', sector: 42, aliases: ['blue dart'] },
  { name: 'Delhivery Ltd', sector: 42, aliases: ['delhivery'] },
  { name: 'Allcargo Logistics', sector: 43, aliases: ['allcargo'] },
  { name: 'Snowman Logistics', sector: 43, aliases: ['snowman'] },
];

/**
 * Fuzzy vector search — scores each company against the query
 * using character n-gram similarity (trigram-based)
 */
export function searchCompanies(query, limit = 8) {
  if (!query || query.length < 2) return [];

  const q = query.toLowerCase().trim();
  const qGrams = getTriGrams(q);

  const scored = COMPANIES.map(c => {
    // Score against company name
    let bestScore = trigramSimilarity(qGrams, getTriGrams(c.name.toLowerCase()));

    // Score against aliases — take the best match
    for (const alias of c.aliases) {
      const aliasScore = trigramSimilarity(qGrams, getTriGrams(alias));
      if (aliasScore > bestScore) bestScore = aliasScore;
    }

    // Boost exact prefix matches
    const nameLower = c.name.toLowerCase();
    if (nameLower.startsWith(q)) bestScore += 0.3;
    else if (nameLower.includes(q)) bestScore += 0.15;

    // Boost alias exact matches
    for (const alias of c.aliases) {
      if (alias === q) { bestScore += 0.5; break; }
      if (alias.startsWith(q)) { bestScore += 0.25; break; }
    }

    return { ...c, score: bestScore };
  });

  return scored
    .filter(c => c.score > 0.15)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function getTriGrams(str) {
  const padded = `  ${str}  `;
  const grams = new Set();
  for (let i = 0; i < padded.length - 2; i++) {
    grams.add(padded.substring(i, i + 3));
  }
  return grams;
}

function trigramSimilarity(gramsA, gramsB) {
  if (gramsA.size === 0 || gramsB.size === 0) return 0;
  let intersection = 0;
  for (const g of gramsA) {
    if (gramsB.has(g)) intersection++;
  }
  return intersection / (gramsA.size + gramsB.size - intersection);
}
