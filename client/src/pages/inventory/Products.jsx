import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Plus, Edit, Eye, Download, Package, CheckCircle, AlertTriangle, XCircle,
  ChevronUp, ChevronDown, ChevronLeft, ChevronRight,
} from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import SearchBar from '../../components/ui/SearchBar';
import Badge from '../../components/ui/Badge';
import GlassCard from '../../components/ui/GlassCard';
import { products, categoryDistribution } from '../../data/inventoryData';

// ─── Category Color Map ─────────────────────────────────
const catColors = {
  Electronics: { bg: '#6C63FF', text: '#B3AAFF' },
  Apparel: { bg: '#00D9C0', text: '#66F2D8' },
  Furniture: { bg: '#FF4D6D', text: '#FF99AD' },
  'Food & Bev': { bg: '#FFB347', text: '#FFCF80' },
  Other: { bg: '#8892B0', text: '#B8C4DC' },
};

const categoryBadgeStyle = {
  Electronics: 'bg-[#6C63FF]/15 text-[#B3AAFF] border border-[#6C63FF]/25',
  Apparel: 'bg-[#00D9C0]/15 text-[#66F2D8] border border-[#00D9C0]/25',
  Furniture: 'bg-[#FF4D6D]/15 text-[#FF99AD] border border-[#FF4D6D]/25',
  'Food & Bev': 'bg-[#FFB347]/15 text-[#FFCF80] border border-[#FFB347]/25',
  Other: 'bg-[#8892B0]/15 text-[#B8C4DC] border border-[#8892B0]/25',
};

// ─── Derived Data ───────────────────────────────────────
const categories = ['All', ...new Set(products.map((p) => p.category))];
const statuses = ['All', 'In Stock', 'Low Stock', 'Out of Stock'];
const suppliers = ['All', ...new Set(products.map((p) => p.supplier))];

const PAGE_SIZE = 10;

// ─── Sort Arrow ─────────────────────────────────────────
function SortArrow({ dir }) {
  if (!dir) return <span className="w-3 h-3 inline-block" />;
  return dir === 'asc'
    ? <ChevronUp className="w-3 h-3 inline" />
    : <ChevronDown className="w-3 h-3 inline" />;
}

