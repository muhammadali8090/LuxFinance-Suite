import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Plus, TrendingUp, TrendingDown, ArrowDownToLine, ArrowUpFromLine,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import PageHeader from '../../components/ui/PageHeader';
import SearchBar from '../../components/ui/SearchBar';
import Badge from '../../components/ui/Badge';
import GlassCard from '../../components/ui/GlassCard';
import { stockMovements } from '../../data/inventoryData';

// ─── Derived filter options ─────────────────────────────
const types = ['All', 'Inbound', 'Outbound', 'Adjustment', 'Return'];
const dateRanges = [
  { label: 'Last 3 Months', value: 3 },
  { label: 'Last 6 Months', value: 6 },
  { label: 'Last 12 Months', value: 12 },
];
const warehouses = ['All', ...new Set(stockMovements.map((m) => m.warehouse))];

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
        <p key={idx} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name}: {Number(entry.value).toLocaleString()} units
        </p>
      ))}
    </div>
  );
}

// ─── Generate daily movement trend data (last 30 days) ──
function generateMovementTrend() {
  const trend = [];
  const now = new Date('2026-06-04');
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    // generate realistic inbound/outbound variance
    const baseIn = 35 + Math.sin(i * 0.4) * 18 + Math.random() * 15;
    const baseOut = 28 + Math.cos(i * 0.35) * 14 + Math.random() * 12;
    trend.push({
      date: label,
      inbound: Math.round(baseIn),
      outbound: Math.round(baseOut),
    });
  }
  return trend;
}

const movementTrendData = generateMovementTrend();

