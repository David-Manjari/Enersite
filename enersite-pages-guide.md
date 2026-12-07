# Enersite: Page Guide

What each page contains and how to reach it. The build prompt does not define an exact menu layout, so the navigation below is a proposed structure based on its sections (Live, Reports, Administration). Items marked *(implied)* are not listed in the prompt but are needed.

## Navigation map

```
Login (OIDC)
└── Site selector (top bar)
    ├── Site overview (home dashboard)
    │   └── Meter detail
    ├── Trends
    ├── Reports
    │   ├── Energy consumption
    │   ├── Demand & load profile
    │   ├── Power quality summary
    │   ├── Cost allocation
    │   ├── Data availability
    │   └── Meter comparison / ranking
    └── Administration (Admin only)
        ├── Setup wizard
        ├── Hierarchy editor
        ├── Assign meters
        ├── CSV import
        ├── Needs attention
        ├── Gateways
        ├── Meter templates
        ├── Tariffs
        ├── Users / roles / site access
        ├── Report schedules
        └── Audit log
```

Roles: Admin (everything), Analyst (view, trends, reports), Viewer (view only). All data is limited to the sites the user has access to.

---

## Entry and global elements

### Login *(implied)*
Sign-in through OIDC (Keycloak). After login the user lands on the Site overview of their default site.

### Site selector *(implied)*
Dropdown in the top bar. Lists only sites the user may access. Switching it reloads the current page for the chosen site. All day, week and month boundaries use that site's time zone.

---

## Live

### 1. Site overview (home dashboard)
**Contains**
- Meters online / offline count (based on last reading time and gateway status)
- Last values for key meters
- Today's energy total
- Current demand compared with yesterday
- Top 5 consumers
- Open data-quality issues

**Navigate**
- Open from the top-bar home link or after login.
- Click a meter in the online/offline list or the top 5 consumers to open its Meter detail.
- Click a data-quality issue to open the Data availability report.

### 2. Meter detail
**Contains**
- Live tiles: voltage, current, kW, kVA, power factor, frequency
- Tiles refresh automatically every 5 to 10 seconds
- Mini trends for the last 24 hours

**Navigate**
- Reached from the Site overview (meter lists, top 5 consumers) or from the hierarchy.
- From here, send a measurement to the Trends tool to look further back.

### 3. Trends
**Contains**
- Picker for any measurements from any meters
- Date range presets plus custom range
- Resolution chosen automatically from the range (raw, 1 min, 15 min, 1 h, 1 day)
- Multiple axes, overlay of the previous period, zoom and pan
- CSV export of exactly what is plotted
- Maximum 2,000 points per series

**Navigate**
- Main menu: Trends. Pick meters and measurements, set the range, then zoom with the mouse or touch.

---

## Reports

Every report page follows the same flow: **parameter form → on-screen view → export (PDF / XLSX / CSV) → save as definition → schedule by email.** Saved definitions are reachable from the report page; schedules are managed in Administration > Report schedules.

### 4. Energy consumption
Consumption by meter or by node subtree, grouped hourly, daily, weekly or monthly. Shows a stacked bar chart, a table, totals and a period-over-period comparison.

### 5. Demand & load profile
15-minute load profile line chart, peak demand with its timestamp, load factor, and a heat map (hour of day by weekday). Demand interval is configurable (5, 10, 15, 30, 60 min).

### 6. Power quality summary
Min / avg / max voltage per phase, voltage unbalance %, average power factor, THD min / avg / max, and frequency min / avg / max. Each item shows pass/fail against configurable limits (for example EN 50160 ±10% voltage).

### 7. Cost allocation
Applies a tariff to hourly energy and 15-minute demand. Shows cost per rate band, and allocates cost by node, tenant (occupant label) or cost center.

### 8. Data availability
Per meter: completeness %, list of gaps, device online history and gateway outages. Estimated periods are flagged here.

### 9. Meter comparison / ranking
Ranks meters or nodes against each other, optionally normalised by area (kWh/m²) or production unit.

**Navigate (all reports):** main menu: Reports, then pick the report. Fill in the form, run it, export or save it.

---

## Administration (Admin only)

Non-admins cannot open these pages and receive 403 on all write actions. Every change is recorded in the audit log.

Rules shown on screen in plain words:
- A meter measures one node. A meter on a building measures the whole building; a meter on an office measures that office only.
- A meter can be in one place at a time.
- Totals use top-level meters only, so an incomer plus its sub-meters is never double counted.
- A node that still has children or meters cannot be deleted until they are moved.

### 10. Setup wizard
Guided steps: create site → add buildings → add floors and rooms → assign meters → review. Each step shows what is left to do. Designed so a beginner can finish without help.

**Navigate:** Administration > Setup wizard, or offered automatically for a new empty site.

### 11. Hierarchy editor
Tree on the left, details on the right. Details show code, name, area (m²), occupant label, meter count and breadcrumbs. Actions: add child (only allowed node types from a short list), rename, drag to move, delete (blocked if not empty). Shows the **unmetered line** (parent minus the sum of its children) for any node with a meter. Empty states explain the next step, for example "No meters here yet: pick one from Unassigned".

**Navigate:** Administration > Hierarchy. Select a node in the tree to edit it on the right.

### 12. Assign meters
The "Unassigned" queue next to the tree. Pick a meter, a node and a template, then Save. Unmapped channel keys are mapped on the same screen. The UI warns before moving a meter, because its history moves with it and past reports change.

**Navigate:** Administration > Assign meters, or the Unassigned panel inside the hierarchy editor.

### 13. CSV import
Bulk import of rooms and meter assignments. A dry run lists all errors before anything is written.

**Navigate:** Administration > CSV import. Upload, review the dry-run result, fix the file, then confirm.

### 14. Needs attention
List of auto-created devices (Unassigned) and channels (Unmapped) that arrived from gateways. Links to Assign meters to resolve them.

**Navigate:** Administration > Needs attention.

### 15. Gateways
Gateway list with status, last seen and software version.

### 16. Meter templates
Editor for meter templates and their channels (key, display name, unit, kind, phase, aggregation, decimals, valid min/max). Seeded: Generic 3-phase, Single-phase, Schneider PM5xxx-style.

### 17. Tariffs
Editor for flat and time-of-use tariffs (weekday / weekend / holiday calendar), with optional demand charge.

### 18. Users / roles / site access
Manage users, assign roles (Admin, Analyst, Viewer) and which sites each user can access.

### 19. Report schedules
List and edit scheduled reports: report definition, cron time, time zone, recipients and format. Delivery follows the site's local time across DST changes.

### 20. Audit log
Read-only viewer of all changes: who, when, what, before and after values.

### Site edit form *(implied)*
Edit site name, IANA time zone and currency. Reached from Administration, site settings.

---

## Quick path examples

- **See why a meter looks wrong:** Site overview → click meter → Meter detail → Trends.
- **Monthly energy report by email:** Reports → Energy consumption → set parameters → Save as definition → Administration > Report schedules.
- **Set up a new building:** Administration > Setup wizard → add building, floors, rooms → assign meters → review.
- **Fix a new unknown device:** Administration > Needs attention → Assign meters → pick node and template → Save.
