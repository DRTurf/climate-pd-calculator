# Climate-Adjusted PD Calculator

A MERN stack web application implementing the **this_0ne** methodology for calculating climate-adjusted Probabilities of Default (PD) for Indian corporate lending portfolios.

## Features

- **Interactive Calculator** — Input company details, select sector & rating, customize pillar scores and weights, or use recommended defaults
- **43 Indian Sectors** — Full NIC 2008-classified sector coverage with pre-calibrated climate sensitivity scores
- **7 Credit Rating Tiers** — CRISIL-derived rating-differentiated alpha coefficients (AAA through CCC)
- **Instant Results** — Client-side probit math for zero-latency calculations
- **Step-by-Step Breakdown** — Full Z_old → ΔZ → Z_new → PD_C computation trace
- **Sector Explorer** — Sortable, filterable table with dynamic scaling factors
- **Methodology Reference** — All formulas with verbatim source citations

## Quick Start

```bash
# Install all dependencies
npm run install:all

# Run in development mode (client + server concurrent)
npm run dev
```

The app will be available at:
- **Frontend:** http://localhost:3000
- **API:** http://localhost:5000/api

## Deployment (Render — One Click)

1. Push to GitHub
2. Connect to [Render](https://render.com)
3. The `render.yaml` auto-configures everything
4. Optionally set `MONGODB_URI` for calculation history

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Backend | Express.js + Node.js |
| Database | MongoDB (optional — via Mongoose) |
| Math | Pure JS Probit (Abramowitz & Stegun) |
| Styling | Vanilla CSS (dark glassmorphism) |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/calculate` | Calculate climate-adjusted PD |
| GET | `/api/sectors` | Get all 43 sectors |
| GET | `/api/ratings` | Get all 7 rating parameters |
| GET | `/api/history` | Recent calculations (requires MongoDB) |

## Methodology

Based on the UNEP FI Probit Framework with CRISIL-derived rating-differentiated alpha:

```
PD_C = Φ[ Φ⁻¹(PD_TTC) + α(r) × (CCSS / 100) ]

Where:
  α(r) = β(r) × 0.135
  β(r) = 0.297 / [EBITDA_margin(r) × ICR(r)]
```

Sources: UNEP FI (2020), Merton (1974), CRISIL Rating Criteria, BEE CCTS (2025).

## License

MIT
