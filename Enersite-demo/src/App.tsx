import { useEffect, useMemo, useState } from "react";

type Role = "Admin" | "Analyst" | "Viewer";
type PageId =
  | "overview" | "meter-detail" | "trends"
  | "energy" | "demand" | "quality" | "cost" | "availability" | "ranking"
  | "setup" | "hierarchy" | "assign" | "import" | "attention" | "gateways"
  | "templates" | "tariffs" | "users" | "schedules" | "audit" | "site-settings";

type NavItem = { id: PageId; label: string; icon: string };
const navGroups: { title: string; items: NavItem[] }[] = [
  { title: "LIVE", items: [
    { id: "overview", label: "Site overview", icon: "◫" },
    { id: "meter-detail", label: "Meter detail", icon: "⌁" },
    { id: "trends", label: "Trends", icon: "⌁" },
  ] },
  { title: "REPORTS", items: [
    { id: "energy", label: "Energy consumption", icon: "◷" },
    { id: "demand", label: "Demand & load profile", icon: "⌁" },
    { id: "quality", label: "Power quality", icon: "◇" },
    { id: "cost", label: "Cost allocation", icon: "$" },
    { id: "availability", label: "Data availability", icon: "◉" },
    { id: "ranking", label: "Meter comparison", icon: "↗" },
  ] },
  { title: "ADMINISTRATION", items: [
    { id: "setup", label: "Setup wizard", icon: "✧" },
    { id: "hierarchy", label: "Hierarchy editor", icon: "⌘" },
    { id: "assign", label: "Assign meters", icon: "⊞" },
    { id: "import", label: "CSV import", icon: "⇧" },
    { id: "attention", label: "Needs attention", icon: "⚑" },
    { id: "gateways", label: "Gateways", icon: "⌁" },
    { id: "templates", label: "Meter templates", icon: "▤" },
    { id: "tariffs", label: "Tariffs", icon: "€" },
    { id: "users", label: "Users & access", icon: "♙" },
    { id: "schedules", label: "Report schedules", icon: "◷" },
    { id: "audit", label: "Audit log", icon: "☷" },
    { id: "site-settings", label: "Site settings", icon: "⚙" },
  ] },
];

const pageTitles: Record<PageId, string> = {
  overview: "Site overview", "meter-detail": "Meter detail", trends: "Trends",
  energy: "Energy consumption", demand: "Demand & load profile", quality: "Power quality summary",
  cost: "Cost allocation", availability: "Data availability", ranking: "Meter comparison",
  setup: "Setup wizard", hierarchy: "Hierarchy editor", assign: "Assign meters",
  import: "CSV import", attention: "Needs attention", gateways: "Gateways",
  templates: "Meter templates", tariffs: "Tariffs", users: "Users & access",
  schedules: "Report schedules", audit: "Audit log", "site-settings": "Site settings",
};

const consumers = [
  { name: "Chiller plant", code: "BLD-A / HVAC", value: "1,284 kWh", percent: 84, color: "blue" },
  { name: "Production line 01", code: "BLD-B / PROD", value: "986 kWh", percent: 65, color: "violet" },
  { name: "Main building", code: "BLD-A / MAIN", value: "743 kWh", percent: 49, color: "teal" },
  { name: "Data centre", code: "BLD-C / IT", value: "612 kWh", percent: 40, color: "amber" },
  { name: "Office block", code: "BLD-A / OFF", value: "428 kWh", percent: 28, color: "rose" },
];

