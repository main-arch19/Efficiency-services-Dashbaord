# DASHBOARD-SPEC-hvac-tier2.md
# Strategic Dashboard — Owner / CEO
# Reads alongside MASTER-DASHBOARD.md — do not repeat master rules here
# NOTE: This dashboard INCLUDES everything in Tier 1 (hvac-tier1 spec)
#       PLUS the additional strategic modules listed below

---

## Dashboard Identity
- Name:         HVAC Strategic Intelligence Dashboard
- Purpose:      Profitability tracking, AI-driven forecasting, 
                and scalability planning for executive decision-making
- Primary User: Business Owner or CEO stepping out of daily operations
- Access Level: Tier 2 — Strategic (includes all of Tier 1)
- Value Prop:   "Know exactly when to hire your next tech or buy 
                 your next truck."

---

## Color Theme
- --color-bg-primary:      #060B18  (deep space black)
- --color-bg-secondary:    #0D1528  (dark navy card)
- --color-bg-tertiary:     #152035  (hover state)
- --color-accent-primary:  #10B981  (emerald green — profit, growth)
- --color-accent-secondary:#F59E0B  (gold — premium, strategic)
- --color-text-primary:    #F1F5F9
- --color-text-secondary:  #94A3B8
- --color-text-muted:      #475569
- --color-border:          #1E3A5F
- --color-border-strong:   #2563EB

## Font
- Display Font: "Outfit" (Google Fonts — clean, executive feel)
- Body Font:    "Outfit" (same family, weight variation)

---

## Pages / Routes
(Includes all Tier 1 routes PLUS:)
- /dashboard        → Strategic overview with executive KPIs
- /profitability    → Gross profit by job type breakdown
- /ad-attribution   → AI lead attribution and ROI by channel
- /labor            → Labor efficiency ratio and waste analysis
- /forecasting      → Capacity forecasting with weather overlay
- /clv              → Customer lifetime value tracker
- /simulator        → What-If profit simulator

---

## KPI Cards Required (top of dashboard — 6 cards)

1. Monthly Revenue
   - Source: profit_snapshots, current month total_revenue
   - Format: formatCompact → "$128.4K"
   - Trend: vs last month | up = good
   - Size: LARGE (col-span-2)

2. Net Profit (This Month)
   - Source: profit_snapshots, current month net_profit
   - Format: formatCompact → "$31.2K"
   - Trend: vs last month | up = good
   - Size: Default

3. Profit Margin
   - Source: profit_snapshots, current month profit_margin
   - Format: formatPercent → "24.3%"
   - Trend: vs last month | up = good
   - Color: green if >= 20%, amber if 15-19%, red if < 15%
   - Size: Default

4. Total Ad Spend
   - Source: ad_campaigns, sum of spend for current month
   - Format: formatCurrency → "$5,000"
   - Trend: vs last month | context dependent (see note)
   - Note: trend color based on ROAS — if ROAS improved, green
   - Size: Default

5. Blended ROAS
   - Source: calculated across all ad_campaigns current month
   - Format: formatPercent → "624%"
   - Subtitle: "$6.24 returned per $1 spent"
   - Trend: vs last month | up = good
   - Size: Default

6. Active Members
   - Source: members table, count active
   - Format: formatNumber → "318"
   - Trend: vs last month | up = good
   - Size: Default

---

## Strategic Modules Required

### MODULE 1: Gross Profit by Job Type
- Page: /profitability
- Type: Grouped bar chart + summary table
- Chart: Horizontal bar chart (easier to read job type labels)
  * Y-axis: Job types (AC Install, Furnace Repair, Duct Cleaning, 
             Heat Pump Install, Tune-Up, Emergency Service)
  * X-axis: Dollar amount (cents, formatted with formatCurrency on axis)
  * Three bars per job type: Revenue | COGS | Gross Profit
  * Highlight highest gross profit bar in gold accent color
  * Show profit margin % as a label on each Gross Profit bar
- Summary table below chart:
  Columns: Job Type | Avg Revenue | Avg COGS | Gross Profit | Margin %
  Sort: by Margin % descending
- Insight banner: "💡 [Job Type] delivers your highest margin at X%"

Demo data:
- AC Install:       Revenue $4,800 | COGS $2,100 | GP $2,700 (56%)
- Furnace Repair:   Revenue $1,200 | COGS $380  | GP $820  (68%) ← BEST
- Duct Cleaning:    Revenue $650   | COGS $180  | GP $470  (72%) ← BEST
- Heat Pump Install:Revenue $6,200 | COGS $3,100 | GP $3,100 (50%)
- Tune-Up:          Revenue $349   | COGS $85   | GP $264  (76%) ← BEST
- Emergency Service:Revenue $2,100 | COGS $620  | GP $1,480 (70%)

