import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import './FinancialDashboard.scss';

// ── Mock data ─────────────────────────────────────────────────────────────────

const premiumHistory = [
  { month: 'Jan', paid: 213, coverage: 850000 },
  { month: 'Feb', paid: 213, coverage: 850000 },
  { month: 'Mar', paid: 213, coverage: 875000 },
  { month: 'Apr', paid: 213, coverage: 875000 },
  { month: 'May', paid: 238, coverage: 900000 },
  { month: 'Jun', paid: 238, coverage: 900000 },
  { month: 'Jul', paid: 238, coverage: 900000 },
  { month: 'Aug', paid: 238, coverage: 920000 },
  { month: 'Sep', paid: 238, coverage: 920000 },
  { month: 'Oct', paid: 251, coverage: 950000 },
  { month: 'Nov', paid: 251, coverage: 950000 },
  { month: 'Dec', paid: 251, coverage: 975000 },
];

const coverageBreakdown = [
  { name: 'Home', value: 500000, color: '#1a56db' },
  { name: 'Auto', value: 300000, color: '#6875f5' },
  { name: 'Life', value: 150000, color: '#0e9f6e' },
  { name: 'Umbrella', value: 25000, color: '#ff8b00' },
];

const claimsHistory = [
  { period: 'Q1 23', filed: 0, paid: 0, denied: 0 },
  { period: 'Q2 23', filed: 1, paid: 0, denied: 0 },
  { period: 'Q3 23', filed: 1, paid: 350, denied: 0 },
  { period: 'Q4 23', filed: 1, paid: 5200, denied: 0 },
  { period: 'Q1 24', filed: 1, paid: 0, denied: 0 },
  { period: 'Q2 24', filed: 0, paid: 2450, denied: 0 },
];

const recentActivity = [
  { id: 1, type: 'payment', label: 'Premium payment processed', sub: 'Auto + Home · $251.00', date: 'Dec 1, 2024', color: '#0e9f6e' },
  { id: 2, type: 'claim', label: 'Claim CLM-2024-045 updated', sub: 'Auto collision · Status: In Review', date: 'Nov 28, 2024', color: '#ff8b00' },
  { id: 3, type: 'policy', label: 'Coverage upgraded', sub: 'Home value adjusted to $500,000', date: 'Oct 15, 2024', color: '#1a56db' },
  { id: 4, type: 'payment', label: 'Premium payment processed', sub: 'Auto + Home · $251.00', date: 'Nov 1, 2024', color: '#0e9f6e' },
  { id: 5, type: 'claim', label: 'Claim CLM-2023-892 paid out', sub: 'Home water damage · $5,200.00', date: 'Oct 2, 2024', color: '#0e9f6e' },
];

const policies = [
  {
    id: 'POL-2024-001',
    type: 'Auto Insurance',
    vehicle: '2022 Honda Civic',
    premium: 124,
    coverage: 300000,
    renewsIn: 23,
    status: 'Active',
    color: '#6875f5',
    initials: 'AI',
  },
  {
    id: 'POL-2024-002',
    type: 'Home Insurance',
    vehicle: '123 Main St, Anytown',
    premium: 89,
    coverage: 500000,
    renewsIn: 23,
    status: 'Active',
    color: '#1a56db',
    initials: 'HI',
  },
  {
    id: 'POL-2024-003',
    type: 'Life Insurance',
    vehicle: 'Term — 20 yr',
    premium: 38,
    coverage: 150000,
    renewsIn: 156,
    status: 'Active',
    color: '#0e9f6e',
    initials: 'LI',
  },
];

// ── Reusable sub-components ───────────────────────────────────────────────────

function KpiCard({ label, value, sub, trend, trendUp, accent }) {
  return (
    <div className="kpi-card">
      <div className="kpi-accent" style={{ background: accent }} />
      <p className="kpi-label">{label}</p>
      <h2 className="kpi-value">{value}</h2>
      {sub && <p className="kpi-sub">{sub}</p>}
      {trend && (
        <span className={`kpi-trend ${trendUp ? 'kpi-trend--up' : 'kpi-trend--down'}`}>
          {trendUp ? '↑' : '↓'} {trend}
        </span>
      )}
    </div>
  );
}

function SectionHeader({ title, action, onAction }) {
  return (
    <div className="section-header">
      <h3 className="section-title">{title}</h3>
      {action && (
        <button className="section-action" onClick={onAction}>
          {action}
        </button>
      )}
    </div>
  );
}

const CustomAreaTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="chart-tooltip__row" style={{ color: p.color }}>
          {p.name === 'paid' ? 'Premium' : 'Coverage'}: {p.name === 'paid' ? `$${p.value}` : `$${p.value.toLocaleString()}`}
        </p>
      ))}
    </div>
  );
};

const CustomBarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="chart-tooltip__row" style={{ color: p.color }}>
          {p.name === 'filed' ? 'Claims Filed' : 'Paid Out'}: {p.name === 'filed' ? p.value : `$${p.value.toLocaleString()}`}
        </p>
      ))}
    </div>
  );
};

const renderCustomDonutLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.08) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="#fff" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

// ── Main component ────────────────────────────────────────────────────────────