function App() {
  const [role, setRole] = useState<Role>("Admin");
  const [site, setSite] = useState("Northstar Manufacturing");
  const [activePage, setActivePage] = useState<PageId>(() => {
    const hash = window.location.hash.slice(1) as PageId;
    return hash in pageTitles ? hash : "overview";
  });
  const [toast, setToast] = useState("");

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.slice(1) as PageId;
      if (next in pageTitles) setActivePage(next);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const adminPage = navGroups[2].items.some((item) => item.id === activePage);
    const restrictedForViewer = role === "Viewer" && activePage !== "overview" && activePage !== "meter-detail";
    if ((role !== "Admin" && adminPage) || restrictedForViewer) {
      navigate("overview");
    }
  }, [role, activePage]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  function navigate(id: PageId) {
    setActivePage(id);
    window.location.hash = id;
  }

  const currentTitle = pageTitles[activePage];
  const visibleGroups = useMemo(() => {
    if (role === "Admin") return navGroups;
    if (role === "Analyst") return navGroups.slice(0, 2);
    return [{ ...navGroups[0], items: navGroups[0].items.filter((item) => item.id === "overview" || item.id === "meter-detail") }];
  }, [role]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => navigate("overview")} aria-label="Enersite home">
          <span className="brand-mark"><span /></span>
          <span className="brand-name">enersite<span className="brand-dot">.</span><small>ENERGY INTELLIGENCE</small></span>
        </button>
        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switch" onClick={() => setSite(site === "Northstar Manufacturing" ? "Harbour Offices" : "Northstar Manufacturing")}>
          <span className="workspace-icon">N</span>
          <span className="workspace-copy"><strong>{site}</strong><small>Enterprise site</small></span>
          <span className="chevron">⌄</span>
        </button>
        <div className="nav-scroll">
          {visibleGroups.map((group) => (
            <section className="nav-group" key={group.title}>
              <div className="nav-heading">{group.title}</div>
              {group.items.map((item) => (
                <button key={item.id} className={`nav-item ${activePage === item.id ? "active" : ""}`} onClick={() => navigate(item.id)}>
                  <span className="nav-icon">{item.icon}</span>
                  <span>{item.label}</span>
                  {item.id === "attention" && <span className="nav-count">3</span>}
                </button>
              ))}
            </section>
          ))}
        </div>
        <div className="sidebar-bottom">
          <div className="site-health"><span className="health-dot" /><span><b>All systems operational</b><small>Last synced just now</small></span></div>
          <button className="user-profile">
            <span className="avatar">JD</span>
            <span className="user-copy"><b>Jordan Davis</b><small>{role}</small></span>
            <span className="chevron">···</span>
          </button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumbs"><span>Northstar Group</span><span className="crumb-slash">/</span><b>{currentTitle}</b></div>
          <div className="topbar-actions">
            <label className="role-picker"><span>VIEW AS</span><select value={role} onChange={(event) => setRole(event.target.value as Role)} aria-label="Preview role"><option>Admin</option><option>Analyst</option><option>Viewer</option></select></label>
            <span className="topbar-divider" />
            <button className="icon-button" aria-label="Search"><SearchIcon /></button>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setToast("You're all caught up.")}><BellIcon /><i /></button>
            <span className="avatar top-avatar">JD</span>
          </div>
        </header>
        <div className="page-content">
          {activePage === "overview"
            ? <Overview onNavigate={navigate} />
            : <PageContent id={activePage} onNavigate={navigate} notify={setToast} />}
          <footer className="footer"><span>Enersite platform <span className="footer-version">v0.9.4</span></span><span>Data in site local time · Europe/London <i /> Secure connection</span></footer>
        </div>
      </main>
      {toast && <div className="toast"><span className="toast-check">✓</span>{toast}</div>}
    </div>
  );
}

