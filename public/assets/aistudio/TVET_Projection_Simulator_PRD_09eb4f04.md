# PRD: Investor Projection Simulator — TVET Placement & PTPK Repayment Platform

| | |
|---|---|
| **Document** | Product Requirements Document (PRD) |
| **Product** | 5-year revenue, cost and cash projection simulator (web dashboard) |
| **Build tool** | Google AI Studio (app-building mode), single-page web app |
| **Version** | 1.0 · 4 December 2026 |
| **Source of truth** | "PTPK Collection Business – 5-Year Revenue Projection" spreadsheet (revision 75). The simulator must reproduce it **exactly** (see §7 and §9). |
| **Platform name** | Use `[PLATFORM NAME]` as a placeholder everywhere until the brand is chosen. |

---

## 1. Purpose

Founders will present the business to investors with an interactive dashboard instead of a spreadsheet. The investor (or presenter) changes key revenue and cost drivers and immediately sees the effect on revenue, profit, cash and funding need over 5 years (60 months).

**The single most important requirement:** with default inputs, every number must match the spreadsheet to the ringgit. The calculation engine is fully specified in §7 and a reference implementation is given in §8. **Do not redesign, simplify or "improve" the formulas.**

### 1.1 Goals
1. Show the 5-year projection clearly: revenue by stream, costs by category, operating profit, cumulative cash, funding needed and break-even timing.
2. Let users change ~50 assumptions and see results instantly (< 100 ms recalculation).
3. Offer three preset scenarios (Conservative, Base, Optimistic) plus Custom, and a side-by-side comparison.
4. Make every assumption transparent: each input shows what it means and where the default came from.
5. Look investor-grade: clean, credible, presentable on a projector and on a laptop.

### 1.2 Non-goals (v1)
- No user accounts, database or backend. Everything runs in the browser.
- No editing of the calculation logic by users.
- No live data feeds (PTPK, bank, CRM).
- No multi-currency. All figures are Malaysian ringgit (RM).

---

## 2. Business context (for the builder)

[PLATFORM NAME] connects four groups: **private TVET centres**, **students and graduates**, **employers**, and **PTPK** (Perbadanan Tabung Pembangunan Kemahiran, the government skills-loan fund). It improves PTPK loan repayment by placing graduates in jobs and setting up **payroll deduction** for loan repayment. The platform **never holds borrowers' money**: employers pay PTPK directly.

### 2.1 Revenue streams (5)
| # | Stream | Paid by | How it is calculated (summary) |
|---|---|---|---|
| 1 | **Base collection fee** | PTPK | 5% of all repayments collected through the platform |
| 2 | **Uplift fee** | PTPK | 15% of repayments **above a stepped baseline** (42% in repayment years 1–2, 37% in years 3–5, 32% in years 6–10), per cohort |
| 3 | **Centre fees** | TVET centres | RM110 per new PTPK-funded student (default), or a flat RM1,000 per centre per month (switch) |
| 4 | **Employer placement fees** | Employers | RM500 per graduate hired; 85% of graduates placed |
| 5 | **Reactivation fees** | PTPK | 20% of repayments from PTPK's existing non-paying borrowers moved onto payroll deduction |

### 2.2 How centres generate borrowers
When a centre joins, it brings: (a) its **past graduates already in repayment** (4 cohorts by default, converting at 70% of the new-cohort repayment rate), (b) its **current students**, who reach repayment over time, and (c) **new intakes** every 6 months (50 PTPK-funded students per intake). Students complete an 18-month programme, then have a 6-month grace period before repaying RM150 a month.

### 2.3 Cost structure
Staff (with market-pay phase-in for founder and tech roles), referral and sales commissions, marketing (centre-side and student recruitment ads), technology and operations, office/travel/legal, and the 6-month platform build (months 1–6). PTPK pays collection-related fees with a **2-month delay**.

---

## 3. Users and key use cases

| User | Use case |
|---|---|
| **Founder (presenter)** | Walks investors through the base case, then changes 2–3 drivers live ("what if placement fees are RM300?") |
| **Investor** | Opens a shared link, switches to Conservative, stress-tests drivers, compares scenarios |
| **Founder (planning)** | Tests pricing, hiring and ramp-up options before meetings; exports a snapshot |

### User stories (priority)
- **P0** As a presenter, I see headline KPIs and charts for the base case the moment the page loads.
- **P0** As a user, I change any input and all KPIs, charts and tables update instantly.
- **P0** As a user, I pick Conservative / Base / Optimistic presets and reset to Base.
- **P0** As a user, I see an annual P&L and cash table matching the spreadsheet layout.
- **P1** As an investor, I compare two or three scenarios side by side.
- **P1** As a presenter, I switch to Presenter mode (inputs hidden, large KPIs and charts).
- **P1** As a user, I export the annual table and monthly table to CSV and the dashboard to PDF/PNG.
- **P1** As a user, I share a link that reopens with my exact inputs (inputs encoded in the URL).
- **P2** As an investor, I see a sensitivity (tornado) chart of which drivers move 5-year profit most.
- **P2** As a user, I view one centre's unit economics (per-centre revenue curve).

---

## 4. Screens and layout

Single page, three regions: **top bar**, **left input panel** (collapsible), **main dashboard**.

### 4.1 Top bar
- Title: "[PLATFORM NAME] — 5-Year Projection Simulator"
- Scenario selector: `Base` (default) · `Conservative` · `Optimistic` · `Custom` (auto-selected when any input differs from a preset)
- Buttons: `Reset to Base`, `Compare scenarios`, `Presenter mode`, `Share link`, `Export` (CSV annual, CSV monthly, PDF/PNG snapshot)
- Small label: "Illustrative projection. All figures in RM."

### 4.2 KPI row (tiles, always visible)
| Tile | Definition (from §7.7) |
|---|---|
| 5-year revenue | Σ annual revenue |
| 5-year operating profit | Σ annual operating profit (red if negative) |
| Funding needed | −(lowest cumulative cash); show "No external funding needed" if lowest cash ≥ 0 |
| Lowest cash month | Month number of the lowest cumulative cash |
| First profitable month | First month with operating profit > 0, or "Not within 5 years" |
| Year 5 revenue | Annual revenue, year 5 |
| Year 5 operating margin | Year 5 profit ÷ Year 5 revenue |
| Active centres (Y5) | Centres at month 60 |
| Borrowers in repayment (Y5) | Borrowers in repayment at month 60 |

