import { useState } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #142b42;
    --surface: #ffffff;
    --surface2: #222120;
    --border: #2e2c2a;
    --accent: #e8794a;
    --accent2: #f0b048;
    --green: #4caf82;
    --red: #e05252;
    --blue: #5b8dee;
    --text: #000000;
    --muted: #7a756e;
    --font-head: 'arial', sans-serif;
    --font-body: 'DM Sans', sans-serif;
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font-body); }

  .dash { display: grid; grid-template-rows: auto 1fr; min-height: 100vh; }

  /* ── Header ── */
  .header {
    display: flex; align-items: center; justify-content: space-between;
    padding: 18px 32px; border-bottom: 1px solid var(--border);
    background: var(--surface); position: sticky; top: 0; z-index: 10;
  }
  .logo { font-family: var(--font-head); font-size: 1.25rem; font-weight: 800; letter-spacing: -0.5px; }
  .logo span { color: var(--accent); }
  .header-right { display: flex; align-items: center; gap: 14px; }
  .notif {
    width: 36px; height: 36px; border-radius: 50%; background: var(--surface2);
    border: 1px solid var(--border); display: grid; place-items: center; cursor: pointer;
    font-size: 1rem; transition: border-color 0.2s;
  }
  .notif:hover { border-color: var(--accent); }
  .avatar {
    width: 36px; height: 36px; border-radius: 50%;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    display: grid; place-items: center; font-family: var(--font-head);
    font-weight: 700; font-size: 0.85rem; color: #fff; cursor: pointer;
  }

  /* ── Layout ── */
  .body { display: grid; grid-template-columns: 240px 1fr; }

  /* ── Sidebar ── */
  .sidebar {
    background: var(--surface); border-right: 1px solid var(--border);
    padding: 28px 16px; display: flex; flex-direction: column; gap: 4px;
    position: sticky; top: 57px; height: calc(100vh - 57px); overflow-y: auto;
  }
  .nav-label {
    font-size: 0.65rem; letter-spacing: 2px; text-transform: uppercase;
    color: var(--muted); padding: 16px 12px 8px; font-weight: 600;
  }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 10px 12px;
    border-radius: 8px; cursor: pointer; font-size: 0.875rem; font-weight: 400;
    color: var(--muted); transition: all 0.15s; border: 1px solid transparent;
  }
  .nav-item:hover { background: var(--surface2); color: var(--text); }
  .nav-item.active {
    background: rgba(232,121,74,0.12); color: var(--accent);
    border-color: rgba(232,121,74,0.25); font-weight: 500;
  }
  .nav-item .icon { font-size: 1rem; width: 20px; text-align: center; }

  /* ── Main ── */
  .main { padding: 32px; display: flex; flex-direction: column; gap: 28px; overflow-y: auto; }

  .page-title { font-family: var(--font-head); font-size: 1.5rem; font-weight: 700; }
  .page-sub { color: var(--muted); font-size: 0.85rem; margin-top: 4px; }

  /* ── Stat Cards Row ── */
  .stat-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }

  .stat-card {
    background: var(--surface); border: 1px solid var(--border); border-radius: 14px;
    padding: 22px 22px 18px; position: relative; overflow: hidden; transition: border-color 0.2s;
  }
  .stat-card:hover { border-color: #3e3b37; }
  .stat-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: var(--card-color, var(--accent));
  }
  .stat-card .card-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 1.5px; color: var(--muted); font-weight: 600; }
  .stat-card .card-value { font-family: var(--font-head); font-size: 2.2rem; font-weight: 800; margin: 8px 0 4px; line-height: 1; }
  .stat-card .card-delta { font-size: 0.78rem; display: flex; align-items: center; gap: 4px; }
  .stat-card .card-icon {
    position: absolute; top: 18px; right: 18px; width: 36px; height: 36px;
    border-radius: 8px; display: grid; place-items: center; font-size: 1.1rem;
    background: rgba(255,255,255,0.05);
  }
  .up { color: var(--green); }
  .down { color: var(--red); }

  /* ── Section titles ── */
  .section-header {
    display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px;
  }
  .section-title { font-family: var(--font-head); font-size: 1rem; font-weight: 700; }
  .section-sub { font-size: 0.78rem; color: var(--muted); margin-top: 2px; }
  .btn-sm {
    font-size: 0.75rem; padding: 6px 14px; border-radius: 6px; border: 1px solid var(--border);
    background: var(--surface2); color: var(--muted); cursor: pointer; font-family: var(--font-body);
    transition: all 0.15s;
  }
  .btn-sm:hover { border-color: var(--accent); color: var(--accent); }

  /* ── Two‑col grid ── */
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
  .three-col { display: grid; grid-template-columns: 2fr 1fr; gap: 20px; }

  /* ── Panel ── */
  .panel {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; padding: 24px;
  }

  /* ── Profile Card ── */
  .profile-card {
    display: flex; align-items: center; gap: 20px;
    background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 24px;
    position: relative; overflow: hidden;
  }
  .profile-card::after {
    content: ''; position: absolute; right: -40px; top: -40px;
    width: 160px; height: 160px; border-radius: 50%;
    background: radial-gradient(circle, rgba(232,121,74,0.12), transparent 70%);
  }
  .profile-avatar {
    width: 72px; height: 72px; border-radius: 50%; flex-shrink: 0;
    background: linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%);
    display: grid; place-items: center; font-family: var(--font-head);
    font-size: 1.8rem; font-weight: 800; color: #fff;
    box-shadow: 0 0 0 4px rgba(232,121,74,0.2);
  }
  .profile-info { flex: 1; }
  .profile-name { font-family: var(--font-head); font-size: 1.2rem; font-weight: 700; }
  .profile-role { font-size: 0.78rem; color: var(--accent); margin: 2px 0 8px; font-weight: 500; }
  .profile-meta { display: flex; gap: 16px; }
  .profile-meta-item { font-size: 0.75rem; color: var(--muted); display: flex; align-items: center; gap: 4px; }
  .badge {
    display: inline-flex; align-items: center; gap: 4px; padding: 3px 10px;
    border-radius: 20px; font-size: 0.7rem; font-weight: 600; letter-spacing: 0.5px;
  }
  .badge-green { background: rgba(76,175,130,0.15); color: var(--green); }
  .badge-orange { background: rgba(232,121,74,0.15); color: var(--accent); }
  .badge-red { background: rgba(224,82,82,0.15); color: var(--red); }
  .badge-blue { background: rgba(91,141,238,0.15); color: var(--blue); }

  /* ── Products Table ── */
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 0.82rem; }
  thead th {
    text-align: left; padding: 10px 14px; color: var(--muted);
    font-size: 0.68rem; text-transform: uppercase; letter-spacing: 1.5px;
    border-bottom: 1px solid var(--border); font-weight: 600;
  }
  tbody tr { border-bottom: 1px solid rgba(46,44,42,0.5); transition: background 0.12s; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: var(--surface2); }
  tbody td { padding: 12px 14px; vertical-align: middle; }
  .prod-name { font-weight: 500; color: var(--text); }
  .prod-cat { font-size: 0.72rem; color: var(--muted); margin-top: 2px; }
  .prod-img {
    width: 34px; height: 34px; border-radius: 8px; background: var(--surface2);
    display: grid; place-items: center; font-size: 1.1rem; border: 1px solid var(--border);
  }
  .stock-bar-wrap { width: 80px; height: 4px; background: var(--surface2); border-radius: 2px; }
  .stock-bar { height: 100%; border-radius: 2px; background: var(--green); }
  .stock-bar.low { background: var(--red); }
  .stock-bar.med { background: var(--accent2); }

  /* ── Returns Panel ── */
  .return-row {
    display: flex; align-items: center; justify-content: space-between;
    padding: 14px 0; border-bottom: 1px solid rgba(46,44,42,0.5);
  }
  .return-row:last-child { border-bottom: none; }
  .return-label { display: flex; align-items: center; gap: 10px; font-size: 0.85rem; }
  .return-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .return-count { font-family: var(--font-head); font-weight: 700; font-size: 1rem; }
  .return-pct { font-size: 0.72rem; color: var(--muted); margin-top: 1px; }

  /* ── Mini Bar Chart ── */
  .mini-chart { display: flex; align-items: flex-end; gap: 5px; height: 60px; }
  .mini-bar {
    flex: 1; border-radius: 3px 3px 0 0; background: rgba(232,121,74,0.25);
    transition: background 0.2s; cursor: pointer; min-width: 0;
    position: relative;
  }
  .mini-bar:hover { background: var(--accent); }
  .mini-bar.active { background: var(--accent); }

  /* ── Analysis / Gainers ── */
  .gainer-row {
    display: flex; align-items: center; gap: 12px; padding: 10px 0;
    border-bottom: 1px solid rgba(46,44,42,0.4);
  }
  .gainer-row:last-child { border-bottom: none; }
  .gainer-rank {
    width: 24px; height: 24px; border-radius: 6px; display: grid; place-items: center;
    font-size: 0.7rem; font-weight: 700; background: var(--surface2);
    color: var(--muted); flex-shrink: 0;
  }
  .gainer-name { flex: 1; font-size: 0.82rem; font-weight: 500; }
  .gainer-sub { font-size: 0.7rem; color: var(--muted); }
  .gainer-bar-wrap { width: 100px; height: 5px; background: var(--surface2); border-radius: 3px; }
  .gainer-bar { height: 100%; border-radius: 3px; }
  .gainer-val { font-family: var(--font-head); font-size: 0.88rem; font-weight: 700; width: 60px; text-align: right; }

  /* ── Donut-ish ring ── */
  .ring-wrap { display: flex; align-items: center; gap: 20px; }
  .ring { position: relative; width: 90px; height: 90px; flex-shrink: 0; }
  .ring svg { transform: rotate(-90deg); }
  .ring-center {
    position: absolute; inset: 0; display: grid; place-items: center;
    font-family: var(--font-head); font-size: 1.1rem; font-weight: 800;
  }
  .ring-legend { display: flex; flex-direction: column; gap: 6px; }
  .ring-item { display: flex; align-items: center; gap: 6px; font-size: 0.75rem; }
  .ring-dot { width: 8px; height: 8px; border-radius: 2px; flex-shrink: 0; }

  /* ── Trend Line (SVG) ── */
  .trend-svg { width: 100%; }

  /* ── Tabs ── */
  .tabs { display: flex; gap: 2px; background: var(--surface2); border-radius: 8px; padding: 3px; margin-bottom: 20px; }
  .tab {
    flex: 1; padding: 7px; border-radius: 6px; font-size: 0.78rem; font-weight: 500;
    text-align: center; cursor: pointer; color: var(--muted); transition: all 0.15s;
  }
  .tab.active { background: var(--surface); color: var(--text); }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
