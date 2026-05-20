const tierClass = (tier) => {
  const map = {
    'Extreme': 'tier-extreme',
    'High': 'tier-high',
    'Mod-High': 'tier-mod-high',
    'Moderate': 'tier-moderate',
    'Low-Mod': 'tier-low-mod',
    'Low': 'tier-low',
  };
  return map[tier] || 'tier-moderate';
};

const fmt5 = (v) => (v * 100).toFixed(5) + '%';
const fmt3 = (v) => (v * 100).toFixed(3) + '%';
const fmtNum = (v, dp = 5) => v.toFixed(dp);

export default function Results({ data }) {
  const maxBarH = 180;
  const baseH = Math.max(20, Math.min(maxBarH, (data.pdTTC * 100) / Math.max(data.pdClimate * 100, 0.001) * maxBarH));
  const climateH = maxBarH;

  return (
    <div className="animate-in">
      {/* Company header */}
      <div className="card" style={{ marginBottom: '1rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.25rem' }}>
          {data.companyName}
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          {data.sector} &nbsp;|&nbsp; {data.category} &nbsp;|&nbsp; NIC: {data.nic} &nbsp;|&nbsp; Rating: <strong>{data.rating}</strong>
        </p>
      </div>

      {/* Key metrics */}
      <div className="results-grid">
        <div className="result-card">
          <div className="result-label">Climate PD</div>
          <div className="result-value">{fmt5(data.pdClimate)}</div>
          <div className="result-sub">vs baseline {fmt5(data.pdTTC)}</div>
        </div>
        <div className="result-card">
          <div className="result-label">Scaling Factor</div>
          <div className="result-value gold">{data.sf.toFixed(5)}×</div>
          <div className="result-sub">PD multiplier</div>
        </div>
        <div className="result-card">
          <div className="result-label">CCSS</div>
          <div className="result-value">{data.ccss}</div>
          <div className="result-sub">out of 100</div>
        </div>
        <div className="result-card">
          <div className="result-label">Risk Tier</div>
          <div style={{ marginTop: '0.3rem' }}>
            <span className={`tier-badge ${tierClass(data.riskTier)}`}>
              {data.riskTier}
            </span>
          </div>
        </div>
        <div className="result-card">
          <div className="result-label">Absolute PD Difference</div>
          <div className="result-value" style={{ fontSize: '1.3rem' }}>{fmt5(data.absDiff)}</div>
          <div className="result-sub">PD_C − PD_TTC</div>
        </div>
        <div className="result-card">
          <div className="result-label">Relative PD Difference</div>
          <div className="result-value gold" style={{ fontSize: '1.3rem' }}>{fmt5(data.relDiff)}</div>
          <div className="result-sub">(PD_C − PD_TTC) / PD_TTC</div>
        </div>
      </div>

      {/* PD Comparison bars */}
      <div className="card" style={{ marginBottom: '1rem' }}>
        <div className="card-title"><span className="icon">📊</span> PD Comparison</div>
        <div className="pd-compare">
          <div className="pd-bar-wrap">
            <div className="pd-bar-value">{fmt5(data.pdTTC)}</div>
            <div className="pd-bar baseline" style={{ height: `${baseH}px` }} />
            <div className="pd-bar-label">Baseline</div>
          </div>
          <div style={{ fontSize: '1.5rem', color: 'var(--text-muted)', alignSelf: 'center' }}>→</div>
          <div className="pd-bar-wrap">
            <div className="pd-bar-value" style={{ color: 'var(--accent-teal)' }}>{fmt5(data.pdClimate)}</div>
            <div className="pd-bar climate" style={{ height: `${climateH}px` }} />
            <div className="pd-bar-label">Climate</div>
          </div>
        </div>
      </div>

      {/* Step-by-step breakdown */}
      <div className="card" style={{ marginBottom: '1rem' }}>
        <div className="card-title"><span className="icon">🔬</span> Step-by-Step Probit Calculation</div>
        <div className="steps-chain">
          <div className="step-item">
            <div className="step-num">1</div>
            <div className="step-formula">Z_old = Φ⁻¹(PD_TTC) = Φ⁻¹({fmt5(data.pdTTC)})</div>
            <div className="step-result">{fmtNum(data.zOld)}</div>
          </div>
          <div className="step-item">
            <div className="step-num">2</div>
            <div className="step-formula">ΔZ = α(r) × (CCSS/100) = {data.alphaR.toFixed(5)} × {(data.ccss / 100).toFixed(4)}</div>
            <div className="step-result">{fmtNum(data.deltaZ)}</div>
          </div>
          <div className="step-item">
            <div className="step-num">3</div>
            <div className="step-formula">Z_new = Z_old + ΔZ = {fmtNum(data.zOld)} + {fmtNum(data.deltaZ)}</div>
            <div className="step-result">{fmtNum(data.zNew)}</div>
          </div>
          <div className="step-item">
            <div className="step-num">4</div>
            <div className="step-formula">PD_C = Φ(Z_new) = Φ({fmtNum(data.zNew)})</div>
            <div className="step-result" style={{ color: 'var(--accent-teal)' }}>{fmt5(data.pdClimate)}</div>
          </div>
          <div className="step-item">
            <div className="step-num">5</div>
            <div className="step-formula">SF = PD_C / PD_TTC</div>
            <div className="step-result" style={{ color: 'var(--accent-gold)' }}>{data.sf.toFixed(5)}×</div>
          </div>
        </div>
      </div>

      {/* Parameters used */}
      <div className="card">
        <div className="card-title"><span className="icon">⚙️</span> Parameters Used</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', fontSize: '0.82rem' }}>
          {[
            ['α_base', '0.13500'],
            ['β(r)', data.beta.toFixed(3)],
            ['α(r)', data.alphaR.toFixed(5)],
            ['EBITDA%', (data.ebitda * 100).toFixed(1) + '%'],
            ['ICR', data.icr.toFixed(2) + '×'],
            ['P1', data.p1 + (data.p1Overridden ? ' ✎' : '')],
            ['P2', data.p2 + (data.p2Overridden ? ' ✎' : '')],
            ['P3', data.p3 + (data.p3Overridden ? ' ✎' : '')],
            ['P4', data.p4 + (data.p4Overridden ? ' ✎' : '')],
            ['W1', data.w1],
            ['W2', data.w2],
            ['W3', data.w3],
            ['W4', data.w4],
            ['PD_TTC', fmt5(data.pdTTC) + (data.pdTTCOverridden ? ' ✎' : '')],
          ].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0.5rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <span style={{ color: 'var(--text-muted)' }}>{k}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: typeof v === 'string' && v.includes('✎') ? 'var(--accent-gold)' : 'var(--text-primary)' }}>{v}</span>
            </div>
          ))}
        </div>
        <p style={{ marginTop: '0.75rem', fontSize: '0.7rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
          ✎ indicates user override. All PD values displayed to 5 decimal places. Source: CRISIL Rating Criteria; UNEP FI (2020); Merton (1974).
        </p>
      </div>
    </div>
  );
}
