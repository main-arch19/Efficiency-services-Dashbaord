# 🧠 MASTER-DASHBOARD.md
# Universal Dashboard Creation Rulebook
# Claude Code — Read this file before building ANY dashboard
# Version 1.0 | Do not modify without reviewing all dependent spec files

---

## 📌 HOW TO USE THIS FILE

This is the master rulebook for every dashboard built in this project.
It never changes between dashboards. For each new dashboard, a separate
DASHBOARD-SPEC-[name].md file will be provided with the unique requirements.

**Your build order is always:**
1. Read this file completely
2. Read the DASHBOARD-SPEC file for the specific dashboard
3. Check /src/types/ for existing types before creating new ones
4. Build — following every rule in this file without exception

---

## ⚙️ UNIVERSAL TECH STACK

| Layer              | Technology                          | Version  |
|--------------------|-------------------------------------|----------|
| Framework          | Next.js (App Router)                | 14.x     |
| Language           | TypeScript (strict mode)            | 5.x      |
| Styling            | Tailwind CSS                        | 3.x      |
| Charts             | Recharts                            | 2.x      |
| State Management   | Zustand                             | 4.x      |
| Database           | Supabase (PostgreSQL)               | latest   |
| Auth               | Supabase Auth                       | latest   |
| ORM                | Prisma                              | 5.x      |
| Forms              | React Hook Form + Zod               | latest   |
| Date Handling      | date-fns                            | 3.x      |
| Icons              | lucide-react                        | latest   |
| Notifications      | react-hot-toast                     | 2.x      |
| File Uploads       | react-dropzone                      | 14.x     |
| Animations         | tailwindcss-animate                 | latest   |

**NEVER introduce a new library without adding it here first.**
**NEVER use a library not on this list without explicit instruction.**

---

## 🗂️ UNIVERSAL FOLDER STRUCTURE

Every dashboard follows this exact structure — no exceptions:

```
/
├── MASTER-DASHBOARD.md         ← This file
├── DASHBOARD-SPEC-[name].md    ← Spec for current dashboard
├── .env.local                  ← Never commit
├── .env.example                ← Always keep updated
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── public/
│   └── assets/
├── src/
│   ├── app/                    ← Next.js App Router
│   │   ├── layout.tsx          ← Root layout with sidebar/header
│   │   ├── page.tsx            ← Redirects to /dashboard
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   └── [feature]/
│   │       └── page.tsx
│   ├── components/
│   │   ├── ui/                 ← Base reusable UI only
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Skeleton.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Table.tsx
│   │   │   ├── Tooltip.tsx
│   │   │   └── EmptyState.tsx
│   │   ├── charts/             ← All Recharts wrappers live here
│   │   │   ├── BarChart.tsx
│   │   │   ├── LineChart.tsx
│   │   │   ├── AreaChart.tsx
│   │   │   ├── DonutChart.tsx
│   │   │   ├── GaugeChart.tsx
│   │   │   └── SparklineChart.tsx
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── PageWrapper.tsx
│   │   │   └── DateRangePicker.tsx
│   │   ├── kpi/                ← KPI card components
│   │   │   ├── KPICard.tsx
│   │   │   ├── KPIGrid.tsx
│   │   │   └── KPITrend.tsx
│   │   └── [feature]/          ← Feature-specific components
│   ├── hooks/                  ← All data fetching logic
│   │   ├── useDateRange.ts
│   │   ├── useDashboard.ts
│   │   └── use[Feature].ts
│   ├── lib/
│   │   ├── supabase.ts
│   │   ├── prisma.ts
│   │   ├── api/                ← All external API calls
│   │   └── utils/
│   │       ├── currency.ts
│   │       ├── dates.ts
│   │       ├── calculations.ts
│   │       ├── formatters.ts
│   │       └── colors.ts
│   ├── store/
│   │   ├── dashboardStore.ts   ← Global filters, date range
│   │   └── uiStore.ts          ← Sidebar, modals, drawers
│   └── types/
│       ├── index.ts            ← Re-exports all types
│       └── [feature].ts        ← One file per domain
```

---

## 🎨 UNIVERSAL DESIGN SYSTEM

### Color Tokens
Every dashboard uses CSS variables defined in globals.css.
The spec file will provide the actual hex values — use these
variable names consistently everywhere:

