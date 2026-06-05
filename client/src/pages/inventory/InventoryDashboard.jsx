import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Package, DollarSign, AlertTriangle, AlertCircle, TrendingUp, TrendingDown,
  ChevronRight, MapPin, Warehouse,
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import PageHeader from '../../components/ui/PageHeader';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import AnimatedNumber from '../../components/ui/AnimatedNumber';
import {
  inventoryKpis, categoryDistribution, stockMovementMonthly,
  lowStockAlerts, stockMovements, warehouseData,
} from '../../data/inventoryData';

// ─── Icon mapping ───────────────────────────────────────
const iconComponents = { Package, DollarSign, AlertTriangle, AlertCircle };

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
      {label && <p className="text-[#8892B0] mb-1.5">{label}</p>}
      {payload.map((entry, idx) => (
        <p key={idx} className="text-sm font-semibold" style={{ color: entry.color || entry.fill }}>
          {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
        </p>
      ))}
    </div>
  );
}

// ─── Pie Legend ─────────────────────────────────────────
function PieLegend({ data }) {
  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-4">
      {data.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2.5">
          <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: entry.color }} />
          <span className="text-xs text-[#8892B0] min-w-[80px]">{entry.name}</span>
          <span className="text-xs text-[#F0F4FF] font-semibold ml-auto">
            ${(entry.value / 1000000).toFixed(2)}M
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Donut Center Label ─────────────────────────────────
function DonutCenterLabel({ viewBox, total }) {
  const { cx, cy } = viewBox;
  return (
    <>
      <text x={cx} y={cy - 8} textAnchor="middle" fill="#8892B0" fontSize="11" fontWeight={500}>
        Total Value
      </text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="#F0F4FF" fontSize="16" fontWeight={700}>
        ${(total / 1000000).toFixed(2)}M
      </text>
    </>
  );
}