`;

// ── Mock Data ──────────────────────────────────────────────────
const products = [
  { id: 1, emoji: "🧱", name: "Red Clay Bricks", cat: "Masonry", sku: "BRK-001", stock: 480, total: 600, price: 12.5, sold: 342, returned: 18, revenue: 4275 },
  { id: 2, emoji: "🏗️", name: "TMT Steel Bars", cat: "Structural", sku: "STL-204", stock: 210, total: 300, price: 89.0, sold: 87, returned: 3, revenue: 7743 },
  { id: 3, emoji: "🪟", name: "uPVC Windows", cat: "Fixtures", sku: "WIN-098", stock: 34, total: 120, price: 245.0, sold: 83, returned: 12, revenue: 20335 },
  { id: 4, emoji: "🚿", name: "PVC Pipes 4\"", cat: "Plumbing", sku: "PIP-442", stock: 920, total: 1000, price: 8.2, sold: 64, returned: 5, revenue: 524.8 },
  { id: 5, emoji: "🪨", name: "Granite Tiles", cat: "Flooring", sku: "GRN-771", stock: 55, total: 200, price: 32.0, sold: 140, returned: 7, revenue: 4480 },
  { id: 6, emoji: "🔩", name: "Anchor Bolts M16", cat: "Fasteners", sku: "BLT-330", stock: 1200, total: 1500, price: 1.8, sold: 295, returned: 22, revenue: 531 },
  { id: 7, emoji: "🪵", name: "Teak Wood Planks", cat: "Timber", sku: "WD-088", stock: 78, total: 150, price: 118.0, sold: 68, returned: 4, revenue: 8024 },
];

const weekSales = [38, 52, 47, 65, 59, 80, 73];
const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const topGainers = [
  { name: "uPVC Windows", val: 20335, pct: 100, color: "#e8794a" },
  { name: "Teak Wood Planks", val: 8024, pct: 39, color: "#f0b048" },
  { name: "TMT Steel Bars", val: 7743, pct: 38, color: "#5b8dee" },
  { name: "Granite Tiles", val: 4480, pct: 22, color: "#4caf82" },
];
const lowGainers = [
  { name: "Anchor Bolts M16", val: 531, pct: 100, color: "#e05252" },
  { name: "PVC Pipes 4\"", val: 525, pct: 99, color: "#e87a7a" },
  { name: "Red Clay Bricks", val: 4275, pct: 80, color: "#f0b048" },
];

const returnData = [
  { label: "Seller Received", count: 28, color: "#4caf82" },
  { label: "Customer Returned", count: 43, color: "#e87a4a" },
  { label: "Shipping Collected", count: 16, color: "#5b8dee" },
  { label: "Delivered to Seller", count: 21, color: "#f0b048" },
];

// ── Sub‑components ─────────────────────────────────────────────
function StatCard({ icon, label, value, delta, positive, color }) {
  return (
    <div className="stat-card" style={{ "--card-color": color }}>
      <div className="card-icon">{icon}</div>
      <div className="card-label">{label}</div>
      <div className="card-value">{value}</div>
      <div className={`card-delta ${positive ? "up" : "down"}`}>
        {positive ? "▲" : "▼"} {delta}
      </div>
    </div>
  );
}

function MiniBarChart({ data, labels }) {
  const max = Math.max(...data);
  return (
    <div>
      <div className="mini-chart">
        {data.map((v, i) => (
          <div key={i} className="mini-bar" style={{ height: `${(v / max) * 100}%` }} title={`${labels[i]}: ${v} units`} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 5, marginTop: 6 }}>
        {labels.map((l, i) => (
          <div key={i} style={{ flex: 1, textAlign: "center", fontSize: "0.6rem", color: "var(--muted)" }}>{l}</div>
        ))}
      </div>
    </div>
  );
}

function TrendLine() {
  const pts = [20, 35, 28, 52, 44, 60, 55, 73, 68, 85];
  const w = 300; const h = 60; const pad = 5;
  const xs = pts.map((_, i) => pad + (i / (pts.length - 1)) * (w - 2 * pad));
  const ys = pts.map(v => h - pad - ((v - Math.min(...pts)) / (Math.max(...pts) - Math.min(...pts))) * (h - 2 * pad));
  const d = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(" ");
  const fill = xs.map((x, i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${ys[i].toFixed(1)}`).join(" ")
    + ` L${xs[xs.length - 1]},${h} L${xs[0]},${h} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="trend-svg" preserveAspectRatio="none" style={{ height: 60 }}>
      <defs>
        <linearGradient id="tg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8794a" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#e8794a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fill} fill="url(#tg)" />
      <path d={d} fill="none" stroke="#e8794a" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function DonutRing({ sold, returned, total }) {
  const r = 36; const cx = 45; const cy = 45; const circ = 2 * Math.PI * r;
  const soldPct = sold / total;
  const retPct = returned / total;
  const freePct = 1 - soldPct - retPct;
  const segs = [
    { pct: soldPct, color: "#e8794a" },
    { pct: retPct, color: "#e05252" },
    { pct: freePct, color: "#2e2c2a" },
  ];
  let offset = 0;
  return (
    <div className="ring-wrap">
      <div className="ring">
        <svg width="90" height="90" viewBox="0 0 90 90">
          {segs.map((seg, i) => {
            const len = seg.pct * circ;
            const el = (
              <circle key={i} cx={cx} cy={cy} r={r}
                fill="none" stroke={seg.color} strokeWidth="10"
                strokeDasharray={`${len} ${circ - len}`}
                strokeDashoffset={-offset * circ}
              />
            );
            offset += seg.pct;
            return el;
          })}
        </svg>
        <div className="ring-center">{Math.round(soldPct * 100)}%</div>
      </div>
      <div className="ring-legend">
        <div className="ring-item"><div className="ring-dot" style={{ background: "#e8794a" }} />Sold</div>
        <div className="ring-item"><div className="ring-dot" style={{ background: "#e05252" }} />Returned</div>
        <div className="ring-item"><div className="ring-dot" style={{ background: "#2e2c2a" }} />In Stock</div>
      </div>
    </div>
  );
}

// ── Main Export ────────────────────────────────────────────────
export default function Seller() {
  const [activeTab, setActiveTab] = useState("all");
  const [activeNav, setActiveNav] = useState("dashboard");

  const totalSold = products.reduce((s, p) => s + p.sold, 0);
  const totalReturned = products.reduce((s, p) => s + p.returned, 0);
  const totalRevenue = products.reduce((s, p) => s + p.revenue, 0);
  const totalStock = products.reduce((s, p) => s + p.stock, 0);

  const filtered = activeTab === "all" ? products
    : activeTab === "low" ? products.filter(p => p.stock / p.total < 0.3)
    : products.filter(p => p.returned > 0);

  const navItems = [
    { id: "dashboard", icon: "⬛", label: "Dashboard" },
    { id: "products", icon: "📦", label: "Products" },
    { id: "orders", icon: "🧾", label: "Orders" },
    { id: "returns", icon: "↩️", label: "Returns" },
    { id: "analytics", icon: "📊", label: "Analytics" },
    { id: "messages", icon: "💬", label: "Messages" },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];

  return (
    <>
      <style>{style}</style>
      <div className="dash">
        {/* Header */}
        <header className="header">
          <div className="logo">BUILD<span>MART</span> <span style={{ color: "var(--muted)", fontWeight: 400, fontSize: "0.85rem" }}>Seller Hub</span></div>
          <div className="header-right">
            <div className="notif">🔔</div>
            <div className="notif">📋</div>
            <div className="avatar">RK</div>
          </div>
        </header>

        <div className="body">
          {/* Sidebar */}
          <aside className="sidebar">
            <div className="nav-label">Main</div>
            {navItems.map(n => (
              <div key={n.id} className={`nav-item ${activeNav === n.id ? "active" : ""}`}
                onClick={() => setActiveNav(n.id)}>
                <span className="icon">{n.icon}</span> {n.label}
              </div>
            ))}
            <div style={{ marginTop: "auto", paddingTop: 24, borderTop: "1px solid var(--border)" }}>
              <div className="nav-item">
                <span className="icon">🚪</span> Logout
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="main">
            {/* Page heading */}
            <div>
              <div className="page-title">Good morning, Ramesh 👋</div>
              <div className="page-sub">Here's what's happening with your store today.</div>
            </div>

            {/* ── PROFILE + TREND ── */}
            <div className="three-col">
              <div className="profile-card">
                <div className="profile-avatar">RK</div>
                <div className="profile-info">
                  <div className="profile-name">Ramesh Kumar</div>
                  <div className="profile-role">Verified Seller · Premium Plan</div>
                  <div className="profile-meta">
                    <div className="profile-meta-item">📍 Mumbai, MH</div>
                    <div className="profile-meta-item">⭐ 4.8 Rating</div>
                    <div className="profile-meta-item">🏪 Since 2021</div>
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    <span className="badge badge-green">✓ Verified</span>
                    <span className="badge badge-orange">🔥 Top Seller</span>
                    <span className="badge badge-blue">🚚 Fast Dispatch</span>
                  </div>
                </div>
              </div>

              <div className="panel">
                <div className="section-header" style={{ marginBottom: 8 }}>
                  <div>
                    <div className="section-title">Revenue Trend</div>
                    <div className="section-sub">Last 10 weeks</div>
                  </div>
                  <div style={{ fontFamily: "var(--font-head)", fontSize: "1.1rem", fontWeight: 800, color: "var(--accent)" }}>
                    ₹{totalRevenue.toLocaleString()}
                  </div>
                </div>
                <TrendLine />
              </div>
            </div>

            {/* ── STAT CARDS ── */}
            <div className="stat-row">
              <StatCard icon="📦" label="Total Products" value={products.length} delta="2 this month" positive={true} color="#e8794a" />
              <StatCard icon="🛒" label="Units Sold" value={totalSold.toLocaleString()} delta="12% vs last week" positive={true} color="#4caf82" />
              <StatCard icon="↩️" label="Units Returned" value={totalReturned} delta="3 this week" positive={false} color="#e05252" />
              <StatCard icon="📦" label="Stock On Hand" value={totalStock.toLocaleString()} delta="18% available" positive={true} color="#5b8dee" />
            </div>

            {/* ── PRODUCTS TABLE + DONUT ── */}
            <div className="three-col">
              <div className="panel">
                <div className="section-header">
                  <div>
                    <div className="section-title">My Products</div>
                    <div className="section-sub">{products.length} products listed</div>
                  </div>
                  <button className="btn-sm">+ Add Product</button>
                </div>
                <div className="tabs">
                  {["all", "low", "returned"].map(t => (
                    <div key={t} className={`tab ${activeTab === t ? "active" : ""}`} onClick={() => setActiveTab(t)}>
                      {t === "all" ? "All" : t === "low" ? "Low Stock" : "Has Returns"}
                    </div>
                  ))}
                </div>
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>SKU</th>
                        <th>Price</th>
                        <th>Sold</th>
                        <th>Stock</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map(p => {
                        const stockPct = p.stock / p.total;
                        return (
                          <tr key={p.id}>
                            <td>
                              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <div className="prod-img">{p.emoji}</div>
                                <div>
                                  <div className="prod-name">{p.name}</div>
                                  <div className="prod-cat">{p.cat}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{ color: "var(--muted)", fontSize: "0.75rem" }}>{p.sku}</td>
                            <td style={{ fontFamily: "var(--font-head)", fontWeight: 700 }}>₹{p.price}</td>
                            <td style={{ color: "var(--green)", fontWeight: 500 }}>{p.sold}</td>
                            <td>
                              <div className="stock-bar-wrap">
                                <div className={`stock-bar ${stockPct < 0.3 ? "low" : stockPct < 0.6 ? "med" : ""}`}
                                  style={{ width: `${stockPct * 100}%` }} />
                              </div>
                              <div style={{ fontSize: "0.68rem", color: "var(--muted)", marginTop: 2 }}>{p.stock}/{p.total}</div>
                            </td>
                            <td>
                              <span className={`badge ${stockPct < 0.3 ? "badge-red" : "badge-green"}`}>
                                {stockPct < 0.3 ? "Low" : "Good"}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Returns + Donut */}
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div className="panel">
                  <div className="section-header" style={{ marginBottom: 0 }}>
                    <div>
                      <div className="section-title">Returns Breakdown</div>
                      <div className="section-sub">Total {totalReturned} units returned</div>
                    </div>
                  </div>
                  {returnData.map((r, i) => (
                    <div className="return-row" key={i}>
                      <div className="return-label">
                        <div className="return-dot" style={{ background: r.color }} />
                          {r.label}
                        </div>
                      <div style={{ textAlign: "right" }}>
                        <div className="return-count" style={{ color: r.color }}>{r.count}</div>
                        <div className="return-pct">{Math.round(r.count / totalReturned * 100)}%</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="panel">
                  <div className="section-title" style={{ marginBottom: 14 }}>Sales vs Returns</div>
                  <DonutRing sold={totalSold} returned={totalReturned} total={totalStock + totalSold} />
                </div>
              </div>
            </div>

            {/* ── ANALYSIS ── */}
            <div className="two-col">
              <div className="panel">
                <div className="section-header">
                  <div>
                    <div className="section-title">🚀 Top Gainers</div>
                    <div className="section-sub">Highest revenue products</div>
                  </div>
                  <div style={{ fontFamily: "var(--font-head)", fontSize: "0.8rem", color: "var(--green)" }}>↑ Profit</div>
                </div>
                {topGainers.map((g, i) => (
                  <div className="gainer-row" key={i}>
                    <div className="gainer-rank" style={{ background: i === 0 ? "rgba(232,121,74,0.15)" : undefined, color: i === 0 ? "var(--accent)" : undefined }}>
                      {i + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="gainer-name">{g.name}</div>
                      <div className="gainer-bar-wrap" style={{ marginTop: 5 }}>
                        <div className="gainer-bar" style={{ width: `${g.pct}%`, background: g.color }} />
                      </div>
                    </div>
                    <div className="gainer-val" style={{ color: g.color }}>₹{(g.val / 1000).toFixed(1)}k</div>
                  </div>
                ))}
              </div>

              <div className="panel">
                <div className="section-header">
                  <div>
                    <div className="section-title">📉 Low Gainers</div>
                    <div className="section-sub">Needs attention</div>
                  </div>
                  <div style={{ fontFamily: "var(--font-head)", fontSize: "0.8rem", color: "var(--red)" }}>↓ Low ROI</div>
                </div>
                {lowGainers.map((g, i) => (
                  <div className="gainer-row" key={i}>
                    <div className="gainer-rank">{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div className="gainer-name">{g.name}</div>
                      <div className="gainer-bar-wrap" style={{ marginTop: 5 }}>
                        <div className="gainer-bar" style={{ width: `${g.pct}%`, background: g.color }} />
                      </div>
                    </div>
                    <div className="gainer-val" style={{ color: g.color }}>₹{g.val}</div>
                  </div>
                ))}

                <div style={{ marginTop: 24, borderTop: "1px solid var(--border)", paddingTop: 16 }}>
                  <div className="section-title" style={{ fontSize: "0.88rem", marginBottom: 12 }}>Weekly Units Sold</div>
                  <MiniBarChart data={weekSales} labels={weekLabels} />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}