```css
:root {
  --color-bg-primary:     /* Main page background */
  --color-bg-secondary:   /* Card/panel background */
  --color-bg-tertiary:    /* Hover states, subtle fills */
  --color-accent-primary: /* Primary brand color — CTAs, active states */
  --color-accent-secondary: /* Secondary accent — highlights */
  --color-text-primary:   /* Main body text */
  --color-text-secondary: /* Subtext, labels, captions */
  --color-text-muted:     /* Placeholder, disabled text */
  --color-border:         /* Default border color */
  --color-border-strong:  /* Emphasized borders */
  --color-success:        /* #22C55E or brand equivalent */
  --color-warning:        /* #F59E0B or brand equivalent */
  --color-danger:         /* #EF4444 or brand equivalent */
  --color-info:           /* #3B82F6 or brand equivalent */
}
```

### Status Colors (Universal — never override these)
```
Positive / Up    → #22C55E (green)
Negative / Down  → #EF4444 (red)
Warning / Watch  → #F59E0B (amber)
Neutral / Flat   → #6B7280 (gray)
Info / Active    → #3B82F6 (blue)
```

### Spacing Scale (8pt grid — strict)
```
2px   → space-0.5  (hairline dividers only)
4px   → space-1    (icon internal padding)
8px   → space-2    (tight inline spacing)
12px  → space-3    (compact elements)
16px  → space-4    (default element spacing)
24px  → space-6    (card internal padding)
32px  → space-8    (between card sections)
48px  → space-12   (between page sections)
64px  → space-16   (large section gaps)
96px  → space-24   (page-level vertical rhythm)
```

### Border Radius Scale
```
2px   → rounded-sm   (tags, badges)
4px   → rounded      (buttons, inputs)
8px   → rounded-lg   (cards, panels)
12px  → rounded-xl   (modals, large cards)
16px  → rounded-2xl  (hero elements)
9999px → rounded-full (pills, avatars)
```

### Shadow Scale
```
shadow-sm  → Subtle card lift
shadow-md  → Active/hover card state
shadow-lg  → Modals, dropdowns
shadow-xl  → Floating elements
```

---

## 📝 UNIVERSAL TYPOGRAPHY RULES

```
✅ DO:
- Use font sizes from the Tailwind scale only (text-xs through text-5xl)
- Use font-weight from: font-normal, font-medium, font-semibold, font-bold
- Use leading-tight for headlines, leading-relaxed for body text
- Use tracking-wide for uppercase labels and badges
- Truncate long strings with truncate or line-clamp-2

❌ DO NOT:
- Never use arbitrary font sizes like text-[13px]
- Never use font-weight 900 unless spec explicitly calls for it
- Never use font-light in data-dense UIs — it's unreadable at small sizes
- Never mix more than 2 font families on one dashboard
- Never center-align body text or table content
```

---

## 📊 CHART RULES (RECHARTS — MANDATORY)

These rules apply to EVERY chart in EVERY dashboard:

### The Non-Negotiables
```
✅ ALWAYS:
- Wrap every chart in a parent <div> with an EXPLICIT height class
  (e.g., className="h-64" or className="h-80") — Recharts renders
  at 0px without this. This is the #1 most common chart bug.
- Use <ResponsiveContainer width="100%" height="100%"> inside that div
- Add a <Tooltip> to every chart — always
- Add a <Legend> to charts with more than one data series
- Add axis labels to every BarChart and LineChart
- Use the brand's CSS color variables for all chart colors
- Add a loading skeleton while chart data is fetching
- Add an EmptyState component when chart data is empty
- Use tick formatting functions for currency (formatCurrency) 
  and percentages (formatPercent) on all axes

❌ NEVER:
- Never hardcode hex colors inside chart components — use color tokens
- Never render a chart without a wrapper div that has explicit height
- Never use a Pie chart for more than 5 data segments — use a Bar chart
- Never show a chart with no data without an empty state message
- Never use the default Recharts colors (#8884d8 etc) — always override
- Never place charts inside flex containers without explicit heights
- Never omit the dot={false} prop on dense LineCharts (>20 data points)
```