export default function InventoryDashboard() {
  const totalValue = categoryDistribution.reduce((sum, c) => sum + c.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <PageHeader
        title="Inventory Dashboard"
        subtitle="Real-time overview across all warehouses"
      >
        <Link
          to="/inventory/products"
          className="gradient-btn px-4 py-2.5 inline-flex items-center gap-2 text-sm"
        >
          <Package className="w-4 h-4" />
          View Products
        </Link>
      </PageHeader>

      {/* ═══ KPI Cards ════════════════════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {inventoryKpis.map((item, i) => {
          const IconComp = iconComponents[item.icon];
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
              }}
            >
              {/* colored top strip */}
              <div className="absolute top-0 left-0 right-0 h-0.5" style={{ backgroundColor: item.color }} />

              <div className="flex items-center justify-between">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: item.color + '18' }}
                >
                  {IconComp && <IconComp className="w-5 h-5" style={{ color: item.color }} />}
                </div>
              </div>

              <p className="text-xs text-[#8892B0] font-medium mt-1">{item.label}</p>

              <div>
                <AnimatedNumber
                  value={item.value}
                  prefix={item.prefix || ''}
                  format={item.format}
                />
                <p className="text-[11px] text-[#8892B0] -mt-0.5">{item.description}</p>
              </div>

              <div className="flex items-center gap-1.5 mt-auto">
                {item.change !== 0 && (
                  <>
                    {isUp ? (
                      <TrendingUp className="w-3.5 h-3.5 text-[#00C896]" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5 text-[#FF4D6D]" />
                    )}
                    <span
                      className={`text-xs font-semibold ${
                        isUp
                          ? item.isWarning || item.isDanger
                            ? 'text-[#FF4D6D]'
                            : 'text-[#00C896]'
                          : 'text-[#00C896]'
                      }`}
                    >
                      {isUp ? '+' : ''}
                      {item.change}
                      {item.format === 'currency' ? '%' : ''}
                    </span>
                    <span className="text-[11px] text-[#8892B0]">{item.changeLabel}</span>
                  </>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ═══ Charts Row ═══════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inventory Value by Category — Donut */}
        <GlassCard className="p-6" hover={false}>
          <h3 className="text-sm font-semibold text-[#F0F4FF] mb-2">
            Inventory Value by Category
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={categoryDistribution}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={110}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {categoryDistribution.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip />} />
              {categoryDistribution.length > 0 && (
                <DonutCenterLabel
                  viewBox={{ cx: '50%', cy: '50%' }}
                  total={totalValue}
                />
              )}
            </PieChart>
          </ResponsiveContainer>
          <PieLegend data={categoryDistribution} />
          <div className="grid grid-cols-2 gap-x-6 gap-y-1 mt-3 border-t border-white/[0.06] pt-3">
            {categoryDistribution.map((entry) => (
              <div key={entry.name + '-detail'} className="flex items-center justify-between text-xs">
                <span className="text-[#8892B0]">{entry.count} SKUs</span>
                <span className="text-[#F0F4FF]">{entry.percentage}%</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Monthly Stock Movement — Grouped Bar */}
        <GlassCard className="p-6" hover={false}>
          <h3 className="text-sm font-semibold text-[#F0F4FF] mb-2">
            Monthly Stock Movement
          </h3>
          <ResponsiveContainer width="100%" height={340}>
            <BarChart data={stockMovementMonthly} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis dataKey="month" stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} />
              <YAxis stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 11 }} />
              <Tooltip content={<ChartTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: 12, color: '#CBD5E1' }}
                iconType="circle"
              />
              <Bar dataKey="inbound" fill="#6C63FF" name="Inbound" radius={[5, 5, 0, 0]} barSize={14} />
              <Bar dataKey="outbound" fill="#FF4D6D" name="Outbound" radius={[5, 5, 0, 0]} barSize={14} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* ═══ Warehouse Utilization ═════════════════════════ */}
      <div>
        <h3 className="text-sm font-semibold text-[#F0F4FF] mb-3 flex items-center gap-2">
          <Warehouse className="w-4 h-4 text-[#6C63FF]" />
          Warehouse Utilization
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {warehouseData.map((wh, i) => {
            const barColor = wh.utilizationPct > 80 ? '#FFB347' : '#00C896';
            return (
              <motion.div
                key={wh.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.35 }}
                className="relative overflow-hidden rounded-2xl p-5 flex flex-col gap-3"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#8892B0]" />
                  <span className="text-xs text-[#8892B0]">{wh.location}</span>
                </div>
                <p className="text-base font-semibold text-[#F0F4FF]">{wh.name}</p>
                <div className="flex items-end justify-between">
                  <span className="text-2xl font-bold" style={{ color: barColor }}>
                    {wh.utilizationPct}%
                  </span>
                  <span className="text-xs text-[#8892B0]">
                    {wh.used.toLocaleString()} / {wh.capacity.toLocaleString()}
                  </span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${wh.utilizationPct}%`, backgroundColor: barColor }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ═══ Low Stock Alerts ══════════════════════════════ */}
      <GlassCard className="p-6" hover={false}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-[#F0F4FF]">Low Stock Alerts</h3>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FF4D6D]/15 text-[#FF4D6D]">
              {lowStockAlerts.filter((a) => a.status === 'Out of Stock').length} Critical
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#FFB347]/15 text-[#FFB347]">
              {lowStockAlerts.filter((a) => a.status === 'Low Stock').length} Low
            </span>
          </div>
          <Link
            to="/inventory/products"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#6C63FF] hover:text-[#00D9C0] transition-colors"
          >
            View All Products <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {['SKU', 'Product', 'Category', 'Stock', 'Reorder', 'Days Left', 'Status'].map((h) => (
                  <th
                    key={h}
                    className="px-3 py-2.5 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lowStockAlerts.map((alert, idx) => {
                const isCritical = alert.status === 'Out of Stock';
                const isLow = alert.status === 'Low Stock';
                return (
                  <tr
                    key={idx}
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                    style={{
                      borderLeft: `3px solid ${isCritical ? '#FF4D6D' : isLow ? '#FFB347' : 'transparent'}`,
                    }}
                  >
                    <td className="px-3 py-2.5 text-[#8892B0] font-mono text-xs whitespace-nowrap">{alert.sku}</td>
                    <td className="px-3 py-2.5 text-[#F0F4FF] whitespace-nowrap">{alert.name}</td>
                    <td className="px-3 py-2.5 text-[#CBD5E1] whitespace-nowrap">{alert.category}</td>
                    <td
                      className="px-3 py-2.5 font-bold whitespace-nowrap"
                      style={{ color: isCritical ? '#FF4D6D' : '#FFB347' }}
                    >
                      {alert.stock}
                    </td>
                    <td className="px-3 py-2.5 text-[#8892B0] whitespace-nowrap">{alert.reorder}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          alert.daysUntilStockout === 0
                            ? 'text-[#FF4D6D]'
                            : alert.daysUntilStockout <= 3
                            ? 'text-[#FFB347]'
                            : 'text-[#8892B0]'
                        }`}
                      >
                        {alert.daysUntilStockout === 0 ? (
                          <AlertCircle className="w-3 h-3" />
                        ) : null}
                        {alert.daysUntilStockout}d
                      </span>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap"><Badge status={alert.status} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* ═══ Recent Stock Movements ════════════════════════ */}
      <GlassCard className="p-6" hover={false}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-[#F0F4FF]">Recent Stock Movements</h3>
          <Link
            to="/inventory/stock-movements"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#6C63FF] hover:text-[#00D9C0] transition-colors"
          >
            View All Movements <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {['Date', 'SKU', 'Product', 'Type', 'Qty', 'Reference', 'Warehouse'].map((h) => (
                  <th
                    key={h}
                    className="px-3 py-2.5 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stockMovements.slice(0, 6).map((mov, idx) => (
                <tr
                  key={idx}
                  className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-3 py-2.5 text-[#CBD5E1] whitespace-nowrap text-xs">
                    {new Date(mov.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-3 py-2.5 text-[#8892B0] font-mono text-xs whitespace-nowrap">{mov.sku}</td>
                  <td className="px-3 py-2.5 text-[#F0F4FF] whitespace-nowrap max-w-[160px] truncate">{mov.name}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap"><Badge status={mov.type} /></td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        mov.type === 'Outbound' || (mov.type === 'Adjustment' && mov.qty < 0)
                          ? 'text-[#FF4D6D]'
                          : 'text-[#00C896]'
                      }`}
                    >
                      {mov.qty > 0 ? `+${mov.qty}` : mov.qty}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-[#6C63FF] font-mono text-xs whitespace-nowrap">{mov.ref}</td>
                  <td className="px-3 py-2.5 text-[#8892B0] whitespace-nowrap text-xs">{mov.warehouse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </motion.div>
  );
}
