import { useState, useMemo, useRef, useEffect } from 'react';
import Results from './Results';
import {
  RATINGS, SECTORS, DEFAULT_WEIGHTS,
  calculateCCSS, calculateClimatePD, getRiskTier,
} from '../utils/probit';
import { searchCompanies } from '../utils/companies';

const CATEGORIES = [...new Set(SECTORS.map(s => s.category))];

export default function Calculator() {
  // --- Input state ---
  const [companyName, setCompanyName] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSectorId, setSelectedSectorId] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [pdTTCInput, setPdTTCInput] = useState('');

  // Pillar scores (empty = use sector defaults)
  const [p1Input, setP1Input] = useState('');
  const [p2Input, setP2Input] = useState('');
  const [p3Input, setP3Input] = useState('');
  const [p4Input, setP4Input] = useState('');

  // Weights (empty = use recommended defaults)
  const [w1Input, setW1Input] = useState('');
  const [w2Input, setW2Input] = useState('');
  const [w3Input, setW3Input] = useState('');
  const [w4Input, setW4Input] = useState('');

  const [showResults, setShowResults] = useState(false);

  // --- Vector search state ---
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const searchRef = useRef(null);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleCompanyInput = (val) => {
    setCompanyName(val);
    setShowResults(false);
    if (val.length >= 2) {
      const results = searchCompanies(val);
      setSearchResults(results);
      setShowDropdown(results.length > 0);
      setHighlightIdx(-1);
    } else {
      setSearchResults([]);
      setShowDropdown(false);
    }
  };

  const handleSelectCompany = (company) => {
    setCompanyName(company.name);
    setShowDropdown(false);
    setSearchResults([]);
    // Auto-fill sector
    const sector = SECTORS.find(s => s.id === company.sector);
    if (sector) {
      setSelectedCategory(sector.category);
      setSelectedSectorId(String(sector.id));
      // Reset pillar overrides since sector changed
      setP1Input(''); setP2Input(''); setP3Input(''); setP4Input('');
    }
    setShowResults(false);
  };

  const handleSearchKeyDown = (e) => {
    if (!showDropdown || searchResults.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIdx(i => Math.min(i + 1, searchResults.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIdx(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && highlightIdx >= 0) {
      e.preventDefault();
      handleSelectCompany(searchResults[highlightIdx]);
    } else if (e.key === 'Escape') {
      setShowDropdown(false);
    }
  };

  // --- Derived data ---
  const filteredSectors = useMemo(() => {
    if (!selectedCategory) return SECTORS;
    return SECTORS.filter(s => s.category === selectedCategory);
  }, [selectedCategory]);

  const sectorData = useMemo(() =>
    SECTORS.find(s => s.id === Number(selectedSectorId)) || null,
    [selectedSectorId]
  );

  const ratingData = useMemo(() =>
    RATINGS.find(r => r.rating === selectedRating) || null,
    [selectedRating]
  );

  // --- Live calculation ---
  const calculation = useMemo(() => {
    if (!sectorData || !ratingData) return null;

    const p1 = p1Input !== '' ? Number(p1Input) : sectorData.p1;
    const p2 = p2Input !== '' ? Number(p2Input) : sectorData.p2;
    const p3 = p3Input !== '' ? Number(p3Input) : sectorData.p3;
    const p4 = p4Input !== '' ? Number(p4Input) : sectorData.p4;
    const w1 = w1Input !== '' ? Number(w1Input) : DEFAULT_WEIGHTS.w1;
    const w2 = w2Input !== '' ? Number(w2Input) : DEFAULT_WEIGHTS.w2;
    const w3 = w3Input !== '' ? Number(w3Input) : DEFAULT_WEIGHTS.w3;
    const w4 = w4Input !== '' ? Number(w4Input) : DEFAULT_WEIGHTS.w4;
    const pdTTC = pdTTCInput !== '' ? Number(pdTTCInput) / 100 : ratingData.pdTTC;

    const ccss = calculateCCSS({ p1, p2, p3, p4, w1, w2, w3, w4 });
    const result = calculateClimatePD({ pdTTC, alphaR: ratingData.alpha, ccss });
    const riskTier = getRiskTier(ccss);

    return {
      companyName: companyName || 'Unnamed Company',
      sector: sectorData.sector,
      category: sectorData.category,
      nic: sectorData.nic,
      rating: ratingData.rating,
      p1, p2, p3, p4,
      w1, w2, w3, w4,
      pdTTC,
      alphaR: ratingData.alpha,
      beta: ratingData.beta,
      ebitda: ratingData.ebitda,
      icr: ratingData.icr,
      ccss: Math.round(ccss * 10) / 10,
      riskTier,
      ...result,
      // Track overrides
      p1Overridden: p1Input !== '',
      p2Overridden: p2Input !== '',
      p3Overridden: p3Input !== '',
      p4Overridden: p4Input !== '',
      pdTTCOverridden: pdTTCInput !== '',
      weightsOverridden: w1Input !== '' || w2Input !== '' || w3Input !== '' || w4Input !== '',
    };
  }, [sectorData, ratingData, p1Input, p2Input, p3Input, p4Input,
      w1Input, w2Input, w3Input, w4Input, pdTTCInput, companyName]);

  const handleCalculate = () => {
    if (!sectorData || !ratingData) return;
    setShowResults(true);
  };

  const handleReset = () => {
    setCompanyName(''); setSelectedCategory(''); setSelectedSectorId('');
    setSelectedRating(''); setPdTTCInput('');
    setP1Input(''); setP2Input(''); setP3Input(''); setP4Input('');
    setW1Input(''); setW2Input(''); setW3Input(''); setW4Input('');
    setShowResults(false); setSearchResults([]); setShowDropdown(false);
  };

  // When sector changes, reset pillar overrides
  const handleSectorChange = (id) => {
    setSelectedSectorId(id);
    setP1Input(''); setP2Input(''); setP3Input(''); setP4Input('');
    setShowResults(false);
  };

  const handleRatingChange = (r) => {
    setSelectedRating(r);
    setPdTTCInput('');
    setShowResults(false);
  };

  return (
    <div>
      <div className="hero animate-in">
        <h1>Climate-Adjusted PD Calculator</h1>
        <p>
          Calculate climate-adjusted probabilities of default for Indian corporate exposures
          using the UNEP FI Probit framework with CRISIL-derived rating-differentiated alpha coefficients.
        </p>
      </div>

      {/* COMPANY & SECTOR */}
      <div className="card animate-in delay-1" style={{ marginBottom: '1.25rem' }}>
        <div className="card-title"><span className="icon">🏢</span> Company & Sector Identification</div>
        <div className="form-grid">
          {/* Company Name with Vector Search */}
          <div className="form-group" ref={searchRef} style={{ position: 'relative' }}>
            <label className="form-label">
              Company Name
              <span className="default-hint"> — type to search 140+ Indian companies</span>
            </label>
            <input
              className="form-input"
              placeholder="e.g. JSW Steel, Tata Motors, NTPC..."
              value={companyName}
              onChange={e => handleCompanyInput(e.target.value)}
              onFocus={() => { if (searchResults.length > 0) setShowDropdown(true); }}
              onKeyDown={handleSearchKeyDown}
              autoComplete="off"
            />
            {/* Search dropdown */}
            {showDropdown && searchResults.length > 0 && (
              <div className="search-dropdown" ref={dropdownRef}>
                {searchResults.map((c, i) => {
                  const sector = SECTORS.find(s => s.id === c.sector);
                  return (
                    <div
                      key={`${c.name}-${i}`}
                      className={`search-item ${i === highlightIdx ? 'highlighted' : ''}`}
                      onClick={() => handleSelectCompany(c)}
                      onMouseEnter={() => setHighlightIdx(i)}
                    >
                      <div className="search-item-name">{c.name}</div>
                      <div className="search-item-meta">
                        {sector ? sector.sector : ''} &nbsp;·&nbsp; {sector ? sector.category : ''}
                      </div>
                      <div className="search-item-score">
                        {Math.round(c.score * 100)}% match
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Industry Category</label>
            <select className="form-select" value={selectedCategory}
              onChange={e => { setSelectedCategory(e.target.value); setSelectedSectorId(''); setShowResults(false); }}>
              <option value="">— All Categories —</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Sector (NIC 2008)</label>
            <select className="form-select" value={selectedSectorId}
              onChange={e => handleSectorChange(e.target.value)}>
              <option value="">— Select Sector —</option>
              {filteredSectors.map(s => (
                <option key={s.id} value={s.id}>{s.sector} ({s.nic})</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* CREDIT RATING */}
      <div className="card animate-in delay-2" style={{ marginBottom: '1.25rem' }}>
        <div className="card-title"><span className="icon">📊</span> Credit Rating & Baseline PD</div>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Credit Rating (CRISIL Scale)</label>
            <div className="rating-pills">
              {RATINGS.map(r => (
                <button
                  key={r.rating}
                  className={`rating-pill ${selectedRating === r.rating ? 'active' : ''}`}
                  onClick={() => handleRatingChange(r.rating)}
                >
                  {r.rating}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">
              Baseline PD (TTC) %
              <span className="default-hint">
                {ratingData
                  ? ` — default: ${(ratingData.pdTTC * 100).toFixed(2)}%`
                  : ' — select rating for default'}
              </span>
            </label>
            <input
              className={`form-input ${pdTTCInput !== '' ? 'overridden' : ''}`}
              type="number"
              step="0.01"
              min="0.001"
              max="99"
              placeholder={ratingData ? `${(ratingData.pdTTC * 100).toFixed(2)}` : 'Select rating first'}
              value={pdTTCInput}
              onChange={e => { setPdTTCInput(e.target.value); setShowResults(false); }}
            />
          </div>
        </div>

        {ratingData && (
          <div style={{ marginTop: '0.75rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {[
              ['α(r)', ratingData.alpha.toFixed(5)],
              ['β(r)', ratingData.beta.toFixed(3)],
              ['EBITDA%', (ratingData.ebitda * 100).toFixed(1) + '%'],
              ['ICR', ratingData.icr.toFixed(2) + '×'],
            ].map(([label, val]) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-gold)' }}>{val}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* PILLAR SCORES */}
      <div className="card animate-in delay-3" style={{ marginBottom: '1.25rem' }}>
        <div className="card-title"><span className="icon">🎯</span> Climate Sensitivity Pillars
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400, marginLeft: 'auto' }}>
            Leave blank for recommended sector values
          </span>
        </div>
        {[
          { key: 'p1', label: 'P1 — Carbon Intensity', val: p1Input, set: setP1Input, def: sectorData?.p1 },
          { key: 'p2', label: 'P2 — Transition Vulnerability', val: p2Input, set: setP2Input, def: sectorData?.p2 },
          { key: 'p3', label: 'P3 — Physical Risk', val: p3Input, set: setP3Input, def: sectorData?.p3 },
          { key: 'p4', label: 'P4 — Adaptive Capacity', val: p4Input, set: setP4Input, def: sectorData?.p4 },
        ].map(p => (
          <div className="pillar-row" key={p.key} style={{ marginBottom: '0.5rem' }}>
            <span className="pillar-label">{p.label}</span>
            <input
              className="pillar-slider"
              type="range" min="0" max="10" step="1"
              value={p.val !== '' ? p.val : (p.def ?? 5)}
              onChange={e => { p.set(e.target.value); setShowResults(false); }}
            />
            <span className="pillar-value">
              {p.val !== '' ? p.val : (p.def ?? '—')}
              {p.val === '' && p.def != null && (
                <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', display: 'block' }}>def</span>
              )}
            </span>
          </div>
        ))}
      </div>

      {/* WEIGHTS */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="card-title"><span className="icon">⚖️</span> Pillar Weights
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 400, marginLeft: 'auto' }}>
            Defaults: 0.35, 0.25, 0.20, 0.20
          </span>
        </div>
        <div className="weights-grid">
          {[
            { key: 'w1', label: 'W₁ (Carbon)', val: w1Input, set: setW1Input, def: '0.35' },
            { key: 'w2', label: 'W₂ (Transit)', val: w2Input, set: setW2Input, def: '0.25' },
            { key: 'w3', label: 'W₃ (Physical)', val: w3Input, set: setW3Input, def: '0.20' },
            { key: 'w4', label: 'W₄ (Adaptive)', val: w4Input, set: setW4Input, def: '0.20' },
          ].map(w => (
            <div className="weight-input-group" key={w.key}>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{w.label}</span>
              <input
                className="weight-input"
                type="number"
                step="0.01"
                min="0"
                max="1"
                placeholder={w.def}
                value={w.val}
                onChange={e => { w.set(e.target.value); setShowResults(false); }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button
          className="btn-calculate"
          onClick={handleCalculate}
          disabled={!sectorData || !ratingData}
          style={{ opacity: (!sectorData || !ratingData) ? 0.4 : 1 }}
        >
          ⚡ Calculate Climate PD
        </button>
        <button
          className="btn-calculate"
          onClick={handleReset}
          style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--text-secondary)', maxWidth: '160px' }}
        >
          Reset
        </button>
      </div>

      {/* RESULTS */}
      {showResults && calculation && (
        <div style={{ marginTop: '2rem' }}>
          <Results data={calculation} />
        </div>
      )}
    </div>
  );
}