export default function FinancialDashboard() {
  const [premiumRange, setPremiumRange] = useState('12M');

  const totalCoverage = coverageBreakdown.reduce((s, d) => s + d.value, 0);
  const monthlyPremium = policies.reduce((s, p) => s + p.premium, 0);
  const claimsPaidYtd = claimsHistory
    .filter((d) => d.period.includes("'24"))
    .reduce((s, d) => s + d.paid, 0);

  return (
    <div className="fin-dashboard">
      {/* ── Page header ── */}
      <div className="fin-dashboard__header">
        <div>
          <h1 className="fin-dashboard__title">Financial Overview</h1>
          <p className="fin-dashboard__subtitle">Your insurance portfolio at a glance — December 2024</p>
        </div>
        <div className="fin-dashboard__header-actions">
          <button className="btn-outline">Download Report</button>
          <button className="btn-primary">Make a Payment</button>
        </div>
      </div>

      {/* ── KPI row ── */}
      <div className="kpi-grid">
        <KpiCard
          label="Total Coverage"
          value={`$${(totalCoverage / 1000).toFixed(0)}K`}
          sub="Across 3 active policies"
          trend="Coverage up since Jan"
          trendUp={true}
          accent="#1a56db"
        />
        <KpiCard
          label="Monthly Premium"
          value={`$${monthlyPremium}`}
          sub="Next due: Jan 15, 2025"
          trend="↑ $38 vs. last year"
          trendUp={false}
          accent="#6875f5"
        />
        <KpiCard
          label="Claims Paid YTD"
          value={`$${claimsPaidYtd.toLocaleString()}`}
          sub="1 claim in review"
          trend="Avg resolution: 18 days"
          trendUp={true}
          accent="#0e9f6e"
        />
        <KpiCard
          label="Portfolio Health"
          value="Excellent"
          sub="All policies current"
          trend="No lapses in 3 years"
          trendUp={true}
          accent="#ff8b00"
        />
      </div>

      {/* ── Charts row 1 ── */}
      <div className="charts-row">
        {/* Area chart */}
        <div className="chart-card chart-card--wide">
          <SectionHeader
            title="Premium & Coverage Trend"
            action={null}
          />
          <div className="chart-range-tabs">
            {['6M', '12M', 'All'].map((r) => (
              <button
                key={r}
                className={`range-tab ${premiumRange === r ? 'range-tab--active' : ''}`}
                onClick={() => setPremiumRange(r)}
              >
                {r}
              </button>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={premiumHistory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="gradPremium" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a56db" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1a56db" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}`} />
              <Tooltip content={<CustomAreaTooltip />} />
              <Area
                type="monotone"
                dataKey="paid"
                name="paid"
                stroke="#1a56db"
                strokeWidth={2.5}
                fill="url(#gradPremium)"
                dot={false}
                activeDot={{ r: 5, fill: '#1a56db' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Donut chart */}
        <div className="chart-card">
          <SectionHeader title="Coverage Mix" />
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={coverageBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={88}
                paddingAngle={3}
                dataKey="value"
                labelLine={false}
                label={renderCustomDonutLabel}
              >
                {coverageBreakdown.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(val) => [`$${val.toLocaleString()}`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <ul className="donut-legend">
            {coverageBreakdown.map((d) => (
              <li key={d.name} className="donut-legend__item">
                <span className="donut-legend__dot" style={{ background: d.color }} />
                <span className="donut-legend__name">{d.name}</span>
                <span className="donut-legend__value">${(d.value / 1000).toFixed(0)}K</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Charts row 2 ── */}
      <div className="charts-row">
        {/* Bar chart */}
        <div className="chart-card chart-card--wide">
          <SectionHeader title="Claims History" action="View All Claims" />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={claimsHistory} barGap={4} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="period" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomBarTooltip />} />
              <Bar dataKey="filed" name="filed" fill="#e0e7ff" radius={[4, 4, 0, 0]} maxBarSize={28} />
              <Bar dataKey="paid" name="paid" fill="#1a56db" radius={[4, 4, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
          <div className="bar-legend">
            <span className="bar-legend__item">
              <span className="bar-legend__dot" style={{ background: '#e0e7ff' }} />
              Claims Filed
            </span>
            <span className="bar-legend__item">
              <span className="bar-legend__dot" style={{ background: '#1a56db' }} />
              Amount Paid ($)
            </span>
          </div>
        </div>

        {/* Activity feed */}
        <div className="chart-card">
          <SectionHeader title="Recent Activity" action="See All" />
          <ul className="activity-feed">
            {recentActivity.map((a) => (
              <li key={a.id} className="activity-item">
                <span className="activity-dot" style={{ background: a.color }} />
                <div className="activity-body">
                  <p className="activity-label">{a.label}</p>
                  <p className="activity-sub">{a.sub}</p>
                </div>
                <span className="activity-date">{a.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Policy cards ── */}
      <div className="policies-section">
        <SectionHeader title="My Policies" action="Manage Policies" />
        <div className="policy-cards">
          {policies.map((p) => (
            <div key={p.id} className="policy-card">
              <div className="policy-card__icon" style={{ background: p.color }}>
                {p.initials}
              </div>
              <div className="policy-card__body">
                <div className="policy-card__top">
                  <div>
                    <p className="policy-card__type">{p.type}</p>
                    <p className="policy-card__sub">{p.vehicle}</p>
                  </div>
                  <span className="policy-card__badge">Active</span>
                </div>
                <div className="policy-card__stats">
                  <div className="policy-stat">
                    <p className="policy-stat__label">Monthly</p>
                    <p className="policy-stat__value">${p.premium}</p>
                  </div>
                  <div className="policy-stat">
                    <p className="policy-stat__label">Coverage</p>
                    <p className="policy-stat__value">${(p.coverage / 1000).toFixed(0)}K</p>
                  </div>
                  <div className="policy-stat">
                    <p className="policy-stat__label">Renews in</p>
                    <p className="policy-stat__value">{p.renewsIn}d</p>
                  </div>
                </div>
                <div className="policy-card__progress-track">
                  <div
                    className="policy-card__progress-fill"
                    style={{ width: `${Math.max(5, 100 - (p.renewsIn / 365) * 100)}%`, background: p.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}