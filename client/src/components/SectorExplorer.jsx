import { useState, useMemo } from 'react';
import { SECTORS, RATINGS, calculateCCSS, calculateClimatePD, getRiskTier, DEFAULT_WEIGHTS } from '../utils/probit';

const tierClass = (tier) => {
  const map = { 'Extreme':'tier-extreme','High':'tier-high','Mod-High':'tier-mod-high','Moderate':'tier-moderate','Low-Mod':'tier-low-mod','Low':'tier-low' };
  return map[tier] || 'tier-moderate';
};

export default function SectorExplorer() {
  const [filterCat, setFilterCat] = useState('');
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState(1);
  const [selectedRating, setSelectedRating] = useState('BBB');

  const categories = [...new Set(SECTORS.map(s => s.category))];
  const ratingData = RATINGS.find(r => r.rating === selectedRating);

  const enriched = useMemo(() => {
    return SECTORS.map(s => {
      const ccss = calculateCCSS({ p1: s.p1, p2: s.p2, p3: s.p3, p4: s.p4, ...DEFAULT_WEIGHTS });
      const result = calculateClimatePD({ pdTTC: ratingData.pdTTC, alphaR: ratingData.alpha, ccss });
      return { ...s, ccss: Math.round(ccss * 10) / 10, tier: getRiskTier(ccss), sf: result.sf, pdC: result.pdClimate };
    });
  }, [ratingData]);

  const filtered = useMemo(() => {
    let data = filterCat ? enriched.filter(s => s.category === filterCat) : enriched;
    data.sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      if (typeof va === 'string') return va.localeCompare(vb) * sortDir;
      return (va - vb) * sortDir;
    });
    return data;
  }, [enriched, filterCat, sortKey, sortDir]);

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d * -1);
    else { setSortKey(key); setSortDir(1); }
  };

  let lastCat = '';

  return (
    <div>
      <div className="hero animate-in">
        <h1>Sector Explorer</h1>
        <p>Browse all 43 Indian sectors with climate sensitivity scores, risk tiers, and scaling factors.</p>
      </div>

      <div className="card animate-in delay-1" style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="form-group" style={{ flex: 1, minWidth: '200px' }}>
            <label className="form-label">Filter by Category</label>
            <select className="form-select" value={filterCat} onChange={e => setFilterCat(e.target.value)}>
              <option value="">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Show SF for Rating</label>
            <div className="rating-pills">
              {RATINGS.map(r => (
                <button key={r.rating}
                  className={`rating-pill ${selectedRating === r.rating ? 'active' : ''}`}
                  onClick={() => setSelectedRating(r.rating)}>
                  {r.rating}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card animate-in delay-2">
        <div className="sector-table-wrap">
          <table className="sector-table">
            <thead>
              <tr>
                {[
                  { key: 'id', label: '#' },
                  { key: 'sector', label: 'Sector' },
                  { key: 'p1', label: 'P1' },
                  { key: 'p2', label: 'P2' },
                  { key: 'p3', label: 'P3' },
                  { key: 'p4', label: 'P4' },
                  { key: 'ccss', label: 'CCSS' },
                  { key: 'sf', label: `SF (${selectedRating})` },
                  { key: 'pdC', label: `PD_C (${selectedRating})` },
                  { key: 'tier', label: 'Risk Tier' },
                ].map(col => (
                  <th key={col.key} onClick={() => handleSort(col.key)}
                    style={{ cursor: 'pointer', userSelect: 'none' }}>
                    {col.label} {sortKey === col.key ? (sortDir > 0 ? '↑' : '↓') : ''}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => {
                const rows = [];
                if (!filterCat && s.category !== lastCat) {
                  lastCat = s.category;
                  rows.push(
                    <tr key={`cat-${s.category}`} className="cat-row">
                      <td colSpan={10}>{s.category}</td>
                    </tr>
                  );
                }
                rows.push(
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td className="sector-name">{s.sector}</td>
                    <td>{s.p1}</td>
                    <td>{s.p2}</td>
                    <td>{s.p3}</td>
                    <td>{s.p4}</td>
                    <td style={{ fontWeight: 600 }}>{s.ccss}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{s.sf.toFixed(3)}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{(s.pdC * 100).toFixed(3)}%</td>
                    <td><span className={`tier-badge ${tierClass(s.tier)}`} style={{ fontSize: '0.72rem', padding: '0.2rem 0.6rem' }}>{s.tier}</span></td>
                  </tr>
                );
                return rows;
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
