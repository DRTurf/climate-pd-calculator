export default function Methodology() {
  const formulas = [
    {
      name: 'Master Probit Equation',
      expr: 'PD_C = Φ[ Φ⁻¹(PD_TTC) + α(r) × (CCSS / 100) ]',
      source: "UNEP FI — 'Bridging Climate and Credit Risk' (2020); Merton, R.C. (1974) — 'On the Pricing of Corporate Debt', Journal of Finance.",
    },
    {
      name: 'Baseline Distance-to-Default',
      expr: 'Z_old = Φ⁻¹(PD_TTC)',
      source: "Merton, R.C. (1974); Black & Scholes (1973) — 'The Pricing of Options and Corporate Liabilities', JPE.",
    },
    {
      name: 'Climate Shock',
      expr: 'ΔZ = α(r) × (CCSS / 100)',
      source: "UNEP FI (2020), Probit channel.",
    },
    {
      name: 'Rating-Specific Alpha',
      expr: 'α(r) = β(r) × α_base',
      source: "CRISIL Rating Criteria for Indian Corporates (crisil.com/ratings/criteria); Merton (1974).",
    },
    {
      name: 'EBITDA Absorption Ratio',
      expr: 'β(r) = 0.297 / [EBITDA_margin(r) × ICR(r)]',
      source: "CRISIL Rating Criteria — EBITDA margin and ICR median thresholds per rating class.",
    },
    {
      name: 'Absorption Capacity',
      expr: 'Absorption(r) = EBITDA_margin(r) × ICR(r)',
      source: "CRISIL criteria medians per rating class.",
    },
    {
      name: 'Alpha Base Calibration',
      expr: 'α_base = s / σ_V = 0.135',
      source: "Merton (1974); CEA CO₂ Baseline v20.0; BEE CCTS Notification 2025. Calibrated to ₹900/tCO₂e midpoint.",
    },
    {
      name: 'Climate Cost Capitalisation',
      expr: 's = (ΔCost × M) / V',
      source: "Moody's Climate-Adjusted EDF Methodology (2022). ΔCost = Emissions × Carbon Price.",
    },
    {
      name: 'Asset Volatility',
      expr: 'σ_V = σ_E × [E / (E+D)]',
      source: "Merton (1974); Bharath & Shumway (2008) — 'Forecasting Default with KMV-Merton', Review of Financial Studies.",
    },
    {
      name: 'Composite Climate Score',
      expr: 'CCSS = (P1×0.35 + P2×0.25 + P3×0.20 + (10−P4)×0.20) × 10',
      source: "UNEP FI (2020) pillar framework. P4 inverted — higher adaptability reduces risk.",
    },
    {
      name: 'Scaling Factor',
      expr: 'SF = PD_C / PD_TTC ≥ 1.0',
      source: "UNEP FI (2020). Climate risk only increases PD.",
    },
    {
      name: 'Firm-Level Override',
      expr: 'PD_C = Φ[ Φ⁻¹(PD_TTC) + (s/σ_V) × (CCSS/100) ]',
      source: "Merton (1974); Moody's Climate-Adjusted EDF (2022). Replaces α(r) with borrower-specific s/σ_V.",
    },
  ];

  return (
    <div>
      <div className="hero animate-in">
        <h1>Methodology Reference</h1>
        <p>
          Complete formula reference with verbatim source citations from the
          <strong> this_0ne</strong> Climate-Adjusted PD Methodology.
        </p>
      </div>

      <div className="animate-in delay-1">
        {formulas.map((f, i) => (
          <div className="formula-card" key={i}>
            <div className="formula-name">{f.name}</div>
            <div className="formula-expr">{f.expr}</div>
            <div className="formula-source">Source: {f.source}</div>
          </div>
        ))}
      </div>

      <div className="card animate-in delay-2" style={{ marginTop: '1.5rem' }}>
        <div className="card-title"><span className="icon">📚</span> Key References</div>
        <div style={{ fontSize: '0.82rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
          <p><strong style={{ color: 'var(--accent-teal)' }}>Indian Regulatory & Data Sources</strong></p>
          <ul style={{ paddingLeft: '1.2rem', marginBottom: '1rem' }}>
            <li>RBI — Master Direction on Climate Finance & Management of Climate Change Risks (Nov 2025)</li>
            <li>BEE — Carbon Credit Trading Scheme (CCTS) Notification, 2025</li>
            <li>CEA — CO₂ Baseline Database for Indian Power Sector, v20.0</li>
            <li>CRISIL — Rating Criteria for Indian Corporates — <strong>PRIMARY SOURCE for β derivation</strong></li>
            <li>CEEW — 'Mapping India's Climate Vulnerability', 2024</li>
            <li>IMD — India Meteorological Department Hazard Atlas</li>
          </ul>
          <p><strong style={{ color: 'var(--accent-gold)' }}>International Frameworks</strong></p>
          <ul style={{ paddingLeft: '1.2rem' }}>
            <li>UNEP FI — 'Bridging Climate and Credit Risk' (2020) — core Probit formula source</li>
            <li>Merton, R.C. (1974) — 'On the Pricing of Corporate Debt', Journal of Finance</li>
            <li>Moody's Climate-Adjusted EDF Methodology (2022)</li>
            <li>NGFS Climate Scenarios, Phase IV (2023)</li>
            <li>Bharath & Shumway (2008) — 'Forecasting Default with KMV-Merton'</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
