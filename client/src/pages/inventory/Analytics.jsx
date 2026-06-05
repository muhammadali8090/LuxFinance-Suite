import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  RotateCw, CheckCircle2, Archive, TrendingDown,
  TrendingUp,
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Cell, ReferenceLine, Label,
} from 'recharts';
import PageHeader from '../../components/ui/PageHeader';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import {
  analyticsSummary, topProductsByValue, turnoverRate,
  categoryStockSummary, warehouseData,
} from '../../data/inventoryData';

// ─── Date Range Options ─────────────────────────────────
const rangeOptions = [
  { label: 'Last 30 Days', value: 30 },
  { label: 'Last 90 Days', value: 90 },
  { label: 'Last 180 Days', value: 180 },
];

// ─── Chart Tooltip ──────────────────────────────────────
function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div
      className="rounded-xl px-4 py-3 text-xs"
      style={{
        background: 'rgba(13,17,33,0.95)',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <p className="text-[#8892B0] mb-1.5">{label}</p>
      {payload.map((entry, idx) => (
        <p key={idx} className="text-sm font-semibold" style={{ color: entry.color || entry.fill }}>
          {entry.name}: {typeof entry.value === 'number' && entry.name !== 'Inventory Value'
            ? entry.name.includes('Rate') || entry.name.includes('%')
              ? `${entry.value}x`
              : `$${entry.value.toLocaleString()}`
            : entry.value}
        </p>
      ))}
    </div>
  );
}

