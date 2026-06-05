import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Download } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import GlassCard from '../../components/ui/GlassCard';
import DataTable from '../../components/ui/DataTable';

const periods = ['Last Month', 'Last Quarter', 'YTD'];
const allCategories = ['Travel', 'Software', 'Office', 'Marketing', 'Other'];
const departments = ['All', 'Engineering', 'Marketing', 'Sales', 'Operations'];

const periodData = {
  'Last Month': {
    totalExpenses: 284350,
    avgPerCategory: 56870,
    topCategory: 'Marketing',
    totalTransactions: 145,
    chartData: [
      { category: 'Travel', amount: 62000, color: '#FF4D6D' },
      { category: 'Software', amount: 48000, color: '#6C63FF' },
      { category: 'Office', amount: 38000, color: '#00D9C0' },
      { category: 'Marketing', amount: 85000, color: '#FFB347' },
      { category: 'Other', amount: 51350, color: '#8892B0' },
    ],
    breakdown: [
      { month: 'Week 1', category: 'Marketing', amount: 22000, runningTotal: 22000 },
      { month: 'Week 1', category: 'Software', amount: 12000, runningTotal: 34000 },
      { month: 'Week 1', category: 'Office', amount: 9500, runningTotal: 43500 },
      { month: 'Week 2', category: 'Travel', amount: 18000, runningTotal: 61500 },
      { month: 'Week 2', category: 'Marketing', amount: 25000, runningTotal: 86500 },
      { month: 'Week 2', category: 'Software', amount: 14000, runningTotal: 100500 },
      { month: 'Week 3', category: 'Office', amount: 11000, runningTotal: 111500 },
      { month: 'Week 3', category: 'Marketing', amount: 20000, runningTotal: 131500 },
      { month: 'Week 3', category: 'Travel', amount: 24000, runningTotal: 155500 },
      { month: 'Week 4', category: 'Software', amount: 15000, runningTotal: 170500 },
      { month: 'Week 4', category: 'Travel', amount: 20000, runningTotal: 190500 },
      { month: 'Week 4', category: 'Marketing', amount: 18000, runningTotal: 208500 },
    ],
  },
  'Last Quarter': {
    totalExpenses: 798000,
    avgPerCategory: 159600,
    topCategory: 'Software',
    totalTransactions: 412,
    chartData: [
      { category: 'Travel', amount: 185000, color: '#FF4D6D' },
      { category: 'Software', amount: 240000, color: '#6C63FF' },
      { category: 'Office', amount: 120000, color: '#00D9C0' },
      { category: 'Marketing', amount: 190000, color: '#FFB347' },
      { category: 'Other', amount: 63000, color: '#8892B0' },
    ],
    breakdown: [
      { month: 'Apr', category: 'Software', amount: 80000, runningTotal: 80000 },
      { month: 'Apr', category: 'Marketing', amount: 65000, runningTotal: 145000 },
      { month: 'Apr', category: 'Travel', amount: 60000, runningTotal: 205000 },
      { month: 'May', category: 'Software', amount: 85000, runningTotal: 290000 },
      { month: 'May', category: 'Marketing', amount: 70000, runningTotal: 360000 },
      { month: 'May', category: 'Travel', amount: 65000, runningTotal: 425000 },
      { month: 'Jun', category: 'Software', amount: 75000, runningTotal: 500000 },
      { month: 'Jun', category: 'Marketing', amount: 55000, runningTotal: 555000 },
      { month: 'Jun', category: 'Travel', amount: 60000, runningTotal: 615000 },
      { month: 'Jun', category: 'Office', amount: 45000, runningTotal: 660000 },
    ],
  },
  YTD: {
    totalExpenses: 1758000,
    avgPerCategory: 351600,
    topCategory: 'Software',
    totalTransactions: 890,
    chartData: [
      { category: 'Travel', amount: 410000, color: '#FF4D6D' },
      { category: 'Software', amount: 480000, color: '#6C63FF' },
      { category: 'Office', amount: 250000, color: '#00D9C0' },
      { category: 'Marketing', amount: 420000, color: '#FFB347' },
      { category: 'Other', amount: 198000, color: '#8892B0' },
    ],
    breakdown: [
      { month: 'Jan', category: 'Software', amount: 75000, runningTotal: 75000 },
      { month: 'Jan', category: 'Marketing', amount: 62000, runningTotal: 137000 },
      { month: 'Feb', category: 'Software', amount: 72000, runningTotal: 209000 },
      { month: 'Feb', category: 'Travel', amount: 58000, runningTotal: 267000 },
      { month: 'Mar', category: 'Software', amount: 80000, runningTotal: 347000 },
      { month: 'Mar', category: 'Marketing', amount: 68000, runningTotal: 415000 },
      { month: 'Apr', category: 'Software', amount: 80000, runningTotal: 495000 },
      { month: 'Apr', category: 'Marketing', amount: 65000, runningTotal: 560000 },
      { month: 'May', category: 'Software', amount: 85000, runningTotal: 645000 },
      { month: 'May', category: 'Travel', amount: 62000, runningTotal: 707000 },
      { month: 'Jun', category: 'Marketing', amount: 55000, runningTotal: 762000 },
      { month: 'Jun', category: 'Software', amount: 88000, runningTotal: 850000 },
    ],
  },
};

