import { motion } from 'framer-motion';
import { ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import PageHeader from '../../components/ui/PageHeader';
import KPICard from '../../components/ui/KPICard';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import DataTable from '../../components/ui/DataTable';
import {
  expenseKpis,
  monthlyExpenseTrend,
  expenseByCategory,
  recentExpenses,
  budgetUtilization,
} from '../../data/expensesData';

function getUtilizationColor(pct) {
  if (pct < 70) return '#00C896';
  if (pct <= 90) return '#FFB347';
  return '#FF4D6D';
}

function getUtilizationStatus(pct) {
  if (pct < 70) return 'Under Budget';
  if (pct <= 90) return 'Near Limit';
  return 'Over Budget';
}

const recentExpenseColumns = [
  { key: 'date', label: 'Date' },
  { key: 'desc', label: 'Description' },
  { key: 'category', label: 'Category', render: (v) => <Badge status={v} /> },
  { key: 'amount', label: 'Amount', render: (v) => `$${v.toLocaleString()}` },
  { key: 'submittedBy', label: 'Submitted By' },
  { key: 'status', label: 'Status', render: (v) => <Badge status={v} /> },
];

export default function ExpenseDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <PageHeader
        title="Expense Dashboard"
        subtitle="Track and manage expenses"
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {expenseKpis.map((kpi, i) => (
          <KPICard key={i} item={kpi} index={i} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Expense Trend */}
        <GlassCard hover={false}>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-[#F0F4FF] mb-4">Monthly Expense Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyExpenseTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 12 }} />
                <YAxis stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(13,17,33,0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="amount"
                  stroke="#FF4D6D"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#FF4D6D', strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#FF4D6D', strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Expense by Category */}
        <GlassCard hover={false}>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-[#F0F4FF] mb-4">Expense by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={expenseByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  dataKey="value"
                  stroke="none"
                >
                  {expenseByCategory.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'rgba(13,17,33,0.95)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-6 mt-4 flex-wrap">
              {expenseByCategory.map((entry) => (
                <div key={entry.name} className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full inline-block"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm text-[#8892B0]">{entry.name}</span>
                  <span className="text-sm font-semibold text-[#F0F4FF]">{entry.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Recent Expenses Table */}
      <GlassCard hover={false}>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-[#F0F4FF] mb-4">Recent Expenses</h3>
          <DataTable columns={recentExpenseColumns} data={recentExpenses} />
        </div>
      </GlassCard>

      {/* Budget Utilization Cards */}
      <div>
        <h3 className="text-lg font-semibold text-[#F0F4FF] mb-4">Budget Utilization</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {budgetUtilization.map((b, i) => {
            const pct = Math.round((b.spent / b.allocated) * 100);
            const color = getUtilizationColor(pct);
            const status = getUtilizationStatus(pct);
            return (
              <motion.div
                key={i}
                className="glass-card p-6 flex flex-col gap-3"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-[#F0F4FF]">{b.name}</h4>
                  <span className="text-xs text-[#8892B0]">{b.period}</span>
                </div>
                <div className="bg-white/[0.06] rounded-full h-2.5 w-full">
                  <div
                    className="rounded-full h-2.5 transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: color }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#F0F4FF] font-semibold">
                    ${b.spent.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#8892B0]">
                    of ${b.allocated.toLocaleString()}
                  </span>
                </div>
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-full w-fit"
                  style={{ backgroundColor: `${color}20`, color }}
                >
                  {status} ({pct}%)
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
