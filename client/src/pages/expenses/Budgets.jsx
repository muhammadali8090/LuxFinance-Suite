import { motion } from 'framer-motion';
import PageHeader from '../../components/ui/PageHeader';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import DataTable from '../../components/ui/DataTable';
import { budgets, totalBudgetSpent } from '../../data/expensesData';

function getBarColor(pct) {
  if (pct < 70) return '#00C896';
  if (pct <= 90) return '#FFB347';
  return '#FF4D6D';
}

function renderProgressBar(v, row) {
  const pct = Math.round((row.spent / row.allocated) * 100);
  const color = getBarColor(pct);
  return (
    <div className="flex items-center gap-2">
      <div className="bg-white/[0.06] rounded-full h-2 w-full max-w-[120px]">
        <div
          className="rounded-full h-2 transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-xs text-[#8892B0]">{pct}%</span>
    </div>
  );
}

const budgetColumns = [
  { key: 'name', label: 'Budget Name' },
  { key: 'period', label: 'Period' },
  { key: 'allocated', label: 'Allocated', render: (v) => `$${v.toLocaleString()}` },
  { key: 'spent', label: 'Spent', render: (v) => `$${v.toLocaleString()}` },
  {
    key: 'remaining',
    label: 'Remaining',
    render: (v, row) => `$${(row.allocated - row.spent).toLocaleString()}`,
  },
  {
    key: 'utilization',
    label: 'Utilization',
    render: renderProgressBar,
    sortable: false,
  },
  { key: 'status', label: 'Status', render: (v) => <Badge status={v} /> },
];

export default function Budgets() {
  const totalUtilization = Math.round((totalBudgetSpent.spent / totalBudgetSpent.allocated) * 100);
  const totalColor = getBarColor(totalUtilization);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <PageHeader title="Budgets" subtitle="Manage department budgets and track utilization" />

      {/* Total Budget Summary */}
      <GlassCard hover={false}>
        <div className="p-6 flex flex-col lg:flex-row items-start lg:items-center gap-6">
          <div className="flex-1 space-y-1">
            <p className="label-caption">Total Budget</p>
            <p className="text-3xl font-extrabold text-[#F0F4FF] tracking-tight">
              ${totalBudgetSpent.allocated.toLocaleString()}
            </p>
          </div>
          <div className="flex-1 space-y-1">
            <p className="label-caption">Total Spent</p>
            <p className="text-3xl font-extrabold text-[#F0F4FF] tracking-tight">
              ${totalBudgetSpent.spent.toLocaleString()}
            </p>
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <span className="label-caption">Utilization</span>
              <span className="text-sm font-semibold" style={{ color: totalColor }}>
                {totalUtilization}%
              </span>
            </div>
            <div className="bg-white/[0.06] rounded-full h-6 w-full overflow-hidden">
              <div
                className="rounded-full h-6 transition-all duration-700 ease-out"
                style={{ width: `${totalUtilization}%`, backgroundColor: totalColor }}
              />
            </div>
            <p className="text-xs text-[#8892B0]">
              ${totalBudgetSpent.spent.toLocaleString()} spent of ${totalBudgetSpent.allocated.toLocaleString()} allocated
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Budget Details Table */}
      <GlassCard hover={false}>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-[#F0F4FF] mb-4">Budget Details</h3>
          <DataTable columns={budgetColumns} data={budgets} />
        </div>
      </GlassCard>
    </motion.div>
  );
}