Optional extra tile (label it "additional metric", not in the spreadsheet): **Sustained break-even month** = first month after which operating profit stays > 0 for every remaining month.

### 4.3 Charts (main area)
1. **Revenue by stream** — stacked columns by year (base fee, uplift fee, centre fees, placement fees, reactivation fees), with total labels.
2. **Revenue vs total costs** — monthly lines, months 1–60.
3. **Cumulative cash** — monthly line with a marker and label at the lowest point ("Funding needed: RM X at month Y"); shaded area below zero.
4. **Cost breakdown** — stacked columns by year (staff, commissions, marketing, tech/operations/platform build, office/travel/legal).
5. **Growth drivers** — active centres (bars) and borrowers in repayment (line), by year end.
6. **(P2) Per-centre economics** — one centre's monthly collection + uplift + centre fee + placement revenue over months since joining.
7. **(P2) Sensitivity tornado** — change in 5-year operating profit when each of ~10 key drivers moves ±20%.

Chart rules: one y-axis per chart; RM axis labels abbreviated (k, M); tooltips with full RM values; colour-blind-safe palette; same colour for the same revenue stream everywhere.

### 4.4 Tables
1. **Annual revenue table** (matches spreadsheet Summary rows 1–7): Year · Active centres (year end) · Students enrolled · Borrowers in repayment (year end) · Collections through platform · Base fee · Uplift fee · Centre fees · Placement fees · Reactivation fees · Total revenue · plus a 5-year total row.
2. **Annual costs, profit and cash table** (matches Summary rows 17–23): Year · Total revenue · Staff · Commissions · Marketing · Tech, operations and platform build · Office, travel and legal · Total costs · Operating profit · Year-end cash · Headcount · plus a 5-year total row.
3. **Monthly detail** (collapsible, 60 rows): every variable in §7.4–7.6.
4. **Assumptions summary** — the current value of every input, with changed values highlighted against Base.

### 4.5 Input panel
Grouped, collapsible sections in this order: **Growth**, **Students and repayment**, **Pricing and fees**, **Repayment rates**, **Reactivation**, **Team**, **Operating costs**, **Platform build**. Each input has: label, control (slider + number box, or a 5-column year grid), unit, info tooltip (meaning + source of default), and a "changed" dot when it differs from Base.

### 4.6 Compare mode (P1)
Up to 3 scenarios as columns: KPI tiles side by side, an overlaid cumulative-cash chart, and an annual revenue/profit table per scenario. Scenarios: Base, Conservative, Optimistic, or the current Custom.

### 4.7 Presenter mode (P1)
Hide the input panel; enlarge KPI tiles and charts; keep the scenario selector visible; show a small "Assumptions" drawer.

---

## 5. Inputs (all editable)

Defaults are the spreadsheet values. Ranges are UI limits only. `[Y1..Y5]` means a 5-value grid, one per year.

### 5.1 Growth
| ID | Label | Default | Unit | Min | Max | Step |
|---|---|---|---|---|---|---|
| `centresMonth1` | Centres joining in month 1 | 1 | centres | 0 | 20 | 1 |
| `centreTargets` | Active centres at end of year [Y1..Y5] | 3, 15, 30, 50, 70 | centres | 0 | 300 | 1 |

Validation: warn (do not block) if a year's target is lower than the previous year's (centres would leave, giving negative new centres, which the engine then treats as negative contributions).

### 5.2 Students and repayment
| ID | Label | Default | Unit | Min | Max | Step |
|---|---|---|---|---|---|---|
| `studentsPerIntake` | PTPK-funded students per centre per intake | 50 | students | 10 | 150 | 1 |
| `intakesPerYear` | Intakes per year | 2 | intakes | — | — | **locked at 2 in v1** (see §10) |
| `programmeMonths` | Programme length | 18 | months | 6 | 36 | 6 |
| `graceMonths` | Grace period before repayment | 6 | months | 0 | 12 | 6 |
| `completionRate` | Completion rate | 90% | % | 50 | 100 | 1 |
| `ptpkShare` | Share of students on PTPK loans | 100% | % | 0 | 100 | 1 |
| `instalment` | Average monthly instalment | 150 | RM | 50 | 400 | 5 |
| `pastCohorts` | Past cohorts already repaying, brought on when a centre joins | 4 | cohorts | 0 | 4 | 1 |
| `alumniFactor` | Repayment-rate factor for graduates already repaying | 70% | % | 0 | 100 | 5 |

Notes: `programmeMonths` and `graceMonths` must be multiples of 6 (the intake spacing) in v1, so cohorts line up with the fixed offset grid. `pastCohorts` max is 4 because the offset grid starts at −42 months (see §10).

### 5.3 Pricing and fees
| ID | Label | Default | Unit | Min | Max | Step |
|---|---|---|---|---|---|---|
| `baseFeeRate` | Base fee (% of all collections) | 5% | % | 0 | 15 | 0.5 |
| `upliftFeeRate` | Uplift fee (% of collections above baseline) | 15% | % | 0 | 40 | 1 |
| `centrePricing` | Centre pricing model | Per new PTPK student | toggle | — | — | `1` = flat monthly fee, `2` = per new student |
| `flatCentreFee` | Flat centre fee (used when pricing = flat) | 1,000 | RM/centre/month | 0 | 5,000 | 50 |
| `perStudentFee` | Centre fee per new PTPK student (used when pricing = per student) | 110 | RM/student | 0 | 500 | 5 |
| `placementFee` | Employer placement fee | 500 | RM/hire | 0 | 2,000 | 50 |
| `placedShare` | Share of graduates placed | 85% | % | 0 | 100 | 1 |

### 5.4 Repayment rates (6-row table, editable)
| Repayment year | Baseline (`baseline`) | Platform cohort rate (`platformRate`) |
|---|---|---|
| 1 | 42% | 80% |
| 2 | 42% | 70% |
| 3 | 37% | 62% |
| 4 | 37% | 56% |
| 5 | 37% | 52% |
| 6 and later | 32% | 48% |

Each cell 0–100%, step 1%. Show the baseline as the contractual stepped baseline (42 / 37 / 32) agreed for the PTPK uplift fee.

