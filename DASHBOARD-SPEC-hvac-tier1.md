# DASHBOARD-SPEC-hvac-tier1.md
# Operational Dashboard — General Manager / Active Owner
# Reads alongside MASTER-DASHBOARD.md — do not repeat master rules here

---

## Dashboard Identity
- Name:         HVAC Operational Dashboard
- Purpose:      Daily pulse monitoring — technician accountability, 
                call booking performance, and dispatch oversight
- Primary User: General Manager or owner still active in daily operations
- Access Level: Tier 1 — Operational
- Value Prop:   "Stop guessing if your techs are productive today."

---

## Color Theme
- --color-bg-primary:      #0F1117  (near black)
- --color-bg-secondary:    #1A1D27  (dark card background)
- --color-bg-tertiary:     #22263A  (hover/subtle fill)
- --color-accent-primary:  #F97316  (orange — energy, action)
- --color-accent-secondary:#3B82F6  (blue — data, information)
- --color-text-primary:    #F8FAFC
- --color-text-secondary:  #94A3B8
- --color-text-muted:      #475569
- --color-border:          #2D3148
- --color-border-strong:   #3D4266

## Font
- Display Font: "Plus Jakarta Sans" (Google Fonts)
- Body Font:    "Plus Jakarta Sans" (same family, weight variation)

---

## Pages / Routes
- /dashboard    → Overview: header KPIs + all widgets
- /technicians  → Full Truck Scoreboard expanded view
- /calls        → Full Call Tracker with hourly breakdown
- /dispatch     → Full-screen dispatch heat map
- /members      → Maintenance member management

---

## KPI Cards Required (top of dashboard — 4 cards)

1. Total Revenue Today
   - Source: invoices table, sum of total WHERE date = today
   - Format: formatCompact(cents) → "$4.2K"
   - Trend: vs same day last week | up = good
   - Size: LARGE (col-span-2 on desktop)

2. Jobs Completed Today
   - Source: jobs table, count WHERE date = today AND status = complete
   - Format: formatNumber → "14"
   - Trend: vs daily average this month | up = good
   - Size: Default

3. Booking Rate
   - Source: calls table, (booked / total_calls) * 100 for today
   - Format: formatPercent → "74%"
   - Trend: vs yesterday | up = good
   - Color override: green if >= 70%, red if < 70%
   - Size: Default

4. Active Maintenance Members
   - Source: members table, count WHERE status = active
   - Format: formatNumber → "318"
   - Trend: vs last month | up = good
   - Size: Default

---

## Widgets Required

### 1. Truck Scoreboard
- Type: Card grid (1 card per technician)
- Location: Below KPI cards, full width
- Each tech card shows:
  * Tech name + avatar initials
  * Revenue Today (formatCurrency)
  * Average Ticket (formatCurrency)
  * Jobs Completed (count)
  * Performance badge: 
    - Green "On Target" if revenue >= daily_target
    - Yellow "Below Target" if revenue >= 80% of daily_target
    - Red "Behind" if revenue < 80% of daily_target
  * Note: daily_target comes from technicians table
- Sort: by revenue descending by default
- Demo techs: Mike R., Dave T., Carlos M., Jason B., Luis P.
- Demo daily target: $900 per tech

### 2. Live Call Tracker
- Type: Stat widget + sparkline
- Location: Top right section (col-span-1)
- Shows:
  * Large booking rate % (color-coded: green/red per threshold)
  * Calls Received count
  * Appointments Booked count
  * Sparkline: booking rate per hour over last 8 hours
  * Threshold indicator: "Target: 70%"
- Refresh: simulate live updates every 30 seconds

### 3. Maintenance Member Ticker
- Type: Stat widget
- Location: Sidebar widget or right column
- Shows:
  * Active Members count (large, bold)
  * Renewals This Month
  * Up for Renewal (next 30 days) — shown in amber if > 20
  * Trend arrow vs last month
  * Small horizontal bar: renewed vs total up for renewal