### Chart Component Template
Every chart component must follow this structure:
```tsx
// components/charts/[ChartName].tsx

interface [ChartName]Props {
  data: ChartDataType[]
  isLoading?: boolean
  height?: number  // default 256
}

export function [ChartName]({ data, isLoading, height = 256 }: [ChartName]Props) {
  if (isLoading) return <ChartSkeleton height={height} />
  if (!data.length) return <EmptyState message="No data available" />

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        {/* chart here */}
      </ResponsiveContainer>
    </div>
  )
}
```

### Chart Color Sequences (use in this order)
```
Series 1: var(--color-accent-primary)
Series 2: var(--color-accent-secondary)
Series 3: #22C55E  (green)
Series 4: #F59E0B  (amber)
Series 5: #8B5CF6  (purple)
Series 6: #EC4899  (pink)
```

---

## 🃏 KPI CARD RULES

Every KPI card must include ALL of the following:
```
✅ Required elements:
- Title / Label (text-sm, font-medium, text-secondary)
- Primary Value (text-3xl or text-4xl, font-bold)
- Trend Indicator (% change vs previous period)
  - Up arrow + green color if positive
  - Down arrow + red color if negative
  - Neutral dash if flat (< 0.5% change)
- Comparison label ("vs last month", "vs last week")
- Sparkline (optional but strongly recommended for time-series KPIs)
- Loading skeleton state
- Tooltip explaining what the metric measures

❌ Never:
- Never show a KPI without a trend/comparison — raw numbers alone 
  have no context
- Never use green for a metric where DOWN is good (e.g., callback rate,
  cost per lead) — these should be red when UP and green when DOWN
- Never truncate the primary value — use formatCompact() for large numbers
- Never show more than 6 KPI cards in a single row
```

### KPI Card Sizes
```
Large   → col-span-2, prominent — use for the single most 
          important metric on the page
Default → col-span-1 — standard KPI card
Small   → Compact version — used inside tables or sub-sections
```

---

## 📐 LAYOUT RULES

### Page Structure
Every dashboard page must follow this layout:
```
<PageWrapper>
  <PageHeader>           ← Title, subtitle, date range picker, export button
  <KPIGrid>              ← Top-level KPI cards (max 6)
  <PrimaryChartSection>  ← Main chart (widest, most important)
  <SecondaryGrid>        ← 2-3 secondary charts side by side
  <TableSection>         ← Data table (always last)
</PageWrapper>
```

### Grid System
```
✅ Standard layouts:
- 4-column KPI grid: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- 2-column chart split: grid grid-cols-1 lg:grid-cols-2
- 3-column chart split: grid grid-cols-1 lg:grid-cols-3
- Wide + narrow: grid grid-cols-1 lg:grid-cols-3 
  with primary taking col-span-2

❌ Never:
- Never put more than 4 charts on one row on desktop
- Never use fixed pixel widths for layout containers
- Never forget mobile breakpoints — every layout must work on 375px
```

### Sidebar
```
- Width: 240px expanded, 64px collapsed (icon-only mode)
- Collapsible on desktop, drawer on mobile
- Active nav item: accent color background, bold text
- Hover state: tertiary background
- Always show: logo at top, user avatar + name at bottom
- Nav items include: icon + label when expanded, icon-only when collapsed
```

### Header
```
- Height: 64px fixed
- Content: Page title (left), Date Range Picker + Export button (right)
- Sticky at top on scroll
- Show a subtle bottom border
- On mobile: hamburger menu replaces sidebar toggle
```

---

## ⚡ DATA & STATE RULES

### Data Fetching
```
✅ DO:
- All data fetching lives in /src/hooks/ as custom hooks
- Every hook returns: { data, isLoading, error, refetch }
- Use SWR or React Query pattern for caching
- Default date range = current month (on every page, on every load)
- Global date range filter lives in dashboardStore and applies 
  to ALL data on the current page simultaneously

❌ DO NOT:
- Never fetch data directly inside a component
- Never fetch on every render — use proper dependency arrays
- Never ignore the error state — always handle it
- Never show stale data without a "Last updated: X ago" label 
  on real-time or near-real-time data
- Never block the entire page on a slow data fetch — 
  load sections independently
```

### State Management (Zustand)
```
dashboardStore holds:
- dateRange: { start: Date, end: Date }
- presetRange: PresetRange (this_month | last_month | etc.)
- activePage: string
- filters: Record<string, any>

uiStore holds:
- sidebarOpen: boolean
- sidebarCollapsed: boolean
- activeModal: string | null
- isExporting: boolean
```