### 5.5 Reactivation of PTPK's existing non-paying borrowers
| ID | Label | Default | Unit | Min | Max | Step |
|---|---|---|---|---|---|---|
| `reactivationFeeRate` | Fee on reactivated borrowers' repayments | 20% | % | 0 | 40 | 1 |
| `reactivatedTargets` | Reactivated borrowers paying at end of year [Y1..Y5] | 300, 1,000, 2,000, 3,000, 4,000 | borrowers | 0 | 50,000 | 50 |

### 5.6 Team (staff plan)
`statutoryRate` — Employer statutory costs (EPF, SOCSO, EIS): **15%**.

`marketPayPhaseIn` — Founder and tech market-pay phase-in [Y1..Y5]: **0%, 50%, 100%, 100%, 100%**. Applies only to the first five roles' `market` cost.

| # | Role | Salary paid now (RM/month) | Market cost if paid (RM/month) | Headcount Y1–Y5 | Field staff? |
|---|---|---|---|---|---|
| 1 | CEO / founder | 0 | 12,000 | 1, 1, 1, 1, 1 | no |
| 2 | CTO / tech lead | 0 | 15,000 | 1, 1, 1, 1, 1 | no |
| 3 | Partnerships and PTPK relations lead | 0 | 10,000 | 1, 1, 1, 1, 1 | no |
| 4 | Software engineers | 0 | 7,500 | 2, 3, 4, 5, 6 | no |
| 5 | Product and design | 0 | 7,000 | 0, 1, 1, 1, 2 | no |
| 6 | Sales executives (centres) | 3,500 | — | 0, 1, 1, 2, 2 | **yes** |
| 7 | Centre success and onboarding | 3,500 | — | 1, 1, 1, 2, 2 | **yes** |
| 8 | Employer partnerships and placement | 3,500 | — | 1, 1, 2, 2, 3 | **yes** |
| 9 | Collections and borrower support | 3,000 | — | 1, 1, 2, 4, 6 | no |
| 10 | Digital marketing | 3,000 | — | 0, 1, 1, 2, 2 | no |
| 11 | Finance, admin and HR | 3,500 | — | 1, 1, 1, 2, 2 | no |

All salaries, market costs and headcounts are editable (salary 0–30,000 step 500; headcount 0–50 step 1). Headcount counts every role including unpaid ones.

### 5.7 Operating costs (per year [Y1..Y5])
| ID | Label | Default Y1..Y5 | Unit |
|---|---|---|---|
| `cloudPerMonth` | Cloud hosting and software tools | 800, 1,500, 2,200, 2,500, 2,500 | RM/month |
| `officePerMonth` | Office and utilities | 0, 0, 0, 0, 0 | RM/month |
| `centreMarketingPerYear` | Centre-side marketing and events | 30,000, 60,000, 90,000, 120,000, 120,000 | RM/year |
| `legalPerYear` | Legal, audit and compliance | 30,000 × 5 | RM/year |
| `referredShare` | Referred share of active centres | 0%, 15%, 25%, 30%, 30% | % |
| `referralRate` | Average referral commission rate (on centre fees) | 15% × 5 | % |
| `salesCommissionPerCentre` | Sales commission per new centre signed | 500 × 5 | RM |
| `adsPerIntakePerCentre` | Student recruitment ads per intake per centre | 1,000 × 5 | RM |
| `messagingPerBorrower` | Borrower messaging and e-KYC | 0.50 × 5 | RM/borrower/month |
| `travelPerFieldStaff` | Travel per field staff | 500 × 5 | RM/month |
| `paymentFeeRate` | Payment processing on centre fees | 1.5% × 5 | % |
| `ptpkPaymentDelayMonths` | PTPK payment delay on collection and reactivation fees | 2 (single value) | months (0–6) |

### 5.8 Platform build (months 1–6)
| ID | Label | Default |
|---|---|---|
| `techLeadSalary` | Tech lead salary | RM12,000/month |
| `developerSalary` | Developer salary | RM6,500/month |
| `techLeadShareAfterLaunch` | Tech lead time in months 4–6 | 15% |
| `contingency` | Contingency on build costs | 0% |
| `aiCodingTools` | AI coding tools, months 1–6 | 810, 810, 810, 405, 405, 405 |
| `aiModelUsage` | AI model usage (testing and pilot), months 1–6 | 0, 0, 500, 500, 500, 500 |
| `uiKit` | UI kit, months 1–6 | 1,000, 0, 0, 0, 0, 0 |
| `paymentGatewaySetup` | Payment gateway set-up, months 1–6 | 1,000, 0, 0, 0, 0, 0 |
| `securityReview` | Security review and penetration test, months 1–6 | 0, 0, 6,000, 0, 0, 0 |
| `legal` | Legal: PDPA, terms, PTPK data agreement, months 1–6 | 7,000, 0, 0, 0, 0, 0 |

Default build total = **RM113,105** (team RM92,460 + other items RM20,645).

---

## 6. Scenario presets

**Base** = all defaults in §5.

**Conservative** = Base, with these changes:
- `centreTargets` = 3, 10, 20, 35, 50
- `studentsPerIntake` = 40
- `placementFee` = 300; `placedShare` = 70%
- `reactivatedTargets` = 150, 500, 1,000, 1,500, 2,000
- `platformRate` = 65%, 55%, 47%, 41%, 37%, 33% (15 points lower)
- `alumniFactor` = 50%
- `contingency` = 10%

**Optimistic** = Base, with these changes:
- `centreTargets` = 5, 25, 50, 80, 110
- `studentsPerIntake` = 60
- `placementFee` = 700
- `reactivatedTargets` = 500, 2,000, 4,000, 6,000, 8,000

Selecting a preset overwrites all inputs with that preset's values. Any later edit switches the selector to **Custom**.

---

## 7. Calculation specification (must match exactly)

Notation: months `M = 1..60`; year of a month `y(M) = ceil(M / 12)` (1..5); arrays indexed by year use `y − 1`. "Per centre" time `t = 1..60` = months since that centre joined (t = 1 is its joining month).

### 7.1 Rounding rules
- **Only** two quantities are rounded: active centres (§7.3) and reactivated borrowers (§7.5). Use round-half-up to the nearest integer (`Math.round` is correct because all values are ≥ 0).
- Everything else is full floating-point precision. Round only when displaying.