function Overview({ onNavigate }: { onNavigate: (id: PageId) => void }) {
  return <>
    <div className="page-heading">
      <div><div className="eyebrow"><span className="eyebrow-dot" /> LIVE MONITORING <span className="eyebrow-separator">·</span> MONDAY, 12 MAY 2025</div><h1>Good morning, Jordan <span className="wave">✦</span></h1><p className="page-subtitle">Here’s what’s happening across your site today.</p></div>
      <div className="heading-actions"><button className="button button-quiet"><CalendarIcon /> Today <span className="button-caret">⌄</span></button><button className="button button-primary" onClick={() => onNavigate("energy")}><span>＋</span> Create report</button></div>
    </div>
    <div className="metric-grid">
      <MetricCard title="Energy today" value="8,429" unit="kWh" delta="8.2%" detail="vs. previous day" icon="↗" tone="blue" />
      <MetricCard title="Current demand" value="342" unit="kW" delta="4.6%" detail="vs. yesterday at this time" icon="⌁" tone="violet" />
      <MetricCard title="Meters online" value="42" unit="/ 45" delta="93.3%" detail="3 meters need attention" icon="◉" tone="green" />
      <MetricCard title="Estimated cost" value="£1,284" unit="" delta="On track" detail="of £1,650 daily budget" icon="£" tone="amber" />
    </div>
    <div className="dashboard-grid">
      <section className="card energy-card">
        <div className="card-heading"><div><h2>Energy consumption</h2><p>Hourly usage across all meters</p></div><div className="chart-legend"><span><i className="legend-blue" /> Today</span><span><i className="legend-muted" /> Yesterday</span><button className="tiny-select">Today <span>⌄</span></button></div></div>
        <div className="chart-summary"><strong>8,429 <small>kWh</small></strong><span className="positive">↗ 8.2% <i>vs. yesterday</i></span></div>
        <EnergyChart />
        <div className="chart-xlabels"><span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span><span>Now</span></div>
      </section>
      <section className="card consumers-card">
        <div className="card-heading"><div><h2>Top consumers</h2><p>Highest energy use today</p></div><button className="text-button" onClick={() => onNavigate("ranking")}>View all <span>→</span></button></div>
        <div className="consumer-list">{consumers.map((consumer, i) => <button className="consumer-row" key={consumer.name} onClick={() => onNavigate("meter-detail")}><span className={`consumer-rank ${i === 0 ? "rank-first" : ""}`}>{String(i + 1).padStart(2, "0")}</span><span className="consumer-info"><b>{consumer.name}</b><small>{consumer.code}</small><span className="consumer-track"><i className={consumer.color} style={{ width: `${consumer.percent}%` }} /></span></span><strong className="consumer-value">{consumer.value}</strong></button>)}</div>
      </section>
    </div>
    <div className="lower-grid">
      <section className="card meter-card">
        <div className="card-heading"><div><h2>Meter status</h2><p>Live connection and reading status</p></div><button className="text-button" onClick={() => onNavigate("availability")}>All meters <span>→</span></button></div>
        <div className="meter-status-summary"><span><i className="status-dot online" /> Online <b>42</b></span><span><i className="status-dot warning" /> Needs attention <b>2</b></span><span><i className="status-dot offline" /> Offline <b>1</b></span></div>
        <div className="table-wrap"><table><thead><tr><th>METER</th><th>LOCATION</th><th>LAST READING</th><th>STATUS</th><th /></tr></thead><tbody>
          <MeterRow name="Main incomer" code="MTR-001 · Schneider PM5560" location="Building A / Ground" reading="2 min ago" status="Online" onClick={() => onNavigate("meter-detail")} />
          <MeterRow name="Chiller plant" code="MTR-014 · Janitza UMG 96" location="Building A / Plant" reading="1 min ago" status="Online" onClick={() => onNavigate("meter-detail")} />
          <MeterRow name="Production line 01" code="MTR-022 · ABB M4M" location="Building B / Floor 1" reading="18 min ago" status="Delayed" onClick={() => onNavigate("meter-detail")} />
          <MeterRow name="Office sub-meter" code="MTR-031 · Generic 3-phase" location="Building A / Floor 2" reading="42 min ago" status="Offline" onClick={() => onNavigate("meter-detail")} />
        </tbody></table></div>
      </section>
      <section className="card issues-card">
        <div className="card-heading"><div><h2>Open issues <span className="issue-total">3</span></h2><p>Data quality needs a look</p></div><button className="more-button">···</button></div>
        <button className="issue-row" onClick={() => onNavigate("availability")}><span className="issue-icon issue-red">!</span><span><b>Meter offline</b><small>Office sub-meter · 42 min ago</small></span><span className="issue-arrow">↗</span></button>
        <button className="issue-row" onClick={() => onNavigate("availability")}><span className="issue-icon issue-amber">⌁</span><span><b>Reading gap detected</b><small>Production line 01 · 18 min ago</small></span><span className="issue-arrow">↗</span></button>
        <button className="issue-row" onClick={() => onNavigate("attention")}><span className="issue-icon issue-violet">＋</span><span><b>New device discovered</b><small>GW-04 · Needs assignment</small></span><span className="issue-arrow">↗</span></button>
        <button className="all-issues" onClick={() => onNavigate("availability")}>Review data availability <span>→</span></button>
      </section>
    </div>
  </>;
}

function MetricCard({ title, value, unit, delta, detail, icon, tone }: { title: string; value: string; unit: string; delta: string; detail: string; icon: string; tone: string }) {
  return <section className="card metric-card"><div className="metric-top"><span>{title}</span><span className={`metric-icon ${tone}`}>{icon}</span></div><div className="metric-value">{value}<small>{unit}</small></div><div className="metric-foot"><b className={tone === "amber" ? "neutral" : "positive"}>{delta}</b><span>{detail}</span></div><div className={`sparkline ${tone}`}><svg viewBox="0 0 100 24" preserveAspectRatio="none"><path d="M0 19 C10 18 12 13 20 15 S33 20 42 13 S54 15 63 8 S77 12 84 7 S94 9 100 3" /></svg></div></section>;
}

function EnergyChart() {
  return <div className="chart-area"><div className="chart-ylabels"><span>600</span><span>450</span><span>300</span><span>150</span><span>0</span></div><svg className="energy-chart" viewBox="0 0 720 190" preserveAspectRatio="none" aria-label="Hourly energy consumption chart"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#5576f6" stopOpacity=".2" /><stop offset="100%" stopColor="#5576f6" stopOpacity="0" /></linearGradient></defs><path className="grid-line" d="M0 10H720M0 50H720M0 90H720M0 130H720M0 170H720" /><path className="yesterday-line" d="M0 142 C25 140 32 137 52 139 S82 133 105 136 S139 141 160 136 S190 130 210 134 S245 135 265 128 S298 131 320 123 S355 129 375 120 S407 116 425 122 S460 114 480 117 S515 107 535 114 S570 112 590 105 S622 113 642 101 S680 109 720 90" /><path className="today-fill" d="M0 158 C22 156 37 151 53 154 S80 147 105 150 S135 153 158 143 S193 149 212 138 S242 140 264 130 S296 137 318 117 S347 119 370 109 S401 111 425 96 S455 101 477 83 S510 92 532 68 S563 81 585 59 S615 69 637 42 S674 55 698 30 L720 22 V190H0Z" /><path className="today-line" d="M0 158 C22 156 37 151 53 154 S80 147 105 150 S135 153 158 143 S193 149 212 138 S242 140 264 130 S296 137 318 117 S347 119 370 109 S401 111 425 96 S455 101 477 83 S510 92 532 68 S563 81 585 59 S615 69 637 42 S674 55 698 30 L720 22" /><circle cx="698" cy="30" r="4" className="chart-point" /><line x1="698" x2="698" y1="30" y2="190" className="chart-marker" /></svg></div>;
}

