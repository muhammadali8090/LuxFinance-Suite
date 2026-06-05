import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Wallet, Clock, ArrowUpRight, ArrowDownRight, ChevronRight } from 'lucide-react';
import {
  ResponsiveContainer, ComposedChart, Bar, Line, AreaChart, Area, BarChart as ReBarChart,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, LineChart,
} from 'recharts';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/ui/PageHeader';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import AnimatedNumber from '../../components/ui/AnimatedNumber';
import {
  kpiData, revenueExpensesData, profitMarginData, cashFlowData,
  journalEntries, plSummary, chartOfAccounts, cashFlowStatement, outstandingAging,
} from '../../data/accountingData';

const iconMap = { DollarSign, TrendingUp, Wallet, Clock };
const rechartsPalette = ['#6C63FF', '#00D9C0', '#00C896', '#FF4D6D', '#F59E0B', '#3B82F6'];

// ─── Tooltips ────────────────────────────────────────────
function BaseTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl px-4 py-3 text-xs" style={{ background: 'rgba(13,17,33,0.95)', border: '1px solid rgba(255,255,255,0.1)' }}>
      <p className="text-[#8892B0] mb-1.5">{label}</p>
      {payload.map((entry, idx) => (
        <p key={idx} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name}: {entry.name.includes('%') ? `${Number(entry.value).toFixed(1)}%` : `$${Number(entry.value).toLocaleString()}`}
        </p>
      ))}
    </div>
  );
}

