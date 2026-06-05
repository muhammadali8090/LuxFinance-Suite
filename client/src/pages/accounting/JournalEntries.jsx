import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, ChevronDown, ChevronRight, Search } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import { allJournalEntries } from '../../data/accountingData';

const statusOptions = ['All', 'Posted', 'Draft', 'Pending Review'];
const dateOptions = ['All Dates', 'Today', 'This Week', 'This Month'];
const PAGE_SIZE = 8;

function formatCurrency(v) {
  return `$${v.toLocaleString()}`;
}

export default function JournalEntries() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All Dates');
  const [expandedEntries, setExpandedEntries] = useState(['JE-2026-0621', 'JE-2026-0616', 'JE-2026-0609']);
  const [page, setPage] = useState(1);

  const toggleExpand = (entryId) => {
    setExpandedEntries((prev) =>
      prev.includes(entryId) ? prev.filter((e) => e !== entryId) : [...prev, entryId]
    );
  };

  // Filter
  let filtered = [...allJournalEntries];
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter((e) =>
      e.entry.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.accounts.toLowerCase().includes(q) ||
      (e.reference && e.reference.toLowerCase().includes(q))
    );
  }
  if (statusFilter !== 'All') {
    filtered = filtered.filter((e) => e.status === statusFilter);
  }
  if (dateFilter !== 'All Dates') {
    const now = new Date('2026-06-04');
    const cutoff = new Date(now);
    if (dateFilter === 'Today') cutoff.setHours(0, 0, 0, 0);
    else if (dateFilter === 'This Week') cutoff.setDate(cutoff.getDate() - 7);
    else if (dateFilter === 'This Month') cutoff.setMonth(cutoff.getMonth() - 1);
    filtered = filtered.filter((e) => new Date(e.date) >= cutoff);
  }

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Summary
  const totalDebits = filtered.reduce((s, e) => s + e.totalDebit, 0);
  const totalCredits = filtered.reduce((s, e) => s + e.totalCredit, 0);
  const postedCount = allJournalEntries.filter((e) => e.status === 'Posted').length;
  const draftCount = allJournalEntries.filter((e) => e.status === 'Draft').length;
  const pendingCount = allJournalEntries.filter((e) => e.status === 'Pending Review').length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      <PageHeader title="Journal Entries" subtitle="Record and manage financial transactions">
        <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#6C63FF] to-[#00D9C0] rounded-xl text-sm font-semibold text-white hover:opacity-90 transition-opacity">
          <FileText className="w-4 h-4" />
          New Entry
        </button>
      </PageHeader>

      {/* Summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="text-[11px] text-[#8892B0] uppercase tracking-wider">Total Entries</p>
          <p className="text-lg font-semibold text-[#F0F4FF]">{allJournalEntries.length}</p>
        </div>
        <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="text-[11px] text-[#8892B0] uppercase tracking-wider">Total Debits</p>
          <p className="text-lg font-semibold text-[#00C896]">{formatCurrency(totalDebits)}</p>
        </div>
        <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="text-[11px] text-[#8892B0] uppercase tracking-wider">Total Credits</p>
          <p className="text-lg font-semibold text-[#FF4D6D]">{formatCurrency(totalCredits)}</p>
        </div>
        <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <p className="text-[11px] text-[#8892B0] uppercase tracking-wider">Posted / Draft / Pending</p>
          <p className="text-lg font-semibold text-[#F0F4FF]">
            <span className="text-[#00C896]">{postedCount}</span>
            <span className="text-[#8892B0] mx-1">/</span>
            <span className="text-[#F59E0B]">{draftCount}</span>
            <span className="text-[#8892B0] mx-1">/</span>
            <span className="text-[#3B82F6]">{pendingCount}</span>
          </p>
        </div>
      </div>

      {/* Filter/Action bar */}
      <GlassCard className="p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8892B0]" />
          <input
            type="search"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by description, reference, or account..."
            className="w-full pl-10 pr-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] placeholder:text-white/25 focus:border-[#6C63FF]/50 focus:ring-0 transition-all"
          />
        </div>
        <select
          value={dateFilter}
          onChange={(e) => { setDateFilter(e.target.value); setPage(1); }}
          className="px-4 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 focus:ring-0 transition-all cursor-pointer min-w-[130px]"
        >
          {dateOptions.map((d) => (
            <option key={d} value={d} className="bg-[#0D1121]">{d}</option>
          ))}
        </select>
        <div className="flex flex-wrap gap-1.5">
          {statusOptions.map((s) => (
            <button
              key={s}
              onClick={() => { setStatusFilter(s); setPage(1); }}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === s
                  ? 'bg-[#6C63FF] text-white'
                  : 'bg-white/[0.04] text-[#8892B0] hover:text-[#F0F4FF]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Entries Accordion List */}
      {paged.length === 0 ? (
        <GlassCard className="p-12 text-center">
          <p className="text-sm text-[#8892B0]">No journal entries match your filters.</p>
        </GlassCard>
      ) : (
        <div className="space-y-0">
          {paged.map((entry, idx) => {
            const isExpanded = expandedEntries.includes(entry.entry);
            return (
              <div
                key={entry.entry}
                className="overflow-hidden"
                style={{
                  background: isExpanded ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.015)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderBottom: idx < paged.length - 1 ? 'none' : '1px solid rgba(255,255,255,0.06)',
                  borderRadius: idx === 0 ? '12px 12px 0 0' : idx === paged.length - 1 ? '0 0 12px 12px' : '0',
                }}
              >
                {/* Main row */}
                <button
                  onClick={() => toggleExpand(entry.entry)}
                  className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex-shrink-0">
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-[#8892B0]" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-[#8892B0]" />
                    )}
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#6C63FF] w-32 flex-shrink-0">{entry.entry}</span>
                  <span className="text-xs text-[#8892B0] w-24 flex-shrink-0">{entry.date}</span>
                  <span className="text-sm text-[#F0F4FF] flex-1 truncate">{entry.description}</span>
                  <span className="text-sm text-[#CBD5E1] font-mono flex-shrink-0 text-right w-32">
                    {formatCurrency(entry.totalDebit)}
                  </span>
                  <Badge status={entry.status} />
                </button>

                {/* Expanded detail */}
                {isExpanded && (
                  <div className="px-5 pb-4 pl-14">
                    {/* Entry metadata */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3 text-xs">
                      <div>
                        <span className="text-[#8892B0]">Type:</span>{' '}
                        <span className="text-[#F0F4FF] font-medium">{entry.type || '—'}</span>
                      </div>
                      <div>
                        <span className="text-[#8892B0]">Reference:</span>{' '}
                        <span className="text-[#F0F4FF] font-mono font-medium">{entry.reference || '—'}</span>
                      </div>
                      <div>
                        <span className="text-[#8892B0]">Total Debit:</span>{' '}
                        <span className="text-[#00C896] font-mono font-semibold">{formatCurrency(entry.totalDebit)}</span>
                      </div>
                      <div>
                        <span className="text-[#8892B0]">Total Credit:</span>{' '}
                        <span className="text-[#FF4D6D] font-mono font-semibold">{formatCurrency(entry.totalCredit)}</span>
                      </div>
                    </div>

                    {/* Line items table */}
                    <div className="overflow-x-auto rounded-lg" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-white/[0.06]">
                            <th className="px-4 py-2 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Account</th>
                            <th className="px-4 py-2 text-right text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Debit</th>
                            <th className="px-4 py-2 text-right text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Credit</th>
                            <th className="px-4 py-2 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider">Notes</th>
                          </tr>
                        </thead>
                        <tbody>
                          {entry.lines.map((line, li) => (
                            <tr key={li} className="border-b border-white/[0.02] hover:bg-white/[0.02] transition-colors">
                              <td className="px-4 py-2.5 text-[#F0F4FF] font-medium">{line.account}</td>
                              <td className="px-4 py-2.5 text-right font-mono text-xs text-[#00C896]">
                                {line.debit > 0 ? formatCurrency(line.debit) : '—'}
                              </td>
                              <td className="px-4 py-2.5 text-right font-mono text-xs text-[#FF4D6D]">
                                {line.credit > 0 ? formatCurrency(line.credit) : '—'}
                              </td>
                              <td className="px-4 py-2.5 text-[11px] text-[#8762B0]">{line.notes || '—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-xl text-xs font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: page === 1 ? '#8892B0' : '#F0F4FF',
            }}
          >
            Previous
          </button>
          <span className="text-[#8892B0] text-xs">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-xl text-xs font-semibold transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: page === totalPages ? '#8892B0' : '#F0F4FF',
            }}
          >
            Next
          </button>
        </div>
      )}

      {/* Bottom summary */}
      <GlassCard className="p-4">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#00C896]" />
            <span className="text-[#8892B0]">Posted:</span>
            <span className="text-[#F0F4FF] font-semibold">{postedCount}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#F59E0B]" />
            <span className="text-[#8892B0]">Draft:</span>
            <span className="text-[#F0F4FF] font-semibold">{draftCount}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#3B82F6]" />
            <span className="text-[#8892B0]">Pending Review:</span>
            <span className="text-[#F0F4FF] font-semibold">{pendingCount}</span>
          </div>
          <div className="w-px h-4 hidden sm:block" style={{ background: 'rgba(255,255,255,0.1)' }} />
          <span className="text-[#8892B0]">
            Showing {paged.length} of {filtered.length} entries
          </span>
        </div>
      </GlassCard>
    </motion.div>
  );
}