### 7.2 Per-centre curves (one centre, t = 1..60)
1. Intake spacing `step = 12 / intakesPerYear` (= 6).
2. **Cohort offsets** (months from the centre's joining month to the cohort's intake): exactly **17** cohorts, `d_k = −42 + k × step`, for `k = 0..16` (−42, −36, …, 54).
3. Borrowers per cohort `b0 = studentsPerIntake × completionRate × ptpkShare`.
4. For each cohort:
   - Repayment start (in t): `s_k = d_k + programmeMonths + graceMonths + 1`
   - Included: `inc_k = 1` if `d_k ≥ −(programmeMonths + graceMonths) − step × (pastCohorts − 1)`, else `0`
   - Rate factor: `f_k = alumniFactor` if `s_k < 1` (already repaying when the centre joined), else `1`
5. Repayment year at t: `ry = min(floor((t − s_k) / 12) + 1, 6)`. Use `platformRate[ry]`, `baseline[ry]` (row 6 = years 6+).
6. For each t, summing over all 17 cohorts:
   - **Collections(t)** += `inc_k × b0 × f_k × platformRate[ry] × instalment`, if `t ≥ max(1, s_k)`
   - **Uplift fee(t)** += `inc_k × b0 × max(f_k × platformRate[ry] − baseline[ry], 0) × instalment × upliftFeeRate`, if `t ≥ max(1, s_k)`
   - **Borrowers in repayment(t)** += `inc_k × b0`, if `t ≥ s_k`
   - **Graduates(t)** += `studentsPerIntake × completionRate`, if `d_k + programmeMonths + 1 = t` (note: **no** `inc_k`, **no** `ptpkShare`)
   - **Students enrolled(t)** = `studentsPerIntake` if `(t − 1) mod step = 0`, else `0`

Checkpoints (defaults): borrowers(t=1..6) = 180; borrowers(t=7..8) = 225; collections(t=1) = 15,795; collections(t=7) = 20,344.50; uplift(t=1) = 668.25; uplift(t=7) = 976.05; graduates = 45 at t = 1, 7, 13, 19, …

### 7.3 Active and new centres
- `centres(M)`:
  - Year 1 (M ≤ 12): `round(centresMonth1 + (centreTargets[0] − centresMonth1) × M / 12)`
  - Year y ≥ 2: `round(centreTargets[y−2] + (centreTargets[y−1] − centreTargets[y−2]) × (M − 12(y−1)) / 12)`
- `newCentres(1) = centres(1)`; `newCentres(M) = centres(M) − centres(M−1)` for M ≥ 2.

Default check: centres by month 1–12 = 1, 1, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3.

### 7.4 Monthly volumes (all centres): convolution
For any per-centre curve `x(t)`:

`X(M) = Σ_{O=1..M} newCentres(O) × x(M − O + 1)`

Apply to: students enrolled → **D**, borrowers in repayment → **E**, collections → **F**, uplift fee → **H**, graduates → **V**.

### 7.5 Monthly revenue
| Var | Name | Formula |
|---|---|---|
| G | Base fee | `F × baseFeeRate` |
| H | Uplift fee | from §7.4 |
| K | Centre fees | `centrePricing = 1 ? centres(M) × flatCentreFee : D × perStudentFee` |
| W | Placement fees | `V × placedShare × placementFee` |
| X | Reactivated borrowers paying | Year 1: `round(reactivatedTargets[0] × M / 12)`; year y ≥ 2: `round(T[y−2] + (T[y−1] − T[y−2]) × (M − 12(y−1)) / 12)` where `T = reactivatedTargets` |
| Y | Reactivation fees | `X × instalment × reactivationFeeRate` |
| I | **Total revenue** | `G + H + K + W + Y` |

### 7.6 Monthly costs, profit and cash
Year-level helpers (y = 1..5):
- `staffMonthly[y] = (Σ_all roles salary × heads[y] + Σ_roles 1–5 market × heads[y] × marketPayPhaseIn[y]) × (1 + statutoryRate)`
- `fieldStaff[y]` = Σ heads[y] of roles 6, 7, 8
- `headcount[y]` = Σ heads[y] of all roles

Platform build by month m = 1..6:
- team(m) = `(techLeadSalary + developerSalary) × (1 + statutoryRate)` for m = 1..3; `(developerSalary + techLeadSalary × techLeadShareAfterLaunch) × (1 + statutoryRate)` for m = 4..6
- `buildMonthly[m] = (team(m) + aiCodingTools[m] + aiModelUsage[m] + uiKit[m] + paymentGatewaySetup[m] + securityReview[m] + legal[m]) × (1 + contingency)`

| Var | Name | Formula |
|---|---|---|
| J | New centres | `newCentres(M)` |
| L | Staff | `staffMonthly[y]` |
| Mc | Commissions | `K × referredShare[y] × referralRate[y] + J × salesCommissionPerCentre[y]` |
| N | Marketing | `centreMarketingPerYear[y] / 12 + (D / studentsPerIntake) × adsPerIntakePerCentre[y]` |
| O | Tech and operations | `cloudPerMonth[y] + (E + X) × messagingPerBorrower[y] + K × paymentFeeRate[y]` |
| P | Office, travel and legal | `officePerMonth[y] + travelPerFieldStaff[y] × fieldStaff[y] + legalPerYear[y] / 12` |
| Z | Platform build | `M ≤ 6 ? buildMonthly[M] : 0` |
| Q | **Total costs** | `L + Mc + N + O + P + Z` |
| R | **Operating profit** | `I − Q` |
| S | Cash received | `K + W + (M > delay ? G(M−delay) + H(M−delay) + Y(M−delay) : 0)`, `delay = ptpkPaymentDelayMonths` |
| T | Net cash flow | `S − Q` |
| U | **Cumulative cash** | `U(M−1) + T(M)`, with `U(0) = 0` |

Note: costs are paid in the month incurred; centre fees and placement fees are received in the month earned; PTPK fees (base, uplift, reactivation) arrive `delay` months later. Fees earned in the last `delay` months are never received within the 60 months.

### 7.7 Annual summary and KPIs
For each year y: sums over its 12 months of D, F, G, H, K, W, Y, I, L, Mc, N, (O + Z), P, Q, R. Year-end values (month 12y) of centres, E (borrowers) and U (cash). Headcount = `headcount[y]`.

- **Funding needed** = `−min(U(1..60))`
- **Lowest cash month** = first month where U equals that minimum
- **First profitable month** = first month with `R > 0`, else "Not within 5 years"
- **Year-5 operating margin** = `profit[5] / revenue[5]`

---

## 8. Reference implementation (use as-is)