// ─── Sparkline ───────────────────────────────────────────
function Sparkline({ data, color }) {
  const chartData = data.map((v, i) => ({ x: i, v }));
  return (
    <ResponsiveContainer width={80} height={36}>
      <LineChart data={chartData}>
        <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

// ─── Range Selector ──────────────────────────────────────
const rangeOptions = ['6M', '12M', '24M'];

export default function AccountingDashboard() {
  const [range, setRange] = useState('12M');

  const filteredRevExp = range === '6M' ? revenueExpensesData.slice(-6)
    : range === '12M' ? revenueExpensesData.slice(-12)
    : revenueExpensesData;

  const filteredMargin = range === '6M' ? profitMarginData.slice(-6)
    : range === '12M' ? profitMarginData.slice(-12)
    : profitMarginData;

  // P&L items for the horizontal strip
  const plItems = [
    { label: 'Revenue', key: 'revenue', format: (v) => `$${(v/1000).toFixed(0)}k` },
    { label: 'COGS', key: 'cogs', format: (v) => `$${(v/1000).toFixed(0)}k` },
    { label: 'Gross Profit', key: 'grossProfit', format: (v) => `$${(v/1000).toFixed(0)}k`, bold: true },
    { label: 'OpEx', key: 'operatingExpenses', format: (v) => `$${(v/1000).toFixed(0)}k` },
    { label: 'EBITDA', key: 'ebitda', format: (v) => `$${(v/1000).toFixed(0)}k`, bold: true },
    { label: 'Net Income', key: 'netIncome', format: (v) => `$${(v/1000).toFixed(0)}k`, bold: true, profit: true },
  ];

  // Top 5 accounts by balance (for mini bar)
  const topAccounts = [...chartOfAccounts]
    .filter((a) => a.balance > 0)
    .sort((a, b) => b.balance - a.balance)
    .slice(0, 5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <PageHeader title="Accounting Dashboard" subtitle="Overview of your financial performance" />

      {/* ── KPI Cards ──────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((item, i) => {
          const IconComp = iconMap[item.icon];
          const isUp = item.change > 0;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="relative overflow-hidden rounded-2xl p-5 flex flex-col gap-2"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderLeft: `3px solid ${item.accent}`,
              }}
            >
              {/* Top row: icon + sparkline */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  {IconComp && <IconComp className="w-4 h-4" style={{ color: item.accent }} />}
                  <p className="text-xs text-[#8892B0] font-medium uppercase tracking-wider">{item.label}</p>
                </div>
                <Sparkline data={item.sparkline} color={item.accent} />
              </div>

              {/* Value */}
              <div>
                <AnimatedNumber value={item.value} prefix={item.prefix} format={item.format} />
                <p className="text-[11px] text-[#8892B0] -mt-0.5">{item.subLabel}</p>
              </div>

              {/* Trend */}
              <div className="flex items-center gap-1.5">
                {isUp ? (
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#00C896]" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5 text-[#FF4D6D]" />
                )}
                <span className={`text-xs font-semibold ${isUp ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                  {isUp ? '+' : ''}{item.change}%
                </span>
                <span className="text-[11px] text-[#8892B0]">vs last month</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ── Charts Section ──────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue vs Expenses vs Net Profit — 2-col span */}
        <GlassCard className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#F0F4FF]">Revenue vs Expenses vs Net Profit</h3>
            <div className="flex gap-1 p-0.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)' }}>
              {rangeOptions.map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all ${
                    range === r ? 'bg-[#6C63FF] text-white' : 'text-[#8892B0] hover:text-[#F0F4FF]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart data={filteredRevExp}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} interval={range === '24M' ? 1 : 0} />
              <YAxis stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} />
              <Tooltip content={<BaseTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 12, color: '#CBD5E1' }}
                iconType="circle"
              />
              <Bar dataKey="revenue" fill="#6C63FF" radius={[4, 4, 0, 0]} name="Revenue" barSize={range === '24M' ? 6 : 12} />
              <Bar dataKey="expenses" fill="#FF4D6D" radius={[4, 4, 0, 0]} name="Expenses" barSize={range === '24M' ? 6 : 12} />
              <Line type="monotone" dataKey="netProfit" stroke="#00C896" strokeWidth={2.5} dot={false} name="Net Profit" />
            </ComposedChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Profit Margin Trends — 1-col */}
        <GlassCard className="p-5">
          <h3 className="text-sm font-semibold text-[#F0F4FF] mb-4">Profit Margin Trends</h3>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={filteredMargin}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} />
              <YAxis stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
              <Tooltip content={<BaseTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, color: '#CBD5E1' }} iconType="circle" />
              <defs>
                {[
                  { id: 'grossGrad', color: '#6C63FF' },
                  { id: 'opGrad', color: '#00D9C0' },
                  { id: 'netGrad', color: '#00C896' },
                ].map(({ id, color }) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <Area type="monotone" dataKey="grossMargin" stroke="#6C63FF" strokeWidth={1.5} fill="url(#grossGrad)" name="Gross Margin %" dot={false} />
              <Area type="monotone" dataKey="operatingMargin" stroke="#00D9C0" strokeWidth={1.5} fill="url(#opGrad)" name="Operating Margin %" dot={false} />
              <Area type="monotone" dataKey="netMargin" stroke="#00C896" strokeWidth={1.5} fill="url(#netGrad)" name="Net Margin %" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Cash Flow Breakdown */}
      <GlassCard className="p-5">
        <h3 className="text-sm font-semibold text-[#F0F4FF] mb-4">Cash Flow Breakdown</h3>
        <ResponsiveContainer width="100%" height={280}>
          <ReBarChart data={cashFlowData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} />
            <YAxis stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} />
            <Tooltip content={<BaseTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, color: '#CBD5E1' }} iconType="square" />
            <Bar dataKey="operating" stackId="cash" fill="#00C896" name="Operating" radius={[0, 0, 0, 0]} />
            <Bar dataKey="investing" stackId="cash" fill="#FF4D6D" name="Investing" radius={[4, 4, 0, 0]} />
            <Bar dataKey="financing" stackId="cash" fill="#F59E0B" name="Financing" radius={[0, 0, 4, 4]} />
          </ReBarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* ── P&L Summary Horizontal Strip ────────────────── */}
      <GlassCard className="p-5">
        <h3 className="text-sm font-semibold text-[#F0F4FF] mb-4">Profit & Loss Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {plItems.map(({ label, key, format, bold, profit }, idx) => {
            const delta = plSummary.deltas[key];
            const isPositive = delta > 0;
            return (
              <div key={key} className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2">
                  <p className={`text-xs text-[#8892B0] font-medium ${bold ? 'opacity-100' : 'opacity-70'}`}>{label}</p>
                  {idx < plItems.length - 1 && <div className="w-px h-3 hidden lg:block" style={{ background: 'rgba(255,255,255,0.08)' }} />}
                </div>
                <p className={`text-base ${bold ? 'font-semibold' : ''} ${profit ? 'text-[#00C896]' : 'text-[#F0F4FF]'}`}>
                  {format(plSummary[key])}
                </p>
                <p className={`text-[11px] font-semibold ${isPositive ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                  {isPositive ? '+' : ''}{delta}% YoY
                </p>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* ── Recent Journal Entries ──────────────────────── */}
      <GlassCard className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-[#F0F4FF]">Recent Journal Entries</h3>
          <Link to="/accounting/journal-entries" className="inline-flex items-center gap-1 text-xs font-semibold text-[#6C63FF] hover:text-[#00D9C0] transition-colors">
            View All <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {['Date', 'Entry #', 'Description', 'Account', 'Debit', 'Credit', 'Status'].map((h) => (
                  <th key={h} className="px-3 py-2.5 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {journalEntries.slice(0, 8).map((row, idx) => (
                <tr key={idx} className="border-b border-white/[0.03] hover:bg-white/[0.03] transition-colors">
                  <td className="px-3 py-2.5 text-[#CBD5E1] whitespace-nowrap">{row.date}</td>
                  <td className="px-3 py-2.5 text-[#6C63FF] font-mono text-xs whitespace-nowrap">{row.entry}</td>
                  <td className="px-3 py-2.5 text-[#F0F4FF] whitespace-nowrap max-w-[200px] truncate">{row.description}</td>
                  <td className="px-3 py-2.5 text-[#CBD5E1] whitespace-nowrap">{row.account}</td>
                  <td className="px-3 py-2.5 text-[#CBD5E1] font-mono text-xs text-right whitespace-nowrap">${row.debit.toLocaleString()}</td>
                  <td className="px-3 py-2.5 text-[#CBD5E1] font-mono text-xs text-right whitespace-nowrap">${row.credit.toLocaleString()}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap"><Badge status={row.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* ── Quick Stats Row ─────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Accounts by Balance */}
        <GlassCard className="p-5">
          <h3 className="text-sm font-semibold text-[#F0F4FF] mb-3">Top Accounts by Balance</h3>
          <div className="space-y-3">
            {topAccounts.map((acct, i) => {
              const maxBalance = topAccounts[0].balance;
              const pct = (acct.balance / maxBalance) * 100;
              return (
                <div key={i} className="flex items-center gap-2">
                  <p className="text-[11px] text-[#8892B0] w-16 truncate">{acct.name}</p>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, background: rechartsPalette[i % rechartsPalette.length] }}
                    />
                  </div>
                  <p className="text-[11px] text-[#CBD5E1] font-mono w-20 text-right">${(acct.balance/1000).toFixed(0)}k</p>
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* Cash Flow vs Prior Year */}
        <GlassCard className="p-5">
          <h3 className="text-sm font-semibold text-[#F0F4FF] mb-3">Cash Flow vs Prior Year</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-[#8892B0] uppercase tracking-wider">Operating CF</p>
                <p className="text-lg font-semibold text-[#00C896]">${(cashFlowStatement.operatingCashFlow/1000).toFixed(1)}k</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[#8892B0] uppercase tracking-wider">Net CF</p>
                <p className="text-lg font-semibold text-[#F0F4FF]">${(cashFlowStatement.netCashFlow/1000).toFixed(1)}k</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
              <div>
                <p className="text-[11px] text-[#8892B0] uppercase tracking-wider">Prior Year Net CF</p>
                <p className="text-base font-semibold text-[#8892B0]">${(cashFlowStatement.priorYearNetCashFlow/1000).toFixed(1)}k</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[#8892B0] uppercase tracking-wider">YoY Change</p>
                <p className="text-base font-semibold text-[#00C896]">
                  +{((cashFlowStatement.netCashFlow - cashFlowStatement.priorYearNetCashFlow) / cashFlowStatement.priorYearNetCashFlow * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Outstanding Payments Aging Donut */}
        <GlassCard className="p-5">
          <h3 className="text-sm font-semibold text-[#F0F4FF] mb-3">Outstanding Payments</h3>
          <div className="flex items-center gap-4">
            <div className="w-[100px] h-[100px] flex-shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={outstandingAging}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={45}
                    dataKey="value"
                    stroke="none"
                    isAnimationActive={false}
                  >
                    {outstandingAging.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 flex-1">
              {outstandingAging.map((item) => (
                <div key={item.bucket} className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                    <span className="text-[11px] text-[#8892B0]">{item.bucket}</span>
                  </div>
                  <span className="text-xs font-semibold text-[#F0F4FF]">${(item.value/1000).toFixed(1)}k</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
}
