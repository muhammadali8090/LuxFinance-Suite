import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, TrendingUp, TrendingDown } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import PageHeader from '../../components/ui/PageHeader';
import GlassCard from '../../components/ui/GlassCard';
import AnimatedNumber from '../../components/ui/AnimatedNumber';
import { profitLossData, revenueExpensesData } from '../../data/accountingData';

const periods = ['Monthly', 'Quarterly', 'Yearly'];
const years = ['2024', '2025', '2026'];

function formatCurrency(v) {
  return `$${v.toLocaleString()}`;
}

// ─── Chart Tooltip ──────────────────────────────────────
function WaterfallTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-xl px-4 py-3 text-xs" style={{ background: 'rgba(13,17,33,0.95)', border: '1px solid rgba(255,255,255,0.1)' }}>
      <p className="text-sm font-semibold" style={{ color: '#F0F4FF' }}>
        {payload[0].payload.label}: {formatCurrency(payload[0].value)}
      </p>
    </div>
  );
}

export default function ProfitLoss() {
  const [period, setPeriod] = useState('Yearly');
  const [year, setYear] = useState('2026');

  // Build waterfall data
  const totals = {
    revenue: 2847350,
    cogs: 1315780,
    grossProfit: 1531570,
    operatingExpenses: 764920,
    ebitda: 766650,
    netIncome: 634820,
  };

  const waterfallData = [
    { label: 'Revenue', value: totals.revenue, fill: '#6C63FF' },
    { label: 'COGS', value: totals.revenue - totals.grossProfit, fill: '#FF4D6D' },
    { label: 'Gross Profit', value: totals.grossProfit, fill: '#00D9C0' },
    { label: 'OpEx', value: totals.grossProfit - totals.ebitda, fill: '#FF4D6D' },
    { label: 'EBITDA', value: totals.ebitda, fill: '#00C896' },
    { label: 'Net Income', value: totals.netIncome, fill: '#6C63FF' },
  ];

  // KPI summary data
  const kpis = [
    { label: 'Revenue', value: totals.revenue, change: 6.2, format: 'currency', prefix: '$' },
    { label: 'Gross Margin %', value: parseFloat(((totals.grossProfit / totals.revenue) * 100).toFixed(1)), change: 2.8, format: 'number', suffix: '%' },
    { label: 'EBITDA Margin %', value: parseFloat(((totals.ebitda / totals.revenue) * 100).toFixed(1)), change: 3.1, format: 'number', suffix: '%' },
    { label: 'Net Margin %', value: parseFloat(((totals.netIncome / totals.revenue) * 100).toFixed(1)), change: 1.9, format: 'number', suffix: '%' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <PageHeader title="Profit & Loss Statement" subtitle="Financial performance report">
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#6C63FF] hover:bg-[#6C63FF]/90 rounded-xl text-sm font-semibold text-white transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </PageHeader>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {kpis.map((kpi, i) => {
          const isUp = kpi.change > 0;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="rounded-xl p-4"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <p className="text-[11px] text-[#8892B0] uppercase tracking-wider mb-1">{kpi.label}</p>
              <div className="flex items-baseline gap-1">
                <AnimatedNumber
                  value={kpi.value}
                  prefix={kpi.prefix || ''}
                  format={kpi.format || 'number'}
                />
                {kpi.suffix && <span className="kpi-value text-[#F0F4FF]">{kpi.suffix}</span>}
              </div>
              <div className="flex items-center gap-1 mt-1">
                {isUp ? (
                  <TrendingUp className="w-3 h-3 text-[#00C896]" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-[#FF4D6D]" />
                )}
                <span className={`text-xs font-semibold ${isUp ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                  {isUp ? '+' : ''}{kpi.change}% vs {year === '2026' ? '2025' : parseInt(year) - 1}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Period & Year Selectors */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          {periods.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                period === p
                  ? 'bg-[#6C63FF] text-white'
                  : 'text-[#8892B0] hover:text-[#F0F4FF]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 focus:ring-0 transition-all cursor-pointer"
        >
          {years.map((y) => (
            <option key={y} value={y} className="bg-[#0D1121]">FY {y}</option>
          ))}
        </select>
      </div>

      {/* P&L Statement Table */}
      <GlassCard className="p-0 overflow-hidden">
        {/* Header */}
        <div className="grid grid-cols-[1fr,1fr,1fr,1fr,1fr] px-6 py-3 bg-white/[0.04] border-b border-white/[0.06]">
          <p className="text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Line Item</p>
          <p className="text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider text-right">
            {period} {year}
          </p>
          <p className="text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider text-right">
            {period} {parseInt(year) - 1}
          </p>
          <p className="text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider text-right">$ Change</p>
          <p className="text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider text-right">% Change</p>
        </div>

        {/* Body */}
        <div className="divide-y divide-white/[0.03]">
          {profitLossData.map((row, idx) => {
            const pctChange =
              row.prior && row.prior !== 0
                ? (((row.current - row.prior) / row.prior) * 100).toFixed(1)
                : null;
            const dollarChange = row.prior !== undefined && row.prior !== null ? row.current - row.prior : 0;
            const isPositiveChange = dollarChange >= 0;

            // Section header
            if (row.isSection) {
              return (
                <div
                  key={idx}
                  className="grid grid-cols-[1fr,1fr,1fr,1fr,1fr] px-6 py-3 bg-white/[0.025]"
                >
                  <p className="text-sm font-semibold text-[#F0F4FF]">{row.line.trim()}</p>
                  <p className="text-sm text-right text-[#8892B0]">{formatCurrency(row.current)}</p>
                  <p className="text-sm text-right text-[#8892B0]">
                    {row.prior ? formatCurrency(row.prior) : '—'}
                  </p>
                  <p className="text-sm text-right text-[#8892B0]">—</p>
                  <p className="text-sm text-right text-[#8892B0]">—</p>
                </div>
              );
            }

            // Net Income row (profit highlight)
            if (row.isProfit) {
              return (
                <div
                  key={idx}
                  className="grid grid-cols-[1fr,1fr,1fr,1fr,1fr] px-6 py-3.5"
                  style={{
                    background: 'linear-gradient(90deg, rgba(0,200,150,0.08) 0%, rgba(0,200,150,0.02) 100%)',
                    borderTop: '1px solid rgba(0,200,150,0.15)',
                    borderBottom: '1px solid rgba(0,200,150,0.15)',
                  }}
                >
                  <p className="text-base font-bold text-[#00C896]">{row.line}</p>
                  <p className="text-base font-bold text-right text-[#00C896]">{formatCurrency(row.current)}</p>
                  <p className="text-sm text-right text-[#8892B0]">
                    {row.prior ? formatCurrency(row.prior) : '—'}
                  </p>
                  <p className={`text-sm font-semibold text-right ${isPositiveChange ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                    {isPositiveChange ? '+' : ''}{formatCurrency(dollarChange)}
                  </p>
                  {pctChange !== null && (
                    <p className={`text-sm font-semibold text-right ${isPositiveChange ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                      {isPositiveChange ? '+' : ''}{pctChange}%
                    </p>
                  )}
                </div>
              );
            }

            // Bold row (subtotals)
            if (row.isBold) {
              return (
                <div
                  key={idx}
                  className="grid grid-cols-[1fr,1fr,1fr,1fr,1fr] px-6 py-3 bg-white/[0.015]"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <p className="text-sm font-semibold text-[#F0F4FF]">{row.line}</p>
                  <p className="text-sm font-semibold text-right text-[#F0F4FF]">{formatCurrency(row.current)}</p>
                  <p className="text-sm text-right text-[#8892B0]">
                    {row.prior ? formatCurrency(row.prior) : '—'}
                  </p>
                  {dollarChange !== 0 ? (
                    <p className={`text-sm font-semibold text-right ${isPositiveChange ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                      {isPositiveChange ? '+' : ''}{formatCurrency(dollarChange)}
                    </p>
                  ) : (
                    <p className="text-sm text-right text-[#8892B0]">—</p>
                  )}
                  {pctChange !== null && (
                    <p className={`text-sm font-semibold text-right ${isPositiveChange ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                      {isPositiveChange ? '+' : ''}{pctChange}%
                    </p>
                  )}
                </div>
              );
            }

            // Normal sub-item row
            return (
              <div key={idx} className="grid grid-cols-[1fr,1fr,1fr,1fr,1fr] px-6 py-3">
                <p className="text-sm text-[#8892B0]">{row.line}</p>
                <p className="text-sm text-right text-[#F0F4FF]">{formatCurrency(row.current)}</p>
                <p className="text-sm text-right text-[#8892B0]">
                  {row.prior ? formatCurrency(row.prior) : '—'}
                </p>
                {dollarChange !== 0 ? (
                  <p className={`text-sm font-semibold text-right ${isPositiveChange ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                    {isPositiveChange ? '+' : ''}{formatCurrency(dollarChange)}
                  </p>
                ) : (
                  <p className="text-sm text-right text-[#8892B0]">—</p>
                )}
                {pctChange !== null && (
                  <p className={`text-sm font-semibold text-right ${isPositiveChange ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                    {isPositiveChange ? '+' : ''}{pctChange}%
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Waterfall Chart */}
      <GlassCard className="p-5">
        <h3 className="text-sm font-semibold text-[#F0F4FF] mb-4">P&L Waterfall — {year}</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={waterfallData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="label" stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 12 }} />
            <YAxis stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<WaterfallTooltip />} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
              {waterfallData.map((entry, idx) => (
                <Cell key={idx} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center gap-3 mt-3">
          {waterfallData.map((item) => (
            <div key={item.label} className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: item.fill }} />
              <span className="text-[10px] text-[#8892B0]">{item.label}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