Implement the engine as a **pure function** in its own module (`engine.ts` or `engine.js`) with no UI code. The UI only builds the input object and renders the output. Porting to TypeScript is fine; changing logic is not.

```javascript
// engine.js — reference simulation engine. Mirrors the spreadsheet formula by formula.
export const DEFAULTS = {
  revenue: {
    instalment: 150, baseFeeRate: 0.05, upliftFeeRate: 0.15,
    studentsPerIntake: 50, intakesPerYear: 2, programmeMonths: 18, graceMonths: 6,
    completionRate: 0.90, ptpkShare: 1.00,
    centresMonth1: 1, centreTargets: [3, 15, 30, 50, 70],
    pastCohorts: 4, alumniFactor: 0.70,
    centrePricing: 2, flatCentreFee: 1000, perStudentFee: 110,
    placementFee: 500, placedShare: 0.85,
    reactivationFeeRate: 0.20, reactivatedTargets: [300, 1000, 2000, 3000, 4000],
    baseline: [0.42, 0.42, 0.37, 0.37, 0.37, 0.32],      // repayment year 1..5, 6+
    platformRate: [0.80, 0.70, 0.62, 0.56, 0.52, 0.48],  // repayment year 1..5, 6+
  },
  costs: {
    statutoryRate: 0.15,
    roles: [ // salary = paid now; market = market cost if paid (phase-in applies to the first 5 roles only)
      { name: 'CEO / founder', salary: 0, market: 12000, heads: [1,1,1,1,1] },
      { name: 'CTO / tech lead', salary: 0, market: 15000, heads: [1,1,1,1,1] },
      { name: 'Partnerships and PTPK relations lead', salary: 0, market: 10000, heads: [1,1,1,1,1] },
      { name: 'Software engineers', salary: 0, market: 7500, heads: [2,3,4,5,6] },
      { name: 'Product and design', salary: 0, market: 7000, heads: [0,1,1,1,2] },
      { name: 'Sales executives (centres)', salary: 3500, market: 0, heads: [0,1,1,2,2], field: true },
      { name: 'Centre success and onboarding', salary: 3500, market: 0, heads: [1,1,1,2,2], field: true },
      { name: 'Employer partnerships and placement', salary: 3500, market: 0, heads: [1,1,2,2,3], field: true },
      { name: 'Collections and borrower support', salary: 3000, market: 0, heads: [1,1,2,4,6] },
      { name: 'Digital marketing', salary: 3000, market: 0, heads: [0,1,1,2,2] },
      { name: 'Finance, admin and HR', salary: 3500, market: 0, heads: [1,1,1,2,2] },
    ],
    marketPayPhaseIn: [0, 0.5, 1, 1, 1],
    cloudPerMonth: [800, 1500, 2200, 2500, 2500],
    officePerMonth: [0, 0, 0, 0, 0],
    centreMarketingPerYear: [30000, 60000, 90000, 120000, 120000],
    legalPerYear: [30000, 30000, 30000, 30000, 30000],
    referredShare: [0, 0.15, 0.25, 0.30, 0.30],
    referralRate: [0.15, 0.15, 0.15, 0.15, 0.15],
    salesCommissionPerCentre: [500, 500, 500, 500, 500],
    adsPerIntakePerCentre: [1000, 1000, 1000, 1000, 1000],
    messagingPerBorrower: [0.5, 0.5, 0.5, 0.5, 0.5],
    travelPerFieldStaff: [500, 500, 500, 500, 500],
    paymentFeeRate: [0.015, 0.015, 0.015, 0.015, 0.015],
    ptpkPaymentDelayMonths: 2,
  },
  build: {
    techLeadSalary: 12000, developerSalary: 6500, techLeadShareAfterLaunch: 0.15, contingency: 0,
    aiCodingTools: [810, 810, 810, 405, 405, 405],
    aiModelUsage: [0, 0, 500, 500, 500, 500],
    uiKit: [1000, 0, 0, 0, 0, 0],
    paymentGatewaySetup: [1000, 0, 0, 0, 0, 0],
    securityReview: [0, 0, 6000, 0, 0, 0],
    legal: [7000, 0, 0, 0, 0, 0],
  },
};

export function simulate(inp) {
  const r = inp.revenue, c = inp.costs, b = inp.build;
  const MONTHS = 60, T = 60;
  const step = 12 / r.intakesPerYear;

  // ---- 1. Per-centre curves, t = 1..60 months since the centre joined ----
  const offsets = Array.from({ length: 17 }, (_, k) => -42 + k * step);
  const b0 = r.studentsPerIntake * r.completionRate * r.ptpkShare;
  const minOffset = -(r.programmeMonths + r.graceMonths) - step * (r.pastCohorts - 1);
  const cohorts = offsets.map(d => {
    const s = d + r.programmeMonths + r.graceMonths + 1;
    return { d, s, inc: d >= minOffset ? 1 : 0, factor: s < 1 ? r.alumniFactor : 1 };
  });
  const rateIdx = (t, s) => Math.min(Math.floor((t - s) / 12) + 1, 6) - 1;
  const pc = { students: [], borrowers: [], collections: [], uplift: [], graduates: [] };
  for (let t = 1; t <= T; t++) {
    let col = 0, up = 0, bor = 0, grad = 0;
    for (const k of cohorts) {
      if (t >= Math.max(1, k.s)) {
        const y = rateIdx(t, k.s);
        const plat = r.platformRate[y], base = r.baseline[y];
        col += k.inc * b0 * k.factor * plat * r.instalment;
        up += k.inc * b0 * Math.max(k.factor * plat - base, 0) * r.instalment * r.upliftFeeRate;
      }
      if (t >= k.s) bor += k.inc * b0;
      if (k.d + r.programmeMonths + 1 === t) grad += r.studentsPerIntake * r.completionRate;
    }
    pc.students.push(((t - 1) % step === 0) ? r.studentsPerIntake : 0);
    pc.borrowers.push(bor); pc.collections.push(col); pc.uplift.push(up); pc.graduates.push(grad);
  }

  // ---- 2. Ramps (the only rounded quantities) ----
  const ramp = (m, first, targets) => {
    const y = Math.ceil(m / 12);
    if (y === 1) return Math.round(first + (targets[0] - first) * m / 12);
    const prev = targets[y - 2];
    return Math.round(prev + (targets[y - 1] - prev) * (m - 12 * (y - 1)) / 12);
  };

  // ---- 3. Staff and build schedules ----
  const staffMonthly = [0,1,2,3,4].map(y => {
    let paid = 0, market = 0;
    c.roles.forEach((role, i) => { paid += role.salary * role.heads[y]; if (i < 5) market += role.market * role.heads[y]; });
    return (paid + market * c.marketPayPhaseIn[y]) * (1 + c.statutoryRate);
  });
  const headcount = [0,1,2,3,4].map(y => c.roles.reduce((a, ro) => a + ro.heads[y], 0));
  const fieldStaff = [0,1,2,3,4].map(y => c.roles.filter(ro => ro.field).reduce((a, ro) => a + ro.heads[y], 0));
  const buildMonthly = [0,1,2,3,4,5].map(i => {
    const team = i < 3 ? (b.techLeadSalary + b.developerSalary) * (1 + c.statutoryRate)
                       : (b.developerSalary + b.techLeadSalary * b.techLeadShareAfterLaunch) * (1 + c.statutoryRate);
    return (team + b.aiCodingTools[i] + b.aiModelUsage[i] + b.uiKit[i] + b.paymentGatewaySetup[i]
            + b.securityReview[i] + b.legal[i]) * (1 + b.contingency);
  });

  // ---- 4. Monthly engine ----
  const conv = (newC, curve, M) => { let s = 0; for (let O = 1; O <= M; O++) s += newC[O - 1] * curve[M - O]; return s; };
  const centres = [], newC = [];
  for (let m = 1; m <= MONTHS; m++) {
    centres.push(ramp(m, r.centresMonth1, r.centreTargets));
    newC.push(m === 1 ? centres[0] : centres[m - 1] - centres[m - 2]);
  }
  const rows = [];
  for (let M = 1; M <= MONTHS; M++) {
    const y = Math.ceil(M / 12) - 1;
    const C = centres[M - 1], J = newC[M - 1];
    const D = conv(newC, pc.students, M), E = conv(newC, pc.borrowers, M);
    const F = conv(newC, pc.collections, M), H = conv(newC, pc.uplift, M), V = conv(newC, pc.graduates, M);
    const G = F * r.baseFeeRate;
    const K = r.centrePricing === 1 ? C * r.flatCentreFee : D * r.perStudentFee;
    const W = V * r.placedShare * r.placementFee;
    const X = ramp(M, 0, r.reactivatedTargets);
    const Y = X * r.instalment * r.reactivationFeeRate;
    const I = G + H + K + W + Y;
    const L = staffMonthly[y];
    const Mc = K * c.referredShare[y] * c.referralRate[y] + J * c.salesCommissionPerCentre[y];
    const N = c.centreMarketingPerYear[y] / 12 + D / r.studentsPerIntake * c.adsPerIntakePerCentre[y];
    const O = c.cloudPerMonth[y] + (E + X) * c.messagingPerBorrower[y] + K * c.paymentFeeRate[y];
    const P = c.officePerMonth[y] + c.travelPerFieldStaff[y] * fieldStaff[y] + c.legalPerYear[y] / 12;
    const Z = M <= 6 ? buildMonthly[M - 1] : 0;
    const Q = L + Mc + N + O + P + Z;
    const R = I - Q;
    rows.push({ M, year: y + 1, C, D, E, F, G, H, I, J, K, L, Mc, N, O, P, Q, R, V, W, X, Y, Z });
  }
  const d = c.ptpkPaymentDelayMonths;
  let cum = 0;
  rows.forEach((row, i) => {
    const lag = i - d >= 0 ? rows[i - d] : null;
    row.S = row.K + row.W + (lag ? lag.G + lag.H + lag.Y : 0);
    row.T = row.S - row.Q; cum += row.T; row.U = cum;
  });

  // ---- 5. Annual summary and KPIs ----
  const sum = (y, key) => rows.filter(rw => rw.year === y).reduce((a, rw) => a + rw[key], 0);
  const years = [1,2,3,4,5].map(y => ({
    year: y, centres: rows[12*y-1].C, students: sum(y,'D'), borrowers: rows[12*y-1].E,
    collections: sum(y,'F'), baseFee: sum(y,'G'), upliftFee: sum(y,'H'), centreFees: sum(y,'K'),
    placementFees: sum(y,'W'), reactivationFees: sum(y,'Y'), revenue: sum(y,'I'),
    staff: sum(y,'L'), commissions: sum(y,'Mc'), marketing: sum(y,'N'), techOpsBuild: sum(y,'O') + sum(y,'Z'),
    officeTravelLegal: sum(y,'P'), costs: sum(y,'Q'), profit: sum(y,'R'),
    yearEndCash: rows[12*y-1].U, headcount: headcount[y-1],
  }));
  const minCash = Math.min(...rows.map(rw => rw.U));
  return { rows, years, pc, kpis: {
    fundingNeeded: -minCash,
    monthOfLowestCash: rows.findIndex(rw => rw.U === minCash) + 1,
    firstProfitMonth: (rows.findIndex(rw => rw.R > 0) + 1) || null,
  }};
}
```