function MeterRow({ name, code, location, reading, status, onClick }: { name: string; code: string; location: string; reading: string; status: string; onClick: () => void }) {
  return <tr onClick={onClick} className="clickable-row"><td><div className="meter-name">{name}</div><div className="meter-code">{code}</div></td><td>{location}</td><td>{reading}</td><td><span className={`status-badge ${status.toLowerCase()}`}><i />{status}</span></td><td className="row-arrow">↗</td></tr>;
}

const reportConfig: Partial<Record<PageId, { intro: string; filters: string[]; metrics: [string, string, string][]; columns: string[]; rows: string[][] }>> = {
  energy: { intro: "Explore energy use by meter, building, or node for any reporting period.", filters: ["All buildings", "Last 30 days", "Daily"], metrics: [["Total consumption", "248,620 kWh", "+6.4% vs prior period"], ["Peak day", "12 May", "9,842 kWh"], ["Daily average", "8,287 kWh", "Across selected period"]], columns: ["PERIOD", "BUILDING A", "BUILDING B", "BUILDING C", "TOTAL"], rows: [["12 May", "3,840 kWh", "2,940 kWh", "1,649 kWh", "8,429 kWh"], ["11 May", "3,620 kWh", "2,760 kWh", "1,508 kWh", "7,888 kWh"], ["10 May", "3,210 kWh", "2,480 kWh", "1,402 kWh", "7,092 kWh"]] },
  demand: { intro: "Understand peak demand, load shape, and how efficiently your site uses power.", filters: ["All buildings", "Last 7 days", "15 min interval"], metrics: [["Peak demand", "486 kW", "Today at 11:45"], ["Load factor", "72.8%", "+2.1% vs last week"], ["Average demand", "354 kW", "Selected period"]], columns: ["DAY", "PEAK DEMAND", "TIME OF PEAK", "AVERAGE", "LOAD FACTOR"], rows: [["12 May", "486 kW", "11:45", "354 kW", "72.8%"], ["11 May", "462 kW", "14:30", "341 kW", "73.8%"], ["10 May", "438 kW", "10:15", "328 kW", "74.9%"]] },
  quality: { intro: "Review voltage, power factor, and harmonic quality against your site limits.", filters: ["All meters", "Last 24 hours", "All phases"], metrics: [["Within limits", "98.6%", "Across 42 active meters"], ["Voltage unbalance", "0.8%", "Limit < 2.0%"], ["Average power factor", "0.96", "Target ≥ 0.95"]], columns: ["MEASUREMENT", "MIN", "AVERAGE", "MAX", "LIMIT", "RESULT"], rows: [["Voltage · L1", "228.4 V", "234.8 V", "241.2 V", "207–253 V", "Pass"], ["Voltage · L2", "226.1 V", "233.9 V", "240.6 V", "207–253 V", "Pass"], ["Voltage · L3", "221.2 V", "232.1 V", "239.8 V", "207–253 V", "Pass"], ["THD · Voltage", "1.2%", "2.8%", "5.4%", "< 8.0%", "Pass"]] },
  cost: { intro: "Allocate energy and demand costs across buildings, tenants, or cost centres.", filters: ["Standard TOU tariff", "Last 30 days", "By building"], metrics: [["Total energy cost", "£18,429", "+3.2% vs prior period"], ["Peak charges", "£4,182", "22.7% of total"], ["Effective rate", "£0.074", "per kWh"]], columns: ["COST CENTRE", "OFF-PEAK", "SHOULDER", "PEAK", "TOTAL COST"], rows: [["Building A", "£3,842", "£2,415", "£2,804", "£9,061"], ["Building B", "£2,194", "£1,482", "£1,690", "£5,366"], ["Building C", "£1,864", "£1,142", "£996", "£4,002"]] },
  availability: { intro: "Find missing readings, device outages, and estimated data across your site.", filters: ["All buildings", "Last 7 days", "All statuses"], metrics: [["Data completeness", "98.6%", "42 of 45 meters reporting"], ["Open gaps", "12", "Across 3 meters"], ["Gateway uptime", "99.94%", "Across 6 gateways"]], columns: ["METER", "LOCATION", "COMPLETENESS", "LAST READING", "ISSUE"], rows: [["Office sub-meter", "Building A / Floor 2", "82.4%", "42 min ago", "Offline"], ["Production line 01", "Building B / Floor 1", "94.1%", "18 min ago", "Reading gap"], ["AHU meter 03", "Building C / Roof", "97.8%", "6 min ago", "Estimated data"]] },
  ranking: { intro: "Compare consumption by meter or node, with optional area or production normalisation.", filters: ["All buildings", "Last 30 days", "kWh"], metrics: [["Highest consumer", "Chiller plant", "38,412 kWh"], ["Site total", "248,620 kWh", "Across 42 meters"], ["Intensity", "42.6 kWh/m²", "Floor area normalised"]], columns: ["RANK", "METER / NODE", "CONSUMPTION", "SHARE", "INTENSITY"], rows: [["01", "Chiller plant", "38,412 kWh", "15.5%", "—"], ["02", "Production line 01", "31,804 kWh", "12.8%", "—"], ["03", "Main building", "26,122 kWh", "10.5%", "34.2 kWh/m²"], ["04", "Data centre", "22,940 kWh", "9.2%", "—"]] },
};