---

## 💰 CURRENCY & NUMBER FORMATTING

**This is mandatory — inconsistent formatting is the #1 visual 
quality issue in dashboards.**

```typescript
// ALWAYS use these helpers from /src/lib/utils/currency.ts

formatCurrency(cents)         // "$1,284.00"
formatCompact(cents)          // "$1.2K" or "$1.2M"
formatPercent(value)          // "24.3%"
formatPercent(value, 0)       // "24%" (no decimals)
formatNumber(value)           // "1,284" (comma-separated)
formatMultiplier(value)       // "4.5x"

// STORAGE RULE:
// All monetary values stored in DATABASE as CENTS (integers)
// Convert to dollars ONLY in the display layer
// dollarsToCents(100.50) → 10050  (for writes)
// centsToDollars(10050)  → 100.50 (for reads, before formatting)
```

---

## 📅 DATE & TIME RULES

```
✅ DO:
- Use date-fns for ALL date operations — no raw JS Date math
- Store all dates as ISO 8601 strings in UTC in the database
- Display dates in the user's local timezone
- Use these standard display formats:
  - Full date:    "Jun 15, 2025"        → format(date, 'MMM d, yyyy')
  - Short date:   "Jun 15"             → format(date, 'MMM d')
  - Month/Year:   "Jun '25"            → format(date, "MMM ''yy")
  - Time:         "2:34 PM"            → format(date, 'h:mm a')
  - Relative:     "3 hours ago"        → formatDistanceToNow()

❌ DO NOT:
- Never use new Date() for date arithmetic — use date-fns functions
- Never display raw ISO strings to users
- Never use MM/DD/YYYY format — use the formats above
- Never hardcode timezone assumptions
```

---

## ♿ ACCESSIBILITY RULES (NON-NEGOTIABLE)

```
✅ ALWAYS:
- All interactive elements must have aria-label or visible text
- Color alone must NEVER convey meaning — always pair with icon or text
  (e.g., don't just use red text to show overdue — add an icon too)
- All charts must have a text description or data table alternative
- Minimum touch target size: 44x44px on mobile
- Focus states must be visible (outline or ring) on all interactive elements
- Semantic HTML: use <main>, <nav>, <section>, <article> appropriately
- All images need alt text
- Form inputs need associated <label> elements

❌ NEVER:
- Never rely on color alone to communicate status
- Never remove focus outlines (outline: none without replacement)
- Never use click handlers on non-interactive elements (div, span)
  without role="button" and keyboard handler
- Never build tables without <thead>, <tbody>, proper <th> elements
```

---

## 📱 RESPONSIVE DESIGN RULES

```
Breakpoints (Tailwind defaults — never change these):
  sm:  640px   → Large phones landscape
  md:  768px   → Tablets portrait
  lg:  1024px  → Tablets landscape / small laptops
  xl:  1280px  → Desktop standard
  2xl: 1536px  → Large desktop / wide monitors

Rules:
✅ Design mobile-first — base styles = mobile, add md:/lg: for larger
✅ On mobile (< md): sidebar becomes a bottom sheet or drawer
✅ On mobile: KPI grid collapses to 1-2 columns
✅ On mobile: Charts take full width at reduced height (h-48)
✅ On mobile: Tables become horizontally scrollable with sticky 
   first column
✅ Test every page at 375px, 768px, 1280px, 1440px widths

❌ Never use fixed pixel widths on layout containers
❌ Never hide critical KPIs on mobile — reduce size instead
❌ Never let charts overflow their containers on any screen size
```

---

## 🔄 LOADING & ERROR STATES

**Every single data-dependent component needs all three states:
loading, error, and empty. No exceptions.**

### Loading Skeletons
```
- KPI Card skeleton: pulse animation, matches card dimensions exactly
- Chart skeleton: gray rounded rectangle at chart height
- Table skeleton: 5 rows of gray bars
- Use Tailwind's animate-pulse on all skeletons
- Skeleton color: bg-gray-200 dark:bg-gray-700

// Skeleton components live in: /src/components/ui/Skeleton.tsx
```