Engineering notes:
- Deep-clone `DEFAULTS` (or a preset) before editing; never mutate the shared object.
- Convert UI percentages (e.g. "85") to decimals (0.85) before calling `simulate`.
- Recalculate on every input change (debounce sliders ~50 ms). The engine runs 60 × 60 × 5 small loops, which is instant.

---

## 9. Acceptance tests (must pass before release)

Implement these as automated unit tests on `simulate()`. **Tolerance: ±0.01 RM** on every figure (±0 on counts).

### 9.1 Base scenario: annual revenue
| Year | Centres (YE) | Students | Borrowers (YE) | Collections | Base fee | Uplift fee | Centre fees | Placement fees | Reactivation fees | Total revenue |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 3 | 250 | 630 | 456,165.00 | 22,808.25 | 20,452.50 | 27,500.00 | 95,625.00 | 58,500.00 | 224,885.75 |
| 2 | 15 | 1,200 | 3,330 | 2,204,509.50 | 110,225.48 | 102,671.55 | 132,000.00 | 459,000.00 | 244,500.00 | 1,048,397.03 |
| 3 | 30 | 2,650 | 7,740 | 6,137,923.50 | 306,896.18 | 297,444.15 | 291,500.00 | 1,013,625.00 | 555,000.00 | 2,464,465.32 |
| 4 | 50 | 4,500 | 14,490 | 12,224,061.00 | 611,203.05 | 606,637.35 | 495,000.00 | 1,721,250.00 | 915,000.00 | 4,349,090.40 |
| 5 | 70 | 6,500 | 23,040 | 20,484,873.00 | 1,024,243.65 | 1,030,680.45 | 715,000.00 | 2,486,250.00 | 1,275,000.00 | 6,531,174.10 |
| **Total** | | **15,100** | | **41,507,532.00** | **2,075,376.60** | **2,057,886.00** | **1,661,000.00** | **5,775,750.00** | **3,048,000.00** | **14,618,012.60** |