function PageContent({ id, onNavigate, notify }: { id: PageId; onNavigate: (id: PageId) => void; notify: (message: string) => void }) {
  const report = reportConfig[id];
  return <div className="page-heading detail-heading">
    <div><div className="eyebrow"><span className="eyebrow-dot" /> {id.startsWith("energy") || report ? "REPORTS" : id === "meter-detail" || id === "trends" ? "LIVE MONITORING" : "ADMINISTRATION"} <span className="eyebrow-separator">·</span> NORTHSTAR MANUFACTURING</div><h1>{pageTitles[id]}</h1><p className="page-subtitle">{report?.intro ?? getPageIntro(id)}</p></div>
    <div className="heading-actions">{report ? <><button className="button button-quiet" onClick={() => notify("Report definition saved.")}>☆ Save definition</button><button className="button button-primary" onClick={() => notify("Report refreshed with the latest readings.")}>Run report <span>→</span></button></> : id === "meter-detail" ? <button className="button button-primary" onClick={() => onNavigate("trends")}>Explore trends <span>→</span></button> : id === "setup" ? <button className="button button-primary" onClick={() => notify("Setup wizard started.")}>Continue setup <span>→</span></button> : <button className="button button-primary" onClick={() => notify(`${pageTitles[id]} action started.`)}>＋ {getActionLabel(id)}</button>}</div>
    {report ? <ReportPage id={id} config={report} notify={notify} /> : <SpecialPage id={id} onNavigate={onNavigate} notify={notify} />}
  </div>;
}

function getPageIntro(id: PageId) {
  const copy: Partial<Record<PageId, string>> = {
    "meter-detail": "Live readings and recent performance for a selected meter.",
    trends: "Plot measurements from any meter and compare usage over time.",
    setup: "A few guided steps to get your site ready for energy monitoring.",
    hierarchy: "Organise buildings, floors, and rooms, then see how meters map to your site.",
    assign: "Connect discovered meters to a location and channel template.",
    import: "Bulk import rooms and meter assignments with a safe dry run.",
    attention: "New devices and unmapped channels that need your attention.",
    gateways: "Monitor gateway connections, versions, and last-seen status.",
    templates: "Configure reusable meter channel and measurement mappings.",
    tariffs: "Set up flat or time-of-use rates and optional demand charges.",
    users: "Manage people, roles, and the sites they can access.",
    schedules: "Automate report delivery to your team by email.",
    audit: "A read-only history of changes made across this site.",
    "site-settings": "Configure site identity, time zone, and currency.",
  };
  return copy[id] ?? "Manage site configuration and review the latest information.";
}