const breakdownColumns = [
  { key: 'month', label: 'Month' },
  { key: 'category', label: 'Category' },
  { key: 'amount', label: 'Amount', render: (v) => `$${v.toLocaleString()}` },
  { key: 'runningTotal', label: 'Running Total', render: (v) => `$${v.toLocaleString()}` },
];

function StatCard({ label, value, format = 'currency', accent = '#F0F4FF' }) {
  return (
    <div className="glass-card p-5 flex flex-col gap-1" style={{ transform: 'none' }}>
      <p className="label-caption">{label}</p>
      <p className="text-2xl font-extrabold tracking-tight" style={{ color: accent }}>
        {format === 'currency' ? `$${value.toLocaleString()}` : value.toLocaleString()}
      </p>
    </div>
  );
}

export default function Reports() {
  const [period, setPeriod] = useState('Last Month');
  const [selectedCategories, setSelectedCategories] = useState([...allCategories]);
  const [department, setDepartment] = useState('All');

  const data = periodData[period];

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const filteredChartData = data.chartData.filter((d) =>
    selectedCategories.includes(d.category)
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <PageHeader title="Reports" subtitle="Generate and export expense reports">
        <button className="gradient-btn px-4 py-2.5 text-sm inline-flex items-center gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </PageHeader>

      {/* Filters */}
      <GlassCard hover={false}>
        <div className="p-6 space-y-4">
          {/* Period Toggle */}
          <div>
            <p className="text-sm font-semibold text-[#F0F4FF] mb-3">Period</p>
            <div className="flex gap-2">
              {periods.map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    period === p
                      ? 'bg-[#6C63FF] text-white'
                      : 'bg-white/[0.04] border border-white/[0.08] text-[#8892B0] hover:text-[#F0F4FF] hover:border-white/[0.15]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Category Multi-select */}
          <div>
            <p className="text-sm font-semibold text-[#F0F4FF] mb-3">Categories</p>
            <div className="flex gap-3 flex-wrap">
              {allCategories.map((cat) => (
                <label
                  key={cat}
                  className="flex items-center gap-2 text-sm text-[#8892B0] cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="accent-[#6C63FF] w-4 h-4"
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* Department Dropdown */}
          <div>
            <p className="text-sm font-semibold text-[#F0F4FF] mb-3">Department</p>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 transition-all"
            >
              {departments.map((d) => (
                <option key={d} value={d} className="bg-[#0D1121] text-[#F0F4FF]">
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>
      </GlassCard>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Expenses" value={data.totalExpenses} accent="#6C63FF" />
        <StatCard label="Avg per Category" value={data.avgPerCategory} accent="#00D9C0" />
        <StatCard label="Top Category" value={data.topCategory} format="text" accent="#FFB347" />
        <StatCard label="Total Transactions" value={data.totalTransactions} format="number" accent="#00C896" />
      </div>

      {/* Bar Chart */}
      <GlassCard hover={false}>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-[#F0F4FF] mb-4">
            Expense by Category — {period}
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={filteredChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis
                dataKey="category"
                stroke="#8892B0"
                tick={{ fill: '#8892B0', fontSize: 12 }}
              />
              <YAxis stroke="#8892B0" tick={{ fill: '#8892B0', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(13,17,33,0.95)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 12,
                }}
              />
              <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                {filteredChartData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Month-by-Month Breakdown */}
      <GlassCard hover={false}>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-[#F0F4FF] mb-4">
            Month-by-Month Breakdown — {period}
          </h3>
          <DataTable columns={breakdownColumns} data={data.breakdown} />
        </div>
      </GlassCard>
    </motion.div>
  );
}