### 9.2 Base scenario: annual costs, profit and cash
| Year | Staff | Commissions | Marketing | Tech, ops and platform build | Office, travel and legal | Total costs | Operating profit | Year-end cash | Headcount |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 186,300.00 | 1,500.00 | 35,000.00 | 126,657.50 | 42,000.00 | 391,457.50 | −166,571.75 | −194,710.85 | 9 |
| 2 | 734,850.00 | 8,970.00 | 84,000.00 | 36,362.50 | 48,000.00 | 912,182.50 | 136,214.53 | −144,719.85 | 13 |
| 3 | 1,386,900.00 | 18,431.25 | 143,000.00 | 74,065.00 | 54,000.00 | 1,676,396.25 | 788,069.08 | 504,902.15 | 16 |
| 4 | 1,759,500.00 | 32,275.00 | 210,000.00 | 120,467.50 | 66,000.00 | 2,188,242.50 | 2,160,847.90 | 2,486,302.05 | 23 |
| 5 | 2,090,700.00 | 42,175.00 | 250,000.00 | 176,117.50 | 72,000.00 | 2,630,992.50 | 3,900,181.60 | 6,174,278.58 | 28 |
| **Total** | **6,158,250.00** | **103,351.25** | **722,000.00** | **533,670.00** | **282,000.00** | **7,799,271.25** | **6,818,741.35** | | |

### 9.3 Base scenario: KPIs
| KPI | Expected |
|---|---|
| Funding needed | **300,948.10** |
| Lowest cash month | **18** |
| First profitable month | **7** |
| Platform build total (months 1–6) | **113,105.00** (31,085 / 22,085 / 28,585 / 10,450 / 10,450 / 10,450) |

### 9.4 Base scenario: monthly checkpoints
| M | C | J | D | E | F | G | H | K | V | W | X | Y | I | L | Mc | N | O | P | Z | Q | R | S | T | U |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 50 | 180 | 15,795 | 789.75 | 668.25 | 5,500 | 45 | 19,125 | 25 | 750 | 26,833 | 15,525 | 500 | 3,500 | 985 | 3,500 | 31,085 | 55,095 | −28,262 | 24,625 | −30,470 | −30,470 |
| 2 | 1 | 0 | 0 | 180 | 15,795 | 789.75 | 668.25 | 0 | 0 | 0 | 50 | 1,500 | 2,958 | 15,525 | 0 | 2,500 | 915 | 3,500 | 22,085 | 44,525 | −41,567 | 0 | −44,525 | −74,995 |
| 3 | 2 | 1 | 50 | 360 | 31,590 | 1,579.50 | 1,336.50 | 5,500 | 45 | 19,125 | 75 | 2,250 | 29,791 | 15,525 | 500 | 3,500 | 1,100 | 3,500 | 28,585 | 52,710 | −22,919 | 26,833 | −25,877 | −100,872 |
| 7 | 2 | 0 | 50 | 405 | 36,139.50 | 1,806.98 | 1,644.30 | 5,500 | 45 | 19,125 | 175 | 5,250 | 33,326.28 | 15,525 | 0 | 3,500 | 1,172.50 | 3,500 | 0 | 23,697.50 | 9,628.78 | 31,291 | 7,593.50 | −178,291 |
| 12 | 3 | 0 | 0 | 630 | 56,484 | 2,824.20 | 2,620.35 | 0 | 0 | 0 | 300 | 9,000 | 14,444.55 | 15,525 | 0 | 2,500 | 1,265 | 3,500 | 0 | 22,790 | −8,345.45 | 12,944.55 | −9,845.45 | −194,710.85 |
| 24 | 15 | 1 | 100 | 3,330 | 299,038.50 | 14,951.93 | 14,096.03 | 11,000 | 90 | 38,250 | 1,000 | 30,000 | 108,297.95 | 61,237.50 | 747.50 | 7,000 | 3,830 | 4,000 | 0 | 76,815 | 31,482.95 | 100,801.40 | 23,986.40 | −144,719.85 |
| 60 | 70 | 2 | 650 | 23,040 | 2,062,030.50 | 103,101.53 | 104,230.80 | 71,500 | 585 | 248,625 | 4,000 | 120,000 | 647,457.33 | 174,225 | 4,217.50 | 23,000 | 17,092.50 | 6,000 | 0 | 224,535 | 422,922.33 | 630,323.65 | 405,788.65 | 6,174,278.58 |

### 9.5 Scenario tests (5-year totals and KPIs, rounded to RM1)
| Scenario | Rev Y1 | Rev Y2 | Rev Y3 | Rev Y4 | Rev Y5 | 5-yr revenue | 5-yr costs | 5-yr profit | Funding needed | Lowest cash month | First profit month |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Base | 224,886 | 1,048,397 | 2,464,465 | 4,349,090 | 6,531,174 | 14,618,013 | 7,799,271 | 6,818,741 | 300,948 | 18 | 7 |
| Conservative | 108,064 | 399,170 | 888,980 | 1,605,705 | 2,430,384 | 5,432,303 | 7,544,666 | −2,112,363 | 2,395,128 | 59 | 9 |
| Optimistic | 482,175 | 2,441,329 | 5,717,019 | 9,839,296 | 14,452,465 | 32,932,284 | 8,358,392 | 24,573,892 | 112,746 | 6 | 5 |
| Base + flat RM1,000 centre pricing (`centrePricing = 1`) | 223,386 | 1,030,397 | 2,451,965 | 4,344,090 | 6,546,174 | 14,596,013 | 7,798,518 | 6,797,495 | 312,532 | 18 | 7 |
| Base + no founder/tech pay (`marketPayPhaseIn` all 0) | 224,886 | 1,048,397 | 2,464,465 | 4,349,090 | 6,531,174 | 14,618,013 | 3,869,721 | 10,748,291 | 194,711 | 12 | 7 |