### 4. First-Time Fix Rate Indicator
- Type: Visual gauge / indicator widget
- Location: Right column
- Shows:
  * Large circular percentage gauge (e.g., 87%)
  * Color: green if >= 85%, amber if 75-84%, red if < 75%
  * Callbacks today: count shown as red badge
  * Label: "First-Time Fix Rate"
  * Subtitle: "X callbacks today"

### 5. Geographic Dispatch Heat Map
- Type: Visual map (SVG-based — NO external map API)
- Location: Bottom of dashboard, full width, height: 400px
- Build as an SVG city grid divided into named zones:
  * North District, Downtown, Eastside, 
    Westside, South End, Industrial Park
  * Zone heat colors:
    - Red (#EF4444 at 60% opacity) = 4+ jobs active
    - Amber (#F59E0B at 60% opacity) = 2-3 jobs active
    - Green (#22C55E at 40% opacity) = 0-1 jobs active
  * Overlay 5 truck icons (🚛 or SVG truck) at mock coordinates
  * Each truck has a tooltip: tech name + current job type
  * Map has a legend: High Activity / Medium / Low
- Note: This is a decorative/demo visual, not a real map API

---

## Tables Required

### Technician Detail Table (on /technicians page)
Columns: Technician | Jobs Today | Revenue Today | Avg Ticket | 
         First Call | Last Call | Status | Performance
Default sort: Revenue Today descending
Row actions: View Full Day, Assign Job
Status values: Active (green), On Break (amber), Driving (blue), Done (gray)

---

## Unique Components

### PerformanceBadge
- Props: status: 'on-target' | 'below-target' | 'behind'
- Renders colored pill badge with icon
- on-target: green bg, checkmark icon, "On Target"
- below-target: amber bg, warning icon, "Below Target"  
- behind: red bg, X icon, "Behind"

### LiveIndicator
- A small pulsing green dot to show "live" data widgets
- Used on: Call Tracker, Dispatch Map
- CSS animation: pulse 2s infinite

### HeatZone (SVG component)
- Props: zone name, job count, onClick
- Renders colored SVG polygon with label
- Color computed from job count thresholds above

---

## Data Sources
- All data from Supabase tables:
  * jobs, invoices, technicians, calls, members
- For demo: use seed data from prisma/seed.ts
- Simulate live updates with setInterval + random variance (±5%)

---

## Special Business Logic

1. Booking Rate Calculation
   bookingRate = (appointmentsBooked / callsReceived) * 100
   Only count calls where call_type = 'inbound_service'
   Exclude: wrong numbers, existing appointment confirmations

2. First-Time Fix Rate
   firstTimeFixRate = (completedJobs - callbackJobs) / completedJobs * 100
   A "callback" = a job at the same address within 30 days 
   with callback_flag = true

3. Tech Performance Target
   daily_target is stored per technician in the technicians table
   Default: $900/day if no target is set
   
4. Overdue Callbacks Alert
   If callbacks today > 3, show a red banner alert at top of dashboard:
   "⚠️ X callbacks today — review technician performance"

---

## Demo Seed Data

Technicians:
- Mike R.    | target: $1,100 | today: $1,284 | jobs: 4 | ON TARGET
- Dave T.    | target: $900  | today: $876  | jobs: 3 | BELOW TARGET
- Carlos M.  | target: $900  | today: $1,050 | jobs: 5 | ON TARGET
- Jason B.   | target: $900  | today: $640  | jobs: 2 | BEHIND
- Luis P.    | target: $1,000 | today: $990  | jobs: 4 | ON TARGET

Call Tracker (today):
- Calls received: 32
- Appointments booked: 24
- Booking rate: 75%
- Hourly data: [58%, 62%, 70%, 74%, 80%, 77%, 75%, 75%] (8am-4pm)

Members:
- Active: 318
- Renewals this month: 12
- Up for renewal (30 days): 27

First-Time Fix:
- Rate: 87%
- Callbacks today: 3

Dispatch zones job counts:
- North District: 5 (red)
- Downtown: 3 (amber)
- Eastside: 4 (red)
- Westside: 1 (green)
- South End: 2 (amber)
- Industrial Park: 0 (green)