### Error States
```
- Show inside the component that failed, not as a full-page error
- Display: warning icon + short message + "Try Again" button
- Log errors to console in development
- Never show raw error messages or stack traces to users
- Message format: "Unable to load [data name]. Please try again."
```

### Empty States
```
- Show when data exists but no results match the current filters
- Show when a new user has no data yet (onboarding state)
- Include: icon + headline + subtext + optional action button
- Onboarding empty state should suggest the first action to take
- Filter empty state should suggest clearing filters
```

---

## 📋 TABLE RULES

Every data table must include:
```
✅ Required:
- Column headers with sort indicators (↑↓) on sortable columns
- Alternating row backgrounds (subtle — bg-gray-50 on every other row)
- Hover state on rows (bg-gray-100 or equivalent)
- Pagination (default 25 rows per page)
- Row count label: "Showing 1–25 of 142 results"
- At least one action per row (view, edit, or expand)
- Status badges (colored, never just text)
- Loading skeleton (5 rows of placeholder bars)
- Empty state when no results

✅ For financial tables specifically:
- Currency columns must be right-aligned
- Text columns left-aligned
- Number columns right-aligned
- Date columns center-aligned
- Status columns center-aligned

❌ Never:
- Never show more than 8 columns on desktop without a scroll
- Never show more than 4 columns on mobile
- Never use a table for data with fewer than 3 rows — use a list instead
- Never omit the row count / pagination info
```

---

## 🔔 NOTIFICATION & FEEDBACK RULES

```
Toast notifications (react-hot-toast):
- Success: green, auto-dismiss after 3 seconds
- Error: red, auto-dismiss after 5 seconds (longer for errors)
- Loading: spinner, dismissed manually when action completes
- Position: bottom-right on desktop, bottom-center on mobile

When to use toasts:
✅ After successful form submission
✅ After successful data export
✅ After a destructive action is completed
✅ When a background sync completes

When NOT to use toasts:
❌ For validation errors (show inline next to the field)
❌ For empty states (show inside the component)
❌ For loading states (use skeleton instead)
❌ For critical errors that need user action (use a modal or banner)
```

---

## 🚀 PERFORMANCE RULES

```
✅ DO:
- Lazy load charts and heavy components below the fold
- Use Next.js Image component for all images
- Memoize expensive calculations with useMemo
- Memoize stable callbacks with useCallback
- Paginate all table data — never load more than 100 rows at once
- Use Suspense boundaries around async components
- Debounce search/filter inputs (300ms)

❌ DO NOT:
- Never import an entire library when only using one function
  (e.g., import { format } from 'date-fns' NOT import * as dateFns)
- Never run expensive calculations inside render without memoization
- Never load all historical data at once — use date range filtering
- Never use useEffect for data that should be in a custom hook
- Never create new object/array references in render (causes re-renders)
```

---

## 🔐 SECURITY RULES

```
✅ ALWAYS:
- All API keys in environment variables — never in code
- Validate all user inputs with Zod schemas before processing
- Use Supabase Row Level Security (RLS) on all tables
- Sanitize any user-generated content before display
- Use HTTPS for all external API calls
- Add rate limiting to all API routes

❌ NEVER:
- Never commit .env.local or any file with real credentials
- Never expose service role keys to the client
- Never trust client-side data without server-side validation
- Never use dangerouslySetInnerHTML without sanitization
- Never log sensitive data (tokens, passwords, PII) to console
```

---

## ✅ DEFINITION OF DONE

Before ANY feature or component is marked complete, verify ALL of these:

### Code Quality
- [ ] TypeScript — zero `any` types, all interfaces defined in /types/
- [ ] No unused imports or variables
- [ ] No hardcoded values — all from constants, env vars, or props
- [ ] No `console.log` statements
- [ ] Component props have explicit TypeScript interfaces

### UI & Design
- [ ] Matches the design spec exactly — colors, spacing, typography
- [ ] Loading skeleton shown during data fetch
- [ ] Error state handled with retry option
- [ ] Empty state shown when no data
- [ ] Responsive — tested at 375px, 768px, and 1280px
- [ ] All currency values use formatCurrency() helper
- [ ] All dates use date-fns and the approved format functions
- [ ] Hover and focus states work on all interactive elements

### Charts Specifically
- [ ] Parent div has explicit height class
- [ ] Tooltip present and shows correct formatted values
- [ ] Legend present if more than one data series
- [ ] Axis labels formatted (not raw numbers)
- [ ] Empty state when data is empty
- [ ] Loading skeleton at correct height