export default function Products() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [supplierFilter, setSupplierFilter] = useState('All');
  const [page, setPage] = useState(0);
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');

  // ── Filter & Sort ─────────────────────────────────────
  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      const s = search.toLowerCase();
      const matchesSearch =
        !s ||
        p.name.toLowerCase().includes(s) ||
        p.sku.toLowerCase().includes(s) ||
        p.supplier.toLowerCase().includes(s);
      const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchesSupplier = supplierFilter === 'All' || p.supplier === supplierFilter;
      return matchesSearch && matchesCategory && matchesStatus && matchesSupplier;
    });

    if (sortKey) {
      result = [...result].sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        if (typeof av === 'number' && typeof bv === 'number') {
          return sortDir === 'asc' ? av - bv : bv - av;
        }
        return sortDir === 'asc'
          ? String(av).localeCompare(String(bv))
          : String(bv).localeCompare(String(av));
      });
    }
    return result;
  }, [search, categoryFilter, statusFilter, supplierFilter, sortKey, sortDir]);

  const paginated = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  // ── Stats ─────────────────────────────────────────────
  const inStockCount = products.filter((p) => p.status === 'In Stock').length;
  const lowStockCount = products.filter((p) => p.status === 'Low Stock').length;
  const outStockCount = products.filter((p) => p.status === 'Out of Stock').length;

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
    setPage(0);
  };

  // ── Category value bar data ───────────────────────────
  const catBarData = categoryDistribution.map((c) => ({
    ...c,
    pct: c.percentage,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* ── Header ──────────────────────────────────────── */}
      <PageHeader
        title="Product Catalog"
        subtitle="1,284 SKUs across 5 categories"
      >
        <button className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#F0F4FF] border border-white/[0.12] bg-white/[0.04] hover:bg-white/[0.08] transition-colors inline-flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export
        </button>
        <button className="gradient-btn px-4 py-2.5 inline-flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </PageHeader>

      {/* ── Stats Strip ─────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.08]"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          <Package className="w-5 h-5 text-[#6C63FF]" />
          <div>
            <p className="text-xs text-[#8892B0]">Total Products</p>
            <p className="text-lg font-bold text-[#F0F4FF]">{products.length}</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.08]"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          <CheckCircle className="w-5 h-5 text-[#00C896]" />
          <div>
            <p className="text-xs text-[#8892B0]">In Stock</p>
            <p className="text-lg font-bold text-[#00C896]">{inStockCount}</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.08]"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          <AlertTriangle className="w-5 h-5 text-[#FFB347]" />
          <div>
            <p className="text-xs text-[#8892B0]">Low Stock</p>
            <p className="text-lg font-bold text-[#FFB347]">{lowStockCount}</p>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/[0.08]"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          <XCircle className="w-5 h-5 text-[#FF4D6D]" />
          <div>
            <p className="text-xs text-[#8892B0]">Out of Stock</p>
            <p className="text-lg font-bold text-[#FF4D6D]">{outStockCount}</p>
          </div>
        </motion.div>
      </div>

      {/* ── Filter Bar ──────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
        <SearchBar
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(0);
          }}
          placeholder="Search by name, SKU, or supplier..."
          className="flex-1 min-w-[200px]"
        />
        <select
          value={categoryFilter}
          onChange={(e) => { setCategoryFilter(e.target.value); setPage(0); }}
          className="px-3 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 focus:ring-0 cursor-pointer min-w-[150px]"
        >
          {categories.map((c) => (
            <option key={c} value={c} className="bg-[#0D1121] text-[#F0F4FF]">
              {c === 'All' ? 'All Categories' : c}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}
          className="px-3 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 focus:ring-0 cursor-pointer min-w-[140px]"
        >
          {statuses.map((s) => (
            <option key={s} value={s} className="bg-[#0D1121] text-[#F0F4FF]">
              {s === 'All' ? 'All Statuses' : s}
            </option>
          ))}
        </select>
        <select
          value={supplierFilter}
          onChange={(e) => { setSupplierFilter(e.target.value); setPage(0); }}
          className="px-3 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-sm text-[#F0F4FF] focus:border-[#6C63FF]/50 focus:ring-0 cursor-pointer min-w-[160px]"
        >
          {suppliers.map((s) => (
            <option key={s} value={s} className="bg-[#0D1121] text-[#F0F4FF]">
              {s === 'All' ? 'All Suppliers' : s}
            </option>
          ))}
        </select>
      </div>

      {/* ── Products Table ──────────────────────────────── */}
      <GlassCard className="overflow-hidden" hover={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/[0.08]">
                <th
                  onClick={() => handleSort('sku')}
                  className="px-3 py-3 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap cursor-pointer hover:text-[#F0F4FF] select-none"
                >
                  SKU <SortArrow dir={sortKey === 'sku' ? sortDir : null} />
                </th>
                <th
                  onClick={() => handleSort('name')}
                  className="px-3 py-3 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap cursor-pointer hover:text-[#F0F4FF] select-none"
                >
                  Product <SortArrow dir={sortKey === 'name' ? sortDir : null} />
                </th>
                <th className="px-3 py-3 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap">
                  Category
                </th>
                <th className="px-3 py-3 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap">
                  Supplier
                </th>
                <th
                  onClick={() => handleSort('price')}
                  className="px-3 py-3 text-right text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap cursor-pointer hover:text-[#F0F4FF] select-none"
                >
                  Price <SortArrow dir={sortKey === 'price' ? sortDir : null} />
                </th>
                <th
                  className="px-3 py-3 text-right text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap"
                >
                  Cost
                </th>
                <th
                  onClick={() => handleSort('stock')}
                  className="px-3 py-3 text-center text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap cursor-pointer hover:text-[#F0F4FF] select-none"
                >
                  Stock <SortArrow dir={sortKey === 'stock' ? sortDir : null} />
                </th>
                <th className="px-3 py-3 text-center text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap">
                  Reorder
                </th>
                <th
                  onClick={() => handleSort('inventoryValue')}
                  className="px-3 py-3 text-right text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap cursor-pointer hover:text-[#F0F4FF] select-none"
                >
                  Value <SortArrow dir={sortKey === 'inventoryValue' ? sortDir : null} />
                </th>
                <th className="px-3 py-3 text-left text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap">
                  Restocked
                </th>
                <th className="px-3 py-3 text-center text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap">
                  Status
                </th>
                <th className="px-3 py-3 text-center text-[11px] font-semibold text-[#8892B0] uppercase tracking-wider whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((p, i) => {
                const cat = catColors[p.category] || { bg: '#8892B0', text: '#B8C4DC' };
                const stockColor =
                  p.status === 'Out of Stock'
                    ? '#FF4D6D'
                    : p.status === 'Low Stock'
                    ? '#FFB347'
                    : '#00C896';
                return (
                  <tr
                    key={p.sku || i}
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-3 py-2.5 text-[#8892B0] font-mono text-xs whitespace-nowrap">
                      {p.sku}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ backgroundColor: cat.bg + '22', color: cat.text }}
                        >
                          {p.name.charAt(0)}
                        </div>
                        <span className="text-[#F0F4FF] text-sm">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${categoryBadgeStyle[p.category] || 'bg-gray-500/15 text-gray-400'}`}
                      >
                        {p.category}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-[#CBD5E1] text-xs whitespace-nowrap">
                      {p.supplier}
                    </td>
                    <td className="px-3 py-2.5 text-[#F0F4FF] font-mono text-xs text-right whitespace-nowrap">
                      ${p.price.toLocaleString()}
                    </td>
                    <td className="px-3 py-2.5 text-[#8892B0] font-mono text-xs text-right whitespace-nowrap">
                      ${p.cost.toLocaleString()}
                    </td>
                    <td className="px-3 py-2.5 text-center whitespace-nowrap">
                      <span
                        className="text-sm font-bold font-mono"
                        style={{ color: stockColor }}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-[#8892B0] text-xs text-center whitespace-nowrap">
                      {p.reorder}
                    </td>
                    <td className="px-3 py-2.5 text-[#F0F4FF] font-mono text-xs text-right whitespace-nowrap">
                      ${(p.inventoryValue || 0).toLocaleString()}
                    </td>
                    <td className="px-3 py-2.5 text-[#8892B0] text-xs whitespace-nowrap">
                      {new Date(p.lastRestocked).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="px-3 py-2.5 text-center whitespace-nowrap">
                      <Badge status={p.status} />
                    </td>
                    <td className="px-3 py-2.5 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1.5">
                        <button className="p-1.5 rounded-lg hover:bg-white/[0.08] transition-colors text-[#8892B0] hover:text-[#F0F4FF]">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-white/[0.08] transition-colors text-[#8892B0] hover:text-[#F0F4FF]">
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={12} className="px-4 py-16 text-center text-sm text-[#8892B0]">
                    No products match the current filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* ── Inventory Value by Category Bar ─────────────── */}
      <GlassCard className="p-5" hover={false}>
        <h3 className="text-xs font-semibold text-[#8892B0] uppercase tracking-wider mb-4">
          Inventory Value by Category
        </h3>
        <div className="flex items-center gap-1 h-6 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          {catBarData.map((cat) => (
            <div
              key={cat.name}
              className="h-full transition-all duration-500"
              style={{ width: `${cat.pct}%`, backgroundColor: cat.color }}
              title={`${cat.name}: ${cat.pct}% — $${cat.value.toLocaleString()}`}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-1 mt-3">
          {catBarData.map((cat) => (
            <div key={cat.name} className="flex items-center gap-1.5 text-xs text-[#8892B0]">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
              {cat.name} ({cat.pct}%)
            </div>
          ))}
        </div>
      </GlassCard>

      {/* ── Pagination ──────────────────────────────────── */}
      <div className="flex items-center justify-between text-sm text-[#8892B0]">
        <span>
          Showing {filtered.length === 0 ? 0 : page * PAGE_SIZE + 1}–
          {Math.min((page + 1) * PAGE_SIZE, filtered.length)} of {filtered.length} products
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.08] transition-colors inline-flex items-center gap-1"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Previous
          </button>
          <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-xs font-semibold text-[#F0F4FF]">
            Page {page + 1} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
            className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-sm disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/[0.08] transition-colors inline-flex items-center gap-1"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
