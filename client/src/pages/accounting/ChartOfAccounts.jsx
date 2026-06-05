import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, ChevronDown, ChevronRight, Edit2, Eye, CheckCircle } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import { chartOfAccounts } from '../../data/accountingData';

const typeFilters = ['All', 'Asset', 'Liability', 'Equity', 'Revenue', 'Expense'];
const balanceFilters = ['All', 'Positive', 'Negative', 'Zero'];

const typeColors = {
  Asset: 'bg-[#3B82F6]/15 text-[#3B82F6]',
  Liability: 'bg-[#FF4D6D]/15 text-[#FF4D6D]',
  Equity: 'bg-[#6C63FF]/15 text-[#6C63FF]',
  Revenue: 'bg-[#00C896]/15 text-[#00C896]',
  Expense: 'bg-[#F59E0B]/15 text-[#F59E0B]',
};

const typeOrder = ['Asset', 'Liability', 'Equity', 'Revenue', 'Expense'];

function formatCurrency(v) {
  const abs = Math.abs(v);
  const sign = v < 0 ? '-' : '';
  return `${sign}$${abs.toLocaleString()}`;
}

export default function ChartOfAccounts() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [balanceFilter, setBalanceFilter] = useState('All');
  const [expandedGroups, setExpandedGroups] = useState(['Asset', 'Liability', 'Equity', 'Revenue', 'Expense']);

  const toggleGroup = (group) => {
    setExpandedGroups((prev) =>
      prev.includes(group) ? prev.filter((g) => g !== group) : [...prev, group]
    );
  };

  // Compute counts per type
  const typeCounts = {};
  chartOfAccounts.forEach((a) => {
    typeCounts[a.type] = (typeCounts[a.type] || 0) + 1;
  });

  // Filter
  let filtered = chartOfAccounts;
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter((a) =>
      a.name.toLowerCase().includes(q) || a.code.includes(q)
    );
  }
  if (typeFilter !== 'All') {
    filtered = filtered.filter((a) => a.type === typeFilter);
  }
  if (balanceFilter === 'Positive') {
    filtered = filtered.filter((a) => a.balance > 0);
  } else if (balanceFilter === 'Negative') {
    filtered = filtered.filter((a) => a.balance < 0);
  } else if (balanceFilter === 'Zero') {
    filtered = filtered.filter((a) => a.balance === 0);
  }

  // Group filtered results by type
  const grouped = {};
  typeOrder.forEach((t) => {
    const accounts = filtered.filter((a) => a.type === t);
    if (accounts.length > 0) grouped[t] = accounts;
  });

  // Totals
  const totalAssets = chartOfAccounts.filter((a) => a.type === 'Asset').reduce((s, a) => s + a.balance, 0);
  const totalLiabilities = chartOfAccounts.filter((a) => a.type === 'Liability').reduce((s, a) => s + a.balance, 0);
  const totalEquity = chartOfAccounts.filter((a) => a.type === 'Equity').reduce((s, a) => s + a.balance, 0);
  const isBalanced = Math.abs(totalAssets - (totalLiabilities + totalEquity)) < 0.01;

  const groupColors = {
    Asset: 'rgba(59,130,246,0.06)',
    Liability: 'rgba(255,77,109,0.06)',
    Equity: 'rgba(108,99,255,0.06)',
    Revenue: 'rgba(0,200,150,0.06)',
    Expense: 'rgba(245,158,11,0.06)',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <PageHeader title="Chart of Accounts" subtitle="Manage your account structure">
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#6C63FF] to-[#00D9C0] rounded-xl text-sm font-semibold text-white hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" />
          Add Account
        </button>
      </PageHeader>

      {/* Account count summary bar */}
      <div className="flex flex-wrap gap-2">
        {typeOrder.map((type) => {
          const count = typeCounts[type] || 0;
          return (
            <button
              key={type}
              onClick={() => {
                setTypeFilter(typeFilter === type ? 'All' : type);
                setExpandedGroups((prev) =>
                  prev.includes(type) ? prev : [...prev, type]
                );
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                typeFilter === type
                  ? `${typeColors[type]} ring-1 ring-current`
                  : 'bg-white/[0.04] text-[#8892B0] hover:text-[#F0F4FF]'
              }`}
            >
              {type}
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                typeFilter === type ? 'bg-current/10' : 'bg-white/[0.06]'
              }`}>{count}</span>
            </button>
          );
        })}
        <div className="ml-auto text-xs text-[#8892B0] self-center">
          {filtered.length} of {chartOfAccounts.length} accounts
        </div>
      </div>

      {/* Filter bar */}
      <GlassCard className="p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8892B0]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by account name or code..."
            className="w-full pl-10 pr-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] placeholder:text-white/25 focus:border-[#6C63FF]/50 focus:ring-0 transition-all"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 focus:ring-0 transition-all cursor-pointer min-w-[130px]"
        >
          {typeFilters.map((t) => (
            <option key={t} value={t} className="bg-[#0D1121]">
              {t === 'All' ? 'All Types' : t}
            </option>
          ))}
        </select>
        <select
          value={balanceFilter}
          onChange={(e) => setBalanceFilter(e.target.value)}
          className="px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 focus:ring-0 transition-all cursor-pointer min-w-[120px]"
        >
          {balanceFilters.map((b) => (
            <option key={b} value={b} className="bg-[#0D1121]">
              {b === 'All' ? 'All Balances' : b}
            </option>
          ))}
        </select>
      </GlassCard>

      {/* Grouped Accounts Table */}
      {Object.keys(grouped).length === 0 ? (
        <GlassCard className="p-12 text-center">
          <p className="text-sm text-[#8892B0]">No accounts match your filters.</p>
        </GlassCard>
      ) : (
        Object.entries(grouped).map(([type, accounts]) => {
          const groupTotal = accounts.reduce((s, a) => s + a.balance, 0);
          const isExpanded = expandedGroups.includes(type);
          return (
            <GlassCard key={type} className="p-0 overflow-hidden" hover={false}>
              {/* Group header */}
              <button
                onClick={() => toggleGroup(type)}
                className="w-full flex items-center justify-between px-5 py-3 text-left transition-colors hover:bg-white/[0.02]"
                style={{ background: groupColors[type] }}
              >
                <div className="flex items-center gap-2">
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-[#8892B0]" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#8892B0]" />
                  )}
                  <span className="text-sm font-semibold text-[#F0F4FF]">{type}</span>
                  <Badge status={type} className="ml-1" />
                  <span className="text-[11px] text-[#8892B0]">{accounts.length} accounts</span>
                </div>
                <span className={`text-sm font-semibold font-mono ${groupTotal < 0 ? 'text-[#FF4D6D]' : 'text-[#F0F4FF]'}`}>
                  {formatCurrency(groupTotal)}
                </span>
              </button>

              {/* Group body */}
              {isExpanded && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                        <th className="px-5 py-2.5 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Code</th>
                        <th className="px-5 py-2.5 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Account Name</th>
                        <th className="px-5 py-2.5 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Type</th>
                        <th className="px-5 py-2.5 text-right text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Balance</th>
                        <th className="px-5 py-2.5 text-center text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap">YTD Change</th>
                        <th className="px-5 py-2.5 text-right text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Last Updated</th>
                        <th className="px-5 py-2.5 text-center text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accounts.map((acct) => (
                        <tr key={acct.code} className="border-b border-white/[0.03] hover:bg-white/[0.03] transition-colors">
                          <td className="px-5 py-3 text-xs font-mono text-[#6C63FF] font-semibold">{acct.code}</td>
                          <td className="px-5 py-3">
                            <p className="text-sm text-[#F0F4FF]">{acct.name}</p>
                            <p className="text-[11px] text-[#8892B0]">{acct.subtype}</p>
                          </td>
                          <td className="px-5 py-3">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold ${typeColors[acct.type]}`}>
                              {acct.type}
                            </span>
                          </td>
                          <td className={`px-5 py-3 text-sm text-right font-mono ${acct.balance < 0 ? 'text-[#FF4D6D]' : 'text-[#F0F4FF]'}`}>
                            {formatCurrency(acct.balance)}
                          </td>
                          <td className="px-5 py-3 text-center">
                            {acct.ytdChange !== 0 ? (
                              <span className={`text-xs font-semibold ${acct.ytdChange > 0 ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                                {acct.ytdChange > 0 ? `+${acct.ytdChange}%` : `${acct.ytdChange}%`}
                              </span>
                            ) : (
                              <span className="text-xs text-[#8892B0]">—</span>
                            )}
                          </td>
                          <td className="px-5 py-3 text-xs text-[#8892B0] text-right">{acct.updated}</td>
                          <td className="px-5 py-3">
                            <div className="flex items-center justify-center gap-1">
                              <button className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors" title="Edit">
                                <Edit2 className="w-3.5 h-3.5 text-[#8892B0]" />
                              </button>
                              <button className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors" title="View details">
                                <Eye className="w-3.5 h-3.5 text-[#8892B0]" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </GlassCard>
          );
        })
      )}

      {/* Summary Footer */}
      <GlassCard className="p-5" hover={false}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#F0F4FF]">Balance Check</span>
            {isBalanced ? (
              <CheckCircle className="w-4 h-4 text-[#00C896]" />
            ) : (
              <span className="text-xs text-[#FF4D6D] font-semibold">Unbalanced</span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#8892B0]">Total Assets:</span>
              <span className="font-mono font-semibold text-[#3B82F6]">{formatCurrency(totalAssets)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#8892B0]">Total Liabilities:</span>
              <span className="font-mono font-semibold text-[#FF4D6D]">{formatCurrency(totalLiabilities)}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#8892B0]">Total Equity:</span>
              <span className="font-mono font-semibold text-[#6C63FF]">{formatCurrency(totalEquity)}</span>
            </div>
            <div className="w-px h-4 hidden sm:block" style={{ background: 'rgba(255,255,255,0.1)' }} />
            <div className="flex items-center gap-2">
              <span className="text-[#8892B0]">Liabilities + Equity:</span>
              <span className={`font-mono font-semibold ${isBalanced ? 'text-[#00C896]' : 'text-[#FF4D6D]'}`}>
                {formatCurrency(totalLiabilities + totalEquity)}
              </span>
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