### Tables Specifically
- [ ] Column sorting works
- [ ] Pagination present and functional
- [ ] Row count label accurate
- [ ] Currency/number columns right-aligned
- [ ] Horizontally scrollable on mobile

### Accessibility
- [ ] All interactive elements have aria-labels
- [ ] Status not conveyed by color alone
- [ ] Keyboard navigable
- [ ] Focus states visible

---

## 🚫 UNIVERSAL DO'S AND DON'TS

### ✅ THE DO'S

```
DO use TypeScript strict mode on every file
DO define types before building components
DO build reusable components — if you write the same JSX twice, 
   extract it into a component
DO use the global date range filter from dashboardStore for 
   every data query
DO show data trends — a number without context is useless
DO use consistent color meaning: green = good, red = bad, 
   amber = warning (EXCEPT when up is bad — flip accordingly)
DO add export functionality to every data table and main chart
DO label every chart axis — users should never have to guess 
   what a unit represents
DO use formatCompact() for large numbers in KPI cards 
   ($1.2M not $1,284,932)
DO show a "Last synced: X ago" timestamp on any real-time data
DO build the mobile layout first, then add desktop enhancements
DO write self-documenting code — name variables and functions 
   clearly so comments are rarely needed
DO keep components small — if a file exceeds 200 lines, 
   split it into smaller components
```

### ❌ THE DON'TS

```
DON'T use any type in TypeScript — find the correct type
DON'T hardcode colors, hex values, or pixel values inline — 
     use the design token variables
DON'T put business logic inside components — it belongs in 
     hooks or utils
DON'T build a chart without its loading and empty states — 
     non-negotiable
DON'T use green for a metric where an increase is bad 
     (callback rate, customer complaints, cost per lead)
DON'T show raw database IDs or technical strings to users
DON'T build a form without validation (Zod) and error messages
DON'T use a modal for destructive actions without a confirmation step
DON'T let a page load block on a slow secondary data fetch — 
     load independently
DON'T create a new component file for every tiny UI element — 
     use the existing /ui/ components
DON'T use arbitrary Tailwind values like w-[347px] — 
     use the scale
DON'T omit the comparison/trend on KPI cards — 
     a number alone has no meaning
DON'T display error stack traces or technical error messages 
     to end users
DON'T build desktop-only layouts — every screen must work on mobile
DON'T repeat yourself — if logic appears twice, extract it
```

---

## 📄 DASHBOARD SPEC FILE TEMPLATE

When creating a new dashboard, create a new file using this template:

```md
# DASHBOARD-SPEC-[name].md
# Specific configuration for the [Dashboard Name] dashboard

## Dashboard Identity
- Name: 
- Purpose: 
- Primary User: (e.g., General Manager, CEO, Technician)
- Access Level: (e.g., Tier 1 Operational, Tier 2 Strategic)

## Color Theme Overrides
(Leave blank to use master defaults)
- --color-bg-primary: 
- --color-accent-primary: 
- --color-accent-secondary: 

## Font Override
(Leave blank to use project default)
- Display Font: 
- Body Font: 

## Pages / Routes
- /dashboard        → [Description]
- /[route]          → [Description]

## KPI Cards Required
(List each KPI with: name, data source, format type, 
 trend direction: up=good or up=bad)
1. [KPI Name] | source | currency/percent/number | up=good
2. 

## Charts Required
(List each chart with: title, type, x-axis, y-axis, data source)
1. [Chart Title] | bar/line/area/donut | x | y | source
2. 

## Tables Required
(List each table with: title, columns, default sort, actions)
1. 

## Unique Components
(Any components not covered by the master file)
1. 

## Data Sources / API Connections
- 

## Special Business Logic
(Any calculation or rule unique to this dashboard)
- 

## Demo / Seed Data Notes
- 
```

---

## 🔢 VERSION HISTORY

| Version | Date       | Changes                          |
|---------|------------|----------------------------------|
| 1.0     | 2025-06    | Initial master file created      |

---

*This file is the single source of truth for all dashboard builds.*
*Every rule here exists because of a real problem encountered.*
*When in doubt — follow the rule. When the rule is wrong — update it here.*