function ReportPage({ id, config, notify }: { id: PageId; config: NonNullable<typeof reportConfig[PageId]>; notify: (message: string) => void }) {
  return <div className="detail-body">
    <div className="filter-bar">{config.filters.map((filter) => <button className="filter-select" key={filter}>{filter}<span>⌄</span></button>)}<span className="filter-updated">Updated just now</span></div>
    <div className="report-metrics">{config.metrics.map(([label, value, note]) => <div className="card report-metric" key={label}><span>{label}</span><b>{value}</b><small>{note}</small></div>)}</div>
    <section className="card report-chart-card"><div className="card-heading"><div><h2>{id === "demand" ? "Load profile" : id === "quality" ? "Measurement summary" : id === "cost" ? "Cost by rate band" : id === "availability" ? "Meter completeness" : id === "ranking" ? "Consumption ranking" : "Consumption by building"}</h2><p>Reporting period · 13 Apr – 12 May 2025</p></div><button className="tiny-select">Daily <span>⌄</span></button></div><div className="report-bars">{Array.from({ length: 28 }, (_, index) => <div className="bar-stack" key={index}><i style={{ height: `${25 + ((index * 37 + 21) % 70)}%` }} /><i style={{ height: `${14 + ((index * 19 + 10) % 48)}%` }} /><i style={{ height: `${10 + ((index * 13 + 7) % 24)}%` }} /></div>)}</div><div className="report-chart-labels"><span>13 Apr</span><span>20 Apr</span><span>27 Apr</span><span>04 May</span><span>12 May</span></div></section>
    <section className="card report-table-card"><div className="card-heading"><div><h2>Report details</h2><p>Breakdown for the selected period</p></div><div className="export-actions"><button className="button button-quiet" onClick={() => notify("CSV export prepared.")}>↓ CSV</button><button className="button button-quiet" onClick={() => notify("PDF export prepared.")}>↓ PDF</button><button className="button button-quiet" onClick={() => notify("XLSX export prepared.")}>↓ XLSX</button></div></div><div className="table-wrap"><table><thead><tr>{config.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{config.rows.map((row) => <tr key={row[0]}>{row.map((cell, j) => <td key={j}>{id === "quality" && j === row.length - 1 ? <span className="status-badge online"><i />{cell}</span> : id === "availability" && j === row.length - 1 ? <span className={`status-badge ${cell === "Offline" ? "offline" : "delayed"}`}><i />{cell}</span> : cell}</td>)}</tr>)}</tbody></table></div></section>
  </div>;
}

function SpecialPage({ id, onNavigate, notify }: { id: PageId; onNavigate: (id: PageId) => void; notify: (message: string) => void }) {
  if (id === "meter-detail") return <div className="detail-body">
    <div className="meter-detail-header card"><span className="meter-glyph">⌁</span><div><h2>Chiller plant <span className="status-badge online"><i />Online</span></h2><p>MTR-014 · Janitza UMG 96 · Building A / Plant room</p></div><span className="live-refresh"><i /> Live · refreshes every 5 sec</span></div>
    <div className="live-grid">{[["Voltage", "234.8", "V", "L1 · L2 · L3"], ["Current", "42.6", "A", "Phase average"], ["Active power", "86.4", "kW", "Total"], ["Apparent power", "92.1", "kVA", "Total"], ["Power factor", "0.94", "", "Lagging"], ["Frequency", "50.02", "Hz", "Grid"]].map(([label, value, unit, note]) => <div className="card live-tile" key={label}><span>{label}</span><b>{value}<small>{unit}</small></b><small>{note}</small><svg viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0 15 C12 14 16 6 25 10 S38 17 48 9 S64 13 73 6 S87 12 100 3" /></svg></div>)}</div>
    <section className="card report-chart-card"><div className="card-heading"><div><h2>Last 24 hours</h2><p>Active power · 15 minute resolution</p></div><button className="button button-quiet" onClick={() => onNavigate("trends")}>Open in trends ↗</button></div><EnergyChart /><div className="chart-xlabels"><span>00:00</span><span>04:00</span><span>08:00</span><span>12:00</span><span>16:00</span><span>20:00</span><span>Now</span></div></section>
  </div>;
  if (id === "trends") return <div className="detail-body"><div className="trend-controls card"><div className="trend-control"><span>METERS & MEASUREMENTS</span><button>Chiller plant · Active power <span>⌄</span></button></div><div className="trend-control"><span>DATE RANGE</span><button>Last 7 days <span>⌄</span></button></div><div className="trend-control"><span>RESOLUTION</span><button>15 minutes <span>⌄</span></button></div><button className="button button-primary" onClick={() => notify("Trend updated.")}>Update chart</button></div><div className="card report-chart-card trend-chart-card"><div className="card-heading"><div><h2>Active power</h2><p>Chiller plant · kW · 15 minute resolution</p></div><div className="chart-legend"><span><i className="legend-blue" /> Current period</span><span><i className="legend-muted" /> Previous period</span></div></div><EnergyChart /><div className="chart-xlabels"><span>06 May</span><span>07 May</span><span>08 May</span><span>09 May</span><span>10 May</span><span>11 May</span><span>12 May</span></div><div className="trend-note">Showing 672 points · capped at 2,000 points per series</div></div><div className="detail-callout"><span>ⓘ</span> Resolution is automatically selected based on the date range. Your export will include exactly the points shown in the chart.</div></div>;
  if (id === "setup") return <div className="detail-body"><div className="card setup-progress"><div className="step-list">{[["01", "Create your site", "Completed"], ["02", "Add buildings", "In progress"], ["03", "Add floors & rooms", "Up next"], ["04", "Assign meters", "Up next"], ["05", "Review setup", "Up next"]].map(([num, label, status], i) => <div className={`setup-step ${i === 1 ? "current" : i === 0 ? "complete" : ""}`} key={num}><span className="step-number">{i === 0 ? "✓" : num}</span><span><b>{label}</b><small>{status}</small></span>{i < 4 && <i className="step-line" />}</div>)}</div><div className="setup-main"><div className="setup-illustration">⌂</div><div className="eyebrow">STEP 2 OF 5</div><h2>Add your buildings</h2><p>Start with the main buildings on your site. You can add floors and rooms in the next step.</p><div className="form-field"><label>Building name</label><input defaultValue="Main building" /></div><div className="form-field"><label>Building code</label><input placeholder="e.g. BLD-A" /></div><button className="button button-primary" onClick={() => notify("Building added to setup.")}>＋ Add building</button></div></div></div>;
  if (id === "hierarchy") return <div className="detail-body split-panel"><section className="card tree-card"><div className="card-heading"><div><h2>Site structure</h2><p>3 buildings · 18 spaces</p></div><button className="button button-quiet" onClick={() => notify("Choose a building type to add.")}>＋ Add node</button></div><div className="tree-line"><b>⌂</b> Northstar Manufacturing <span>⌄</span></div>{["Building A", "Building B", "Building C"].map((building, index) => <div key={building}><button className={`tree-line tree-child ${index === 0 ? "selected" : ""}`} onClick={() => notify(`${building} selected.`)}><span>⌄</span><b>▦</b>{building}<small>{index === 0 ? "12" : index === 1 ? "8" : "5"} nodes</small></button>{index === 0 && <><div className="tree-line tree-grand"><span>⌄</span>▤ Ground floor <small>4 spaces</small></div><div className="tree-line tree-grand">　▤ Floor 1 <small>5 spaces</small></div><div className="tree-line tree-grand">　▤ Floor 2 <small>3 spaces</small></div></>}</div>)}</section><section className="card node-detail"><div className="card-heading"><div><div className="eyebrow">BUILDING</div><h2>Building A</h2></div><button className="more-button">···</button></div><div className="breadcrumb-tags">Northstar <span>›</span> Building A</div><div className="detail-fields">{[["Code", "BLD-A"], ["Area", "2,840 m²"], ["Occupant label", "Northstar Operations"], ["Meters", "8 assigned"]].map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}</div><div className="unmetered-card"><div><span className="eyebrow">UNMETERED LINE</span><b>1,240 kWh</b><small>Parent meter minus child meters · today</small></div><span className="unmetered-icon">◒</span></div><div className="detail-callout">ⓘ A meter on this building measures its whole area. Totals use top-level meters to prevent double counting.</div><button className="button button-quiet full-button" onClick={() => notify("Node editing is ready to connect to the API.")}>Edit building details</button></section></div>;
  if (id === "assign" || id === "attention") return <div className="detail-body"><div className="assignment-summary"><div className="card assignment-count"><span>Unassigned devices</span><b>3 <small>devices</small></b><p>Discovered from connected gateways</p></div><div className="card assignment-count"><span>Unmapped channels</span><b>7 <small>channels</small></b><p>Need a template mapping</p></div><div className="card assignment-tip"><span>ⓘ</span><div><b>Before you assign</b><p>A meter can only belong to one location. Moving a meter moves its history and may change past reports.</p></div></div></div><div className="card report-table-card"><div className="card-heading"><div><h2>Unassigned devices</h2><p>Choose a device to map it to your site</p></div><button className="button button-quiet" onClick={() => onNavigate("hierarchy")}>View hierarchy</button></div><div className="table-wrap"><table><thead><tr><th>DEVICE</th><th>GATEWAY</th><th>DISCOVERED</th><th>CHANNELS</th><th>ACTION</th></tr></thead><tbody>{[["GW04-MTR-028", "Gateway 04", "12 May, 09:42", "12 channels"], ["GW02-MTR-031", "Gateway 02", "11 May, 16:18", "8 channels"], ["GW06-MTR-035", "Gateway 06", "10 May, 11:05", "6 channels"]].map((r) => <tr key={r[0]}>{r.map((v, i) => <td key={i}>{v}</td>)}<td><button className="text-button" onClick={() => notify("Assignment form opened for this device.")}>Assign meter →</button></td></tr>)}</tbody></table></div></div></div>;
  if (id === "import") return <div className="detail-body"><div className="card import-card"><div className="upload-icon">⇧</div><h2>Import your site structure</h2><p>Upload a CSV with buildings, spaces, and meter assignments. We’ll validate it before anything is changed.</p><button className="button button-quiet" onClick={() => notify("CSV template download prepared.")}>↓ Download CSV template</button><label className="drop-zone"><input type="file" accept=".csv,text/csv" onChange={(e) => notify(e.target.files?.[0] ? `${e.target.files[0].name} selected for dry run.` : "Choose a CSV file.")} /><span className="upload-icon small">⇧</span><b>Drop your CSV here, or <em>browse files</em></b><small>CSV file · up to 10 MB</small></label><div className="import-note">Your file will be checked in a dry run first. Nothing will be saved until you review and confirm.</div></div></div>;
  if (id === "gateways" || id === "templates" || id === "tariffs" || id === "users" || id === "schedules" || id === "audit") {
    const rows: Record<string, string[][]> = {
      gateways: [["Gateway 01", "GW-NORTH-001", "Online", "12 May, 10:42", "v2.8.1"], ["Gateway 02", "GW-NORTH-002", "Online", "12 May, 10:42", "v2.8.1"], ["Gateway 03", "GW-NORTH-003", "Warning", "12 May, 10:31", "v2.7.4"], ["Gateway 04", "GW-NORTH-004", "Online", "12 May, 10:42", "v2.8.1"]],
      templates: [["Generic 3-phase", "12 channels", "Voltage, current, power", "System"], ["Single-phase", "6 channels", "Voltage, current, power", "System"], ["Schneider PM5xxx", "18 channels", "Power quality + energy", "System"]],
      tariffs: [["Standard TOU", "Time of use", "£0.074 / kWh", "£12.40 / kW", "Active"], ["Offices flat rate", "Flat rate", "£0.081 / kWh", "—", "Draft"]],
      users: [["Jordan Davis", "jordan@northstar.co.uk", "Admin", "3 sites"], ["Morgan Chen", "morgan@northstar.co.uk", "Analyst", "2 sites"], ["Alex Taylor", "alex@northstar.co.uk", "Viewer", "1 site"]],
      schedules: [["Monthly energy summary", "Energy consumption", "1st of month · 08:00", "3 recipients", "PDF"], ["Weekly demand report", "Demand & load profile", "Monday · 07:30", "2 recipients", "XLSX"]],
      audit: [["12 May, 10:34", "Jordan Davis", "Meter assigned", "MTR-014 → Chiller plant"], ["12 May, 09:42", "System", "Device discovered", "GW04-MTR-028"], ["11 May, 16:18", "Jordan Davis", "Tariff updated", "Standard TOU · rate change"], ["10 May, 14:02", "Morgan Chen", "Report scheduled", "Weekly demand report"]],
    };
    const heads: Record<string, string[]> = { gateways: ["GATEWAY", "IDENTIFIER", "STATUS", "LAST SEEN", "VERSION"], templates: ["TEMPLATE", "CHANNELS", "MEASUREMENTS", "TYPE"], tariffs: ["TARIFF", "TYPE", "ENERGY RATE", "DEMAND CHARGE", "STATUS"], users: ["NAME", "EMAIL", "ROLE", "SITE ACCESS"], schedules: ["REPORT", "DEFINITION", "SCHEDULE", "RECIPIENTS", "FORMAT"], audit: ["WHEN", "WHO", "ACTION", "DETAIL"] };
    return <div className="detail-body"><div className="card report-table-card"><div className="card-heading"><div><h2>{id === "audit" ? "Recent activity" : `${pageTitles[id]} list`}</h2><p>{id === "audit" ? "All changes are recorded with before and after values." : "Configuration for Northstar Manufacturing"}</p></div><button className="button button-primary" onClick={() => notify(`New ${pageTitles[id].toLowerCase()} form opened.`)}>＋ {getActionLabel(id)}</button></div><div className="table-wrap"><table><thead><tr>{heads[id].map((head) => <th key={head}>{head}</th>)}</tr></thead><tbody>{rows[id].map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{id === "gateways" && j === 2 ? <span className={`status-badge ${cell === "Online" ? "online" : "delayed"}`}><i />{cell}</span> : id === "tariffs" && j === 4 ? <span className={`status-badge ${cell === "Active" ? "online" : "delayed"}`}><i />{cell}</span> : id === "users" && j === 2 ? <span className="role-chip">{cell}</span> : cell}</td>)}</tr>)}</tbody></table></div></div></div>;
  }
  if (id === "site-settings") return <div className="detail-body"><div className="card settings-card"><div className="settings-section"><div><h2>Site details</h2><p>These details are used across reports and exports.</p></div><div className="settings-fields"><div className="form-field"><label>Site name</label><input defaultValue="Northstar Manufacturing" /></div><div className="form-field"><label>Time zone</label><select defaultValue="Europe/London"><option>Europe/London</option><option>Europe/Paris</option><option>America/New_York</option></select></div><div className="form-field"><label>Currency</label><select defaultValue="GBP (£)"><option>GBP (£)</option><option>EUR (€)</option><option>USD ($)</option></select></div><button className="button button-primary" onClick={() => notify("Site settings saved.")}>Save changes</button></div></div></div></div>;
  return <div className="detail-body"><div className="card empty-card"><div className="empty-icon">✧</div><h2>You're all set</h2><p>There’s nothing that needs your attention here right now.</p></div></div>;
}

function getActionLabel(id: PageId) {
  const actions: Partial<Record<PageId, string>> = { setup: "Continue setup", hierarchy: "Add node", assign: "Assign meter", import: "Upload CSV", attention: "Review devices", gateways: "Add gateway", templates: "New template", tariffs: "New tariff", users: "Invite user", schedules: "New schedule", audit: "Export log", "site-settings": "Save changes" };
  return actions[id] ?? "New";
}

function SearchIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>; }
function BellIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></svg>; }
function CalendarIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M7.5 3v4M16.5 3v4M3.5 10h17" /></svg>; }

export default App;