Note on Conservative: the "first profitable month" is month 9 even though the 5-year total is a loss, because one early month is positive. This is why the optional "sustained break-even month" tile (§4.2) is useful.

---

## 10. Known simplifications (show in an "About this model" panel)

These are deliberate and must be kept so results match the spreadsheet:
1. **Fixed cohort grid:** each centre has 17 cohort slots starting 42 months before it joins, spaced by `12 / intakesPerYear`. In v1, lock `intakesPerYear` at 2 and keep `programmeMonths` and `graceMonths` in multiples of 6.
2. **Centres' intakes align with their joining month** (intakes at months 1, 7, 13… after joining).
3. **No centre closures.** Lowering a year's centre target below the previous year creates negative new centres; show a warning.
4. **Referral commission is approximated** as `referredShare × referralRate × centre fees`, ignoring the 24-month cap and tier mechanics.
5. **Borrowers are never removed** after repayment ends (loans run up to 120 months, longer than the 60-month horizon); declining repayment is captured by the falling repayment rates.
6. **Graduates placed from the month a centre joins** (its just-graduated cohort), using all students (not only PTPK-funded).
7. **No tax, depreciation or financing costs.** "Operating profit" is before tax.
8. **Months 7–12 have no dedicated tech staff** unless `marketPayPhaseIn[Y1] > 0`. Show a hint next to that input.

---

## 11. Content: assumption notes (info tooltips)

| Input | Tooltip text |
|---|---|
| Baseline 42% | PTPK's chairman reported about 42% of borrowers had made repayments (2024). Used as the agreed stepped baseline: 42% / 37% / 32%. |
| Students per intake 50 | Based on PTPK data: ~22,000 loans approved Jan–Aug 2025 across ~306 active centres, about 105–110 new PTPK students per centre per year. |
| Centres to 70 by Y5 | About 22% of the ~306 centres with active PTPK financing. |
| Instalment RM150 | Average loan ~RM15,500 repaid over up to 120 months at a 3% admin charge. |
| Grace 6 months | PTPK school leavers start repaying 6 months after completing. |
| Placement fee RM500 | To be validated with 5 employers in shortage sectors. |
| Reactivation 4,000 by Y5 | About 2% of PTPK's ~200,000 non-paying borrowers. |
| PTPK delay 2 months | Government payment timing assumption. |

Footer disclaimer on every view: *"Illustrative projection for discussion. Not a forecast or financial advice. Key assumptions (PTPK partnership, repayment uplift, employer placement fees) are unvalidated and are the subject of the 12-month pilot."*

---

## 12. Visual design

- **Tone:** clean, calm, investor-grade. White or very light background, one accent colour, generous spacing, no gradients or decorative effects.
- **Typography:** a modern sans-serif (e.g. Inter); tabular numerals for all figures; large KPI numbers.
- **Colours:** one fixed colour per revenue stream and cost category, used consistently across charts and tables; red only for negative values and the cash low point.
- **Number formats:** `RM1,234,567`; KPI tiles abbreviated (`RM14.6M`, `RM301k`); percentages to 0–1 decimal; months as "Month 18".
- **Responsive:** works from 1280 px laptops to projectors; the input panel collapses on narrow screens.
- **Accessibility:** WCAG AA contrast; keyboard-operable inputs; labels on every control; charts have text alternatives (the tables).

---

## 13. Technical requirements

| Area | Requirement |
|---|---|
| Stack | Single-page app: React + TypeScript (or plain JS), a charting library (e.g. Recharts or Chart.js), Tailwind or similar |
| Structure | `engine.(ts|js)` (pure, §8) · `presets.(ts|js)` (§6) · `inputs.(ts|js)` (schema §5: id, label, unit, min, max, step, tooltip) · UI components |
| State | All inputs in one state object; URL query string (compressed JSON, base64) for share links; optional `localStorage` for the last session |
| Performance | Full recalculation < 100 ms; no network calls after load |
| Exports | CSV (annual and monthly tables, full precision), PNG/PDF snapshot of the dashboard |
| Testing | Unit tests for §9 run on every build; a visible "Model check: matches spreadsheet ✓" badge when Base inputs reproduce §9.3 |
| Hosting | Static hosting; no backend; no personal data collected |

---

## 14. Build plan in Google AI Studio

1. **Step 1, engine first:** paste §7 and §8 and ask for `engine.js` exactly as given plus unit tests for §9. Run the tests. Do not continue until all pass.
2. **Step 2, inputs and presets:** generate the input schema (§5) and presets (§6), wired to the engine.
3. **Step 3, dashboard:** KPI tiles (§4.2), charts 1–5 (§4.3), tables (§4.4).
4. **Step 4, P1 features:** compare mode, presenter mode, share link, exports.
5. **Step 5, P2 features:** sensitivity tornado, per-centre economics chart, sustained break-even tile.
6. **Step 6, final check:** reset to Base and confirm every figure in §9.1–9.4 on screen.

Prompting tip: tell the model *"Use the engine code exactly as provided. Do not refactor the formulas. If anything seems inconsistent, ask rather than change it."*

---

## 15. Definition of done

- [ ] All §9 tests pass (±0.01 RM).
- [ ] Base, Conservative and Optimistic presets reproduce §9.5.
- [ ] Every input in §5 is editable, with tooltips, ranges and a "changed" indicator.
- [ ] KPIs, 5 charts and 3 tables update instantly on any change.
- [ ] Compare mode, presenter mode, share link and exports work.
- [ ] "About this model" panel lists §10; disclaimer shown.
- [ ] Works on a 1280 px laptop and a projector at 1920 px.

---

## 16. Glossary

| Term | Meaning |
|---|---|
| PTPK | Perbadanan Tabung Pembangunan Kemahiran, the government skills-training loan fund |
| TVET | Technical and vocational education and training |
| Cohort | Students who start in the same intake at the same centre |
| Baseline | Repayment rate PTPK would get anyway (42 / 37 / 32% by repayment year); uplift fees apply only above it |
| Uplift | Repayments collected above the baseline |
| Reactivation | Moving PTPK's existing non-paying borrowers onto payroll deduction |
| Grace period | Months after completing before repayment starts (6) |
| Funding needed | The deepest point of cumulative cash; the minimum external funding required |
| Market-pay phase-in | Share of market salary paid to founder and tech roles each year |