// ─── Horizontal Bar Tooltip ────────────────────────────
function HorizonatalBarTooltip({ active, payload }) {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div
      className="rounded-xl px-4 py-3 text-xs"
      style={{
        background: 'rgba(13,17,33,0.95)',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <p className="text-[#F0F4FF] font-semibold text-sm mb-1">{d.name}</p>
      <p className="text-[#8892B0]">SKU: {d.sku}</p>
      <p className="text-[#8892B0]">Stock: {d.stock}</p>
      <p className="text-[#00D9C0] font-bold mt-1">${d.value.toLocaleString()}</p>
    </div>
  );
}

// ─── Summary Metric Card ────────────────────────────────
function MetricCard({ label, value, suffix, icon: Icon, color, change, changeLabel }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-5 flex flex-col gap-2"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="absolute top-0 left-0 right-0 h-0.5" style={{ backgroundColor: color }} />
      <div className="flex items-center justify-between">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: color + '18' }}
        >
          {Icon && <Icon className="w-5 h-5" style={{ color }} />}
        </div>
      </div>
      <p className="text-xs text-[#8892B0] font-medium">{label}</p>
      <p className="text-2xl font-bold text-[#F0F4FF]">
        {value}
        {suffix && <span className="text-sm font-normal text-[#8892B0] ml-1">{suffix}</span>}
      </p>
      {typeof change === 'number' && (
        <div className="flex items-center gap-1.5">
          {change >= 0 ? (
            <TrendingUp className="w-3.5 h-3.5 text-[#00C896]" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5 text-[#FF4D6D]" />
          )}
          <span className={`text-xs font-semibold ${change >= 0 ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
            {change >= 0 ? '+' : ''}{change}%
          </span>
          <span className="text-[11px] text-[#8892B0]">{changeLabel || 'vs last month'}</span>
        </div>
      )}
    </div>
  );
}

export default function Analytics() {
  const [range, setRange] = useState(90);

  // ── Metric card data ──────────────────────────────────
  const metrics = [
    {
      label: 'Avg Turnover Rate',
      value: analyticsSummary.avgTurnoverRate,
      suffix: 'x',
      icon: RotateCw,
      color: '#6C63FF',
      change: analyticsSummary.avgTurnoverRate !== analyticsSummary.lastMonthTurnover
        ? +(((analyticsSummary.avgTurnoverRate - analyticsSummary.lastMonthTurnover) / analyticsSummary.lastMonthTurnover) * 100).toFixed(1)
        : 0,
      changeLabel: 'vs last month',
    },
    {
      label: 'Inventory Accuracy',
      value: analyticsSummary.inventoryAccuracyPct,
      suffix: '%',
      icon: CheckCircle2,
      color: '#00D9C0',
      change: +(analyticsSummary.inventoryAccuracyPct - analyticsSummary.lastMonthAccuracy).toFixed(1),
      changeLabel: 'vs last month',
    },
    {
      label: 'Dead Stock Value',
      value: '$' + (analyticsSummary.deadStockValue / 1000).toFixed(0) + 'K',
      suffix: '',
      icon: Archive,
      color: '#FFB347',
      change: analyticsSummary.deadStockValue !== analyticsSummary.lastMonthDeadStock
        ? +(((analyticsSummary.deadStockValue - analyticsSummary.lastMonthDeadStock) / analyticsSummary.lastMonthDeadStock) * 100).toFixed(1)
        : 0,
      changeLabel: 'vs last month',
    },
    {
      label: 'Carrying Cost Ratio',
      value: analyticsSummary.carryingCostRatio,
      suffix: '%',
      icon: TrendingDown,
      color: '#FF4D6D',
      change: analyticsSummary.carryingCostRatio !== analyticsSummary.lastMonthCarryingCost
        ? +((analyticsSummary.carryingCostRatio - analyticsSummary.lastMonthCarryingCost) * 100).toFixed(1)
        : 0,
      changeLabel: 'vs last month',
    },
  ];

  // ── Determine category status ─────────────────────────
  function getCategoryStatus(cat) {
    if (cat.lowStockCount >= 6) return 'Critical';
    if (cat.lowStockCount >= 3) return 'Monitor';
    return 'Healthy';
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* ── Header ──────────────────────────────────────── */}
      <PageHeader
        title="Inventory Analytics"
        subtitle="Performance insights & trend analysis"
      >
        <div className="flex gap-1 p-0.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {rangeOptions.map((r) => (
            <button
              key={r.value}
              onClick={() => setRange(r.value)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                range === r.value
                  ? 'bg-[#6C63FF] text-white'
                  : 'text-[#8892B0] hover:text-[#F0F4FF]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </PageHeader>

      {/* ── Summary Metric Cards ────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <MetricCard {...m} />
          </motion.div>
        ))}
      </div>

      {/* ── Top 10 Products by Inventory Value ──────────── */}
      <GlassCard className="p-6" hover={false}>
        <h3 className="text-sm font-semibold text-[#F0F4FF] mb-4">
          Top 10 Products by Inventory Value
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart
            data={[...topProductsByValue].reverse()}
            layout="vertical"
            margin={{ left: 10, right: 10 }}
          >
            <defs>
              <linearGradient id="topValGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#6C63FF" stopOpacity={0.7} />
                <stop offset="100%" stopColor="#00D9C0" stopOpacity={1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis type="number" stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} />
            <YAxis
              type="category"
              dataKey="name"
              stroke="#8892B0"
              tick={{ fill: '#8892B0', fontSize: 11 }}
              width={180}
            />
            <Tooltip content={<HorizonatalBarTooltip />} />
            <Bar dataKey="value" fill="url(#topValGrad)" radius={[0, 6, 6, 0]}>
              {topProductsByValue.map((_, idx) => (
                <Cell key={idx} fillOpacity={1 - idx * 0.07} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* ── Monthly Stock Turnover Rate ─────────────────── */}
      <GlassCard className="p-6" hover={false}>
        <h3 className="text-sm font-semibold text-[#F0F4FF] mb-4">
          Monthly Stock Turnover Rate
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={turnoverRate}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="month" stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} />
            <YAxis stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} domain={[0, 'auto']} />
            <Tooltip content={<ChartTooltip />} />
            <ReferenceLine
              y={4.0}
              stroke="#FF4D6D"
              strokeDasharray="6 4"
              strokeWidth={1.5}
            >
              <Label
                value="Industry Avg 4.0x"
                position="insideTopRight"
                fill="#FF4D6D"
                fontSize={11}
              />
            </ReferenceLine>
            <Bar dataKey="rate" fill="#00D9C0" radius={[6, 6, 0, 0]} name="Turnover Rate">
              {turnoverRate.map((entry, idx) => (
                <Cell
                  key={idx}
                  fill={entry.rate >= 5.0 ? '#00D9C0' : '#FFB347'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* ── Category Performance Table ──────────────────── */}
      <GlassCard className="p-6" hover={false}>
        <h3 className="text-sm font-semibold text-[#F0F4FF] mb-4">
          Category Performance
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.08]">
                {['Category', 'Total SKUs', 'Total Value', 'Avg Turnover', 'Low Stock', 'Status'].map((h) => (
                  <th
                    key={h}
                    className="px-3 py-3 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {categoryStockSummary.map((cat) => {
                const status = getCategoryStatus(cat);
                return (
                  <tr
                    key={cat.category}
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-3 py-3 text-[#F0F4FF] font-semibold whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{
                            backgroundColor:
                              cat.category === 'Electronics'
                                ? '#6C63FF'
                                : cat.category === 'Apparel'
                                ? '#00D9C0'
                                : cat.category === 'Furniture'
                                ? '#FF4D6D'
                                : cat.category === 'Food & Bev'
                                ? '#FFB347'
                                : '#8892B0',
                          }}
                        />
                        {cat.category}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-[#CBD5E1] whitespace-nowrap">
                      {cat.totalSKUs.toLocaleString()}
                    </td>
                    <td className="px-3 py-3 text-[#F0F4FF] font-mono text-xs whitespace-nowrap">
                      ${(cat.totalValue / 1000000).toFixed(2)}M
                    </td>
                    <td className="px-3 py-3 text-[#CBD5E1] whitespace-nowrap">
                      {cat.avgTurnover}x
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span
                        className={`font-semibold ${
                          cat.lowStockCount >= 6
                            ? 'text-[#FF4D6D]'
                            : cat.lowStockCount >= 3
                            ? 'text-[#FFB347]'
                            : 'text-[#00C896]'
                        }`}
                      >
                        {cat.lowStockCount}
                      </span>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <Badge status={status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* ── Warehouse Utilization Chart ─────────────────── */}
      <GlassCard className="p-6" hover={false}>
        <h3 className="text-sm font-semibold text-[#F0F4FF] mb-4">
          Warehouse Utilization
        </h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart
            data={warehouseData}
            layout="vertical"
            margin={{ left: 10, right: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
            <XAxis type="number" stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} domain={[0, 100]} />
            <YAxis
              type="category"
              dataKey="name"
              stroke="#8892B0"
              tick={{ fill: '#8892B0', fontSize: 12 }}
              width={130}
            />
            <Tooltip
              contentStyle={{
                background: 'rgba(13,17,33,0.95)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 12,
              }}
              formatter={(value) => `${value}%`}
            />
            <Bar dataKey="utilizationPct" radius={[0, 6, 6, 0]} barSize={28} name="Utilization %">
              {warehouseData.map((entry, idx) => (
                <Cell
                  key={idx}
                  fill={entry.utilizationPct > 80 ? '#FFB347' : '#00C896'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-8 mt-3">
          <div className="flex items-center gap-2 text-xs text-[#8892B0]">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: '#00C896' }} />
            Optimal (&le; 80%)
          </div>
          <div className="flex items-center gap-2 text-xs text-[#8892B0]">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: '#FFB347' }} />
            Near Capacity (&gt; 80%)
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