### MODULE 2: AI Lead Attribution
- Page: /ad-attribution
- Type: Table + ROI comparison chart
- Table columns: 
  Source | Leads | Closed Jobs | Revenue Generated | Avg Profit/Job | ROI %
  * Source icons: Google (G), Facebook (f), Mailer (✉), Yelp (Y), Referral (👥)
  * Highest ROI row: green left border + green badge "Best ROI"
  * Lowest ROI row: red left border + red badge "Review Budget"
  * Each row has an "AI Insight" text badge when applicable
- Bar chart: ROI % by source (sorted highest to lowest)
- "AI Insight" panel: a highlighted card below the table showing:
  "📊 Based on current data, shifting $500/month from [worst] 
   to [best] channel would increase projected profit by $X"

Demo data:
- Google Ads:  87 leads | 34 closed | $28,900 revenue | $580 avg | 903% ROI
- Facebook:    52 leads | 18 closed | $9,400 revenue  | $390 avg | 522% ROI
- Direct Mail: 23 leads | 12 closed | $4,200 revenue  | $280 avg | 280% ROI
- Yelp:        31 leads | 9 closed  | $3,800 revenue  | $320 avg | 211% ROI
- Referral:    44 leads | 38 closed | $19,200 revenue | $720 avg | ∞ (free) ← highlight

### MODULE 3: Labor Efficiency Ratio
- Page: /labor
- Type: Gauge chart + breakdown widgets
- Gauge: Donut-style showing efficiency % (77.9%)
  * Color zones: Green > 80%, Amber 65-79%, Red < 65%
  * Center text: large % value + "Efficiency" label
- Stat cards below gauge:
  * Billable Hours: 187 hrs (green)
  * Total Payroll Hours: 240 hrs
  * Waste Hours: 53 hrs (red) — with dollar cost: "$1,484 in unbilled labor"
  * Efficiency vs last week trend
- Weekly trend line chart: efficiency % over last 8 weeks
- Breakdown table: per technician efficiency %
  Columns: Technician | Billable Hrs | Payroll Hrs | Efficiency | Trend

Demo data:
- Billable hours this week: 187
- Total payroll hours: 240
- Waste hours: 53 ($28/hr avg = $1,484)
- Efficiency: 77.9%

### MODULE 4: Capacity Forecasting
- Page: /forecasting
- Type: Line chart with shaded areas
- Chart:
  * X-axis: Next 8 weeks (labeled "Week 1" through "Week 8" 
    with date ranges)
  * Y-axis: Job count
  * Blue line: Predicted demand (AI forecast)
  * Orange dashed line: Current technician capacity (flat line)
  * Where demand > capacity: shade area RED with label "⚠️ Hire Recommended"
  * Where demand < capacity: shade area lightly GREEN
  * Weather event markers: vertical dotted line at predicted heat/cold 
    events with icon label (🌡️ Heat Wave Week 6)
- Insight card: "At current growth rate, you'll need 1 additional 
  technician by [date]. Estimated cost to hire + onboard: $4,200"
- "Plan Ahead" action button linking to hiring checklist

Demo data (8-week forecast):
Week 1: Demand 42 | Capacity 45 | Under (green)
Week 2: Demand 44 | Capacity 45 | Under (green)
Week 3: Demand 46 | Capacity 45 | OVER (red) ← threshold
Week 4: Demand 51 | Capacity 45 | OVER (red)
Week 5: Demand 49 | Capacity 45 | OVER (red)
Week 6: Demand 67 | Capacity 45 | OVER (red) ← heat wave
Week 7: Demand 58 | Capacity 45 | OVER (red)
Week 8: Demand 52 | Capacity 45 | OVER (red)

### MODULE 5: Customer Lifetime Value (CLV)
- Page: /clv
- Type: Stat cards + donut chart + acquisition cost calculator
- Main stat: Average CLV = $4,200 (large, prominent, gold color)
- Donut chart: CLV breakdown by time period
  * Year 1:    $980  (23%)
  * Years 2-3: $1,450 (35%)
  * Years 4-5: $1,770 (42%)
  * Colors: use sequential shades of the accent colors
- Stat cards row:
  * Max Recommended Ad Spend Per Acquisition: $420 
    (= CLV * 10%, shown prominently in green)
  * New Customers This Month: 34
  * Projected 12-Month CLV from new customers: $14,280
  * Avg Repeat Visit Rate: 2.4 times/year
- Acquisition cost comparison table:
  Columns: Channel | Cost Per Acquisition | vs Max Recommended | Status
  Show green checkmark if cost < max, red X if cost > max

### MODULE 6: What-If Profit Simulator
- Page: /simulator
- Type: Interactive slider-based calculator
- Layout: Left side = sliders | Right side = live results panel
- 4 Sliders:
  1. Hourly Rate Adjustment
     Range: -$20 to +$20 | Default: $0 | Step: $1
     Label: "Adjust Technician Hourly Rate"
  2. Monthly Jobs Change
     Range: -20 to +20 | Default: 0 | Step: 1
     Label: "Change in Monthly Job Volume"
  3. Membership Growth
     Range: -10% to +10% | Default: 0% | Step: 0.5%
     Label: "Service Agreement Member Growth"
  4. Ad Budget Change
     Range: -$2,000 to +$2,000 | Default: $0 | Step: $100
     Label: "Monthly Ad Spend Adjustment"