export default function StockMovements() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [dateRange, setDateRange] = useState(12);
  const [warehouseFilter, setWarehouseFilter] = useState('All');
  const [page, setPage] = useState(0);

  const PAGE_SIZE = 15;

  // ── Filter ────────────────────────────────────────────
  const filtered = useMemo(() => {
    const cutoff = new Date();
    cutoff.setMonth(cutoff.getMonth() - dateRange);

    return stockMovements.filter((m) => {
      const s = search.toLowerCase();
      const matchesSearch =
        !s ||
        m.name.toLowerCase().includes(s) ||
        m.sku.toLowerCase().includes(s) ||
        m.ref.toLowerCase().includes(s) ||
        (m.notes && m.notes.toLowerCase().includes(s));
      const matchesType = typeFilter === 'All' || m.type === typeFilter;
      const matchesWarehouse =
        warehouseFilter === 'All' || m.warehouse === warehouseFilter;
      const matchesDate = new Date(m.date) >= cutoff;
      return matchesSearch && matchesType && matchesWarehouse && matchesDate;
    });
  }, [search, typeFilter, dateRange, warehouseFilter]);

  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  // ── Summary Stats ─────────────────────────────────────
  const totalMovements = filtered.length;
  const totalInbound = filtered
    .filter((m) => m.type === 'Inbound' || m.type === 'Return')
    .reduce((s, m) => s + m.qty, 0);
  const totalOutbound = filtered
    .filter((m) => m.type === 'Outbound' || (m.type === 'Adjustment' && m.qty < 0))
    .reduce((s, m) => s + Math.abs(m.qty), 0);
  const netChange = totalInbound - totalOutbound;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* ── Header ──────────────────────────────────────── */}
      <PageHeader
        title="Stock Movements"
        subtitle="Track all inventory transactions across warehouses"
      >
        <Link to="/inventory/products" className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#F0F4FF] border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] transition-colors inline-flex items-center gap-2">
          <Activity className="w-4 h-4" />
          View Products
        </Link>
        <button className="gradient-btn px-4 py-2.5 inline-flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" />
          Record Movement
        </button>
      </PageHeader>

      {/* ── Summary Strip ───────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.08]"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          <Activity className="w-5 h-5 text-[#6C63FF]" />
          <div>
            <p className="text-xs text-[#8892B0]">Total Movements</p>
            <p className="text-lg font-bold text-[#F0F4FF]">{totalMovements}</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.08]"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          <ArrowDownToLine className="w-5 h-5 text-[#00C896]" />
          <div>
            <p className="text-xs text-[#8892B0]">Total Inbound</p>
            <p className="text-lg font-bold text-[#00C896]">{totalInbound.toLocaleString()}</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.08]"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          <ArrowUpFromLine className="w-5 h-5 text-[#FF4D6D]" />
          <div>
            <p className="text-xs text-[#8892B0]">Total Outbound</p>
            <p className="text-lg font-bold text-[#FF4D6D]">{totalOutbound.toLocaleString()}</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.08]"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          {netChange >= 0 ? (
            <TrendingUp className="w-5 h-5 text-[#00C896]" />
          ) : (
            <TrendingDown className="w-5 h-5 text-[#FF4D6D]" />
          )}
          <div>
            <p className="text-xs text-[#8892B0]">Net Change</p>
            <p
              className={`text-lg font-bold ${netChange >= 0 ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}
            >
              {netChange >= 0 ? '+' : ''}{netChange.toLocaleString()}
            </p>
          </div>
        </motion.div>
      </div>

      {/* ── Filter Bar ──────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
        <SearchBar
          value={search}
          onChange={(v) => { setSearch(v); setPage(0); }}
          placeholder="Search by SKU, product, or reference..."
          className="flex-1 min-w-[220px]"
        />
        <select
          value={typeFilter}
          onChange={(e) => { setTypeFilter(e.target.value); setPage(0); }}
          className="px-3 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 focus:ring-0 cursor-pointer min-w-[130px]"
        >
          {types.map((t) => (
            <option key={t} value={t} className="bg-[#0D1121] text-[#F0F4FF]">
              {t === 'All' ? 'All Types' : t}
            </option>
          ))}
        </select>
        <div className="flex gap-1 p-0.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {dateRanges.map((r) => (
            <button
              key={r.value}
              onClick={() => { setDateRange(r.value); setPage(0); }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                dateRange === r.value
                  ? 'bg-[#6C63FF] text-white'
                  : 'text-[#8892B0] hover:text-[#F0F4FF]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
        <select
          value={warehouseFilter}
          onChange={(e) => { setWarehouseFilter(e.target.value); setPage(0); }}
          className="px-3 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 focus:ring-0 cursor-pointer min-w-[150px]"
        >
          {warehouses.map((w) => (
            <option key={w} value={w} className="bg-[#0D1121] text-[#F0F4FF]">
              {w === 'All' ? 'All Warehouses' : w}
            </option>
          ))}
        </select>
      </div>

      {/* ── Movements Table ─────────────────────────────── */}
      <GlassCard className="overflow-hidden" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.08]">
                {['Date', 'SKU', 'Product Name', 'Type', 'Qty', 'Reference', 'Warehouse', 'Notes'].map((h) => (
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
              {paginated.map((mov, i) => {
                const isOutbound =
                  mov.type === 'Outbound' || (mov.type === 'Adjustment' && mov.qty < 0);
                const isInbound = mov.type === 'Inbound' || (mov.type === 'Adjustment' && mov.qty > 0) || mov.type === 'Return';
                return (
                  <tr
                    key={i}
                    className={`border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors ${
                      i % 2 === 0 ? '' : 'bg-white/[0.01]'
                    }`}
                  >
                    <td className="px-3 py-2.5 text-[#CBD5E1] whitespace-nowrap text-xs">
                      {new Date(mov.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="px-3 py-2.5 text-[#8892B0] font-mono text-xs whitespace-nowrap">
                      {mov.sku}
                    </td>
                    <td className="px-3 py-2.5 text-[#F0F4FF] whitespace-nowrap max-w-[180px] truncate">
                      {mov.name}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <Badge status={mov.type} />
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isOutbound ? 'text-[#FF4D6D]' : 'text-[#00C896]'
                        }`}
                      >
                        {isOutbound ? mov.qty : `+${mov.qty}`}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-[#6C63FF] font-mono text-xs whitespace-nowrap">
                      {mov.ref}
                    </td>
                    <td className="px-3 py-2.5 text-[#8892B0] text-xs whitespace-nowrap">
                      {mov.warehouse}
                    </td>
                    <td className="px-3 py-2.5 text-[#8892B0] text-xs max-w-[200px] truncate">
                      {mov.notes}
                    </td>
                  </tr>
                );
              })}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-16 text-center text-sm text-[#8892B0]">
                    No movements match the current filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mini Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-white/[0.06] text-xs text-[#8892B0]">
          <span>
            Showing {filtered.length === 0 ? 0 : page * PAGE_SIZE + 1}–
            {Math.min((page + 1) * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.08] transition-colors"
            >
              Prev
            </button>
            <span className="text-[#F0F4FF] font-semibold">
              {page + 1}/{totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.08] transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </GlassCard>

      {/* ── Movement Trend Chart ────────────────────────── */}
      <GlassCard className="p-5" hover={false}>
        <h3 className="text-sm font-semibold text-[#F0F4FF] mb-2">
          Daily Movement Volume — Last 30 Days
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={movementTrendData}>
            <defs>
              <linearGradient id="inboundGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00C896" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#00C896" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="outboundGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF4D6D" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#FF4D6D" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="date"
              stroke="#8892B0"
              tick={{ fill: '#8892B0', fontSize: 10 }}
              interval={4}
            />
            <YAxis stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 10 }} />
            <Tooltip content={<ChartTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: 12, color: '#CBD5E1' }}
              iconType="circle"
            />
            <Area
              type="monotone"
              dataKey="inbound"
              stroke="#00C896"
              strokeWidth={2}
              fill="url(#inboundGrad)"
              name="Inbound"
              dot={false}
            />
            <Area
              type="monotone"
              dataKey="outbound"
              stroke="#FF4D6D"
              strokeWidth={2}
              fill="url(#outboundGrad)"
              name="Outbound"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>
    </motion.div>
  );
}
