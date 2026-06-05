import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Download, Plus, Eye } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import SearchBar from '../../components/ui/SearchBar';
import DataTable from '../../components/ui/DataTable';
import { allExpenses } from '../../data/expensesData';

const categories = ['All', 'Marketing', 'Software', 'Travel', 'Office', 'Other'];
const statuses = ['All', 'Approved', 'Pending', 'Rejected'];

const columns = [
  { key: 'date', label: 'Date' },
  { key: 'id', label: 'ID' },
  { key: 'desc', label: 'Description' },
  { key: 'category', label: 'Category', render: (v) => <Badge status={v} /> },
  { key: 'amount', label: 'Amount', render: (v) => `$${v.toLocaleString()}` },
  { key: 'payment', label: 'Payment Method' },
  { key: 'submittedBy', label: 'Submitted By' },
  { key: 'status', label: 'Approval Status', render: (v) => <Badge status={v} /> },
  {
    key: 'actions',
    label: 'Actions',
    sortable: false,
    render: () => (
      <button className="p-1.5 rounded-lg hover:bg-white/[0.08] transition-colors text-[#8892B0] hover:text-[#F0F4FF]">
        <Eye className="w-4 h-4" />
      </button>
    ),
  },
];

export default function Records() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    return allExpenses.filter((exp) => {
      const matchSearch =
        !search ||
        exp.desc.toLowerCase().includes(search.toLowerCase()) ||
        exp.id.toLowerCase().includes(search.toLowerCase()) ||
        exp.submittedBy.toLowerCase().includes(search.toLowerCase());
      const matchCategory = categoryFilter === 'All' || exp.category === categoryFilter;
      const matchStatus = statusFilter === 'All' || exp.status === statusFilter;
      return matchSearch && matchCategory && matchStatus;
    });
  }, [search, categoryFilter, statusFilter]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <PageHeader title="Expense Records" subtitle="View and manage all expense reports">
        <button className="gradient-btn px-4 py-2.5 text-sm inline-flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Expense
        </button>
        <button className="flex items-center justify-center w-10 h-10 rounded-xl border border-white/[0.08] bg-white/[0.04] text-[#8892B0] hover:text-[#F0F4FF] hover:bg-white/[0.08] transition-all">
          <Download className="w-4 h-4" />
        </button>
      </PageHeader>

      {/* Filter Bar */}
      <GlassCard hover={false}>
        <div className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search expenses..."
            className="sm:w-72"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 transition-all"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat} className="bg-[#0D1121] text-[#F0F4FF]">
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 transition-all"
          >
            {statuses.map((s) => (
              <option key={s} value={s} className="bg-[#0D1121] text-[#F0F4FF]">
                {s === 'All' ? 'All Statuses' : s}
              </option>
            ))}
          </select>
          <span className="text-xs text-[#8892B0] ml-auto">
            {filtered.length} of {allExpenses.length} expenses
          </span>
        </div>
      </GlassCard>

      {/* Table */}
      <DataTable columns={columns} data={filtered} />
    </motion.div>
  );
}