- Results panel (updates live as sliders move):
  * Projected Annual Revenue    (large, formatted)
  * Projected Net Profit        (large, formatted)
  * Net Profit Margin           (formatted as %)
  * Delta vs Baseline: show +/- for each in green/red
  * Mini bar chart: Baseline vs Projected side by side
  * "What this means" plain-English summary:
    "At this rate, you'd generate an extra $X per year 
     and could afford to [hire 1 tech / buy 1 truck / etc.]"

- Baseline values (from current month):
  * Monthly Revenue: $128,400
  * Monthly Jobs: 148
  * Hourly Rate: $125/hr
  * Active Members: 318
  * Monthly Ad Spend: $5,000
  * Net Profit Margin: 24.3%

- Reset button: returns all sliders to default
- Save Scenario button: saves named scenarios (use localStorage or 
  Zustand for demo purposes)
- Show last 3 saved scenarios as comparison cards

---

## Tables Required

### Job Profitability Table (/profitability)
Columns: Job Type | Count | Avg Revenue | Avg COGS | Gross Profit | Margin %
Sort: Margin % descending | All rows sortable

### Ad Attribution Detail Table (/ad-attribution)
Columns: Source | Campaign | Leads | Closed | Revenue | Cost/Lead | ROI %
Sort: ROI % descending | Filter by: platform, date range

### Technician Efficiency Table (/labor)
Columns: Technician | Billable Hrs | Payroll Hrs | Efficiency % | 
         Waste Hrs | Waste Cost | Trend
Sort: Efficiency % ascending (worst first) | default sort

---

## Unique Components

### AIInsightCard
- Props: insight: string, type: 'opportunity' | 'warning' | 'info'
- Renders a highlighted card with AI sparkle icon ✨
- opportunity: green left border
- warning: amber left border
- info: blue left border
- Used across multiple pages for AI-generated recommendations

### ScenarioCard (simulator)
- Shows a saved what-if scenario
- Props: name, projectedRevenue, projectedProfit, margin, deltas
- Has "Load Scenario" and "Delete" buttons

### CapacityAlert
- A banner that appears on dashboard when demand forecast 
  exceeds capacity within 4 weeks
- Orange background, warning icon, "Capacity Alert" label
- Links to /forecasting page

### DeltaIndicator
- Reusable component for showing change vs baseline
- Props: value, format: 'currency' | 'percent' | 'number'
- Positive: green, up arrow, "+" prefix
- Negative: red, down arrow
- Neutral: gray, dash

---

## Data Sources
- profit_snapshots table: monthly P&L data
- ad_campaigns table: spend, leads, revenue attributed
- jobs table: job type, revenue, COGS per job
- technicians table: billable hours, payroll hours
- members table: CLV calculations, acquisition costs
- forecast_data table (or computed): capacity projections

---

## Special Business Logic

1. Gross Profit Per Job
   grossProfit = revenue - (labor_cost + parts_cost)
   Labor cost = technician_hours * hourly_rate (from job record)
   Parts cost = parts_cost field on job record

2. ROAS Calculation
   roas = (revenue_attributed / spend) * 100
   Display as percentage: "903%" not "9.03x"

3. CLV Calculation
   clv = avg_job_value * avg_jobs_per_year * avg_customer_lifespan_years
   Max ad spend per acquisition = clv * 0.10 (10% rule)

4. Capacity Forecast
   predicted_demand[week] = historical_avg[same_week_last_year] 
     * (1 + yoy_growth_rate)
     * weather_multiplier[week]
   weather_multiplier: heat wave = 1.4, cold snap = 1.3, 
                       normal = 1.0, mild = 0.85

5. Labor Efficiency
   efficiency = (billable_hours / total_payroll_hours) * 100
   waste_cost = waste_hours * avg_technician_hourly_rate
   avg_technician_hourly_rate = total_payroll_cost / total_payroll_hours

6. Simulator Projection
   adjusted_monthly_revenue = 
     base_revenue 
     * (adjusted_jobs / base_jobs) 
     * (adjusted_rate / base_rate)
     * (adjusted_members / base_members)
   
   ad_impact = (ad_budget_change / base_ad_spend) 
     * base_revenue * (base_roas / 100) * 0.5
     — use conservative 50% attribution to avoid over-projection
   
   projected_annual = (adjusted_monthly_revenue + ad_impact) * 12

---

## Demo Seed Data Notes
- Use 6 months of historical profit data (Jan–Jun current year)
- Show realistic seasonal patterns: Q1 slower, Q2/Q3 peak
- All demo numbers should be internally consistent:
  * Revenue / jobs / margins should add up correctly
  * ROAS should match revenue attributed vs spend
  * CLV calculation should produce the $4,200 figure shown
