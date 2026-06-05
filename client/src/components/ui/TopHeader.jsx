import { useLocation } from 'react-router-dom';
import { Bell, Search, Menu, ChevronRight, Sparkles } from 'lucide-react';

const pathLabels = {
  accounting: 'Accounting',
  'chart-of-accounts': 'Chart of Accounts',
  'journal-entries': 'Journal Entries',
  'profit-loss': 'Profit & Loss',
  inventory: 'Inventory',
  products: 'Products',
  'stock-movements': 'Stock Movements',
  analytics: 'Analytics',
  expenses: 'Expenses',
  records: 'Records',
  budgets: 'Budgets',
  reports: 'Reports',
};

function Breadcrumb({ pathname }) {
  const segments = pathname.split('/').filter(Boolean);
  return (
    <div className="flex items-center gap-2 text-sm">
      {/* Glowing app icon badge — lg only */}
      <div className="hidden lg:flex w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 items-center justify-center shrink-0">
        <Sparkles className="w-3.5 h-3.5 text-white" />
      </div>

      {/* Home */}
      <span className="text-[#8892B0] hover:text-[#F0F4FF] transition-colors cursor-default">
        Home
      </span>

      {/* Path segments */}
      {segments.map((seg, i) => {
        const isLast = i === segments.length - 1;
        return (
          <span key={i} className="flex items-center gap-2">
            <ChevronRight className="w-3 h-3 text-[#8892B0]" />
            {isLast ? (
              <span className="bg-white/[0.05] border border-white/[0.08] px-2 py-0.5 rounded-md text-xs text-[#F0F4FF] font-semibold">
                {pathLabels[seg] || seg.charAt(0).toUpperCase() + seg.slice(1)}
              </span>
            ) : (
              <span className="text-[#8892B0]">
                {pathLabels[seg] || seg.charAt(0).toUpperCase() + seg.slice(1)}
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export default function TopHeader({ onMenuClick }) {
  const location = useLocation();

  return (
    <header
      className="sticky top-0 z-20 h-[68px] bg-gradient-to-r from-[#0D1121]/90 via-[#0A0E1A]/85 to-[#0D1121]/90 backdrop-blur-2xl border-b border-white/[0.10] flex items-center justify-between px-6 relative before:absolute before:inset-x-0 before:top-0 before:h-[1px] before:bg-gradient-to-r before:from-transparent before:via-indigo-500/40 before:to-transparent before:content-['']"
      style={{ boxShadow: '0 1px 0 rgba(108,99,255,0.15)' }}
    >
      {/* Left side */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg hover:bg-white/[0.06] text-[#8892B0] lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Breadcrumb pathname={location.pathname} />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Search bar */}
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8892B0]" />
          <input
            type="search"
            placeholder="Search..."
            className="w-72 pl-10 pr-4 py-2 bg-white/[0.05] border border-white/[0.10] rounded-xl text-sm text-[#F0F4FF] placeholder:text-white/25 focus:ring-1 focus:ring-indigo-500/30 focus:border-indigo-500/50 focus:w-80 transition-all duration-200"
          />
        </div>

        {/* Action pills container */}
        <div className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.06] rounded-2xl px-3 py-1.5">
          {/* Bell */}
          <button className="relative p-2 rounded-xl hover:bg-indigo-500/10 hover:text-indigo-400 transition-all duration-200 text-[#8892B0]">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full animate-pulse bg-[#FF4D6D]" />
          </button>

          {/* Divider */}
          <div className="w-px h-5 bg-white/[0.08]" />

          {/* Avatar */}
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white ring-2 ring-indigo-500/40 ring-offset-1 ring-offset-transparent">
              JD
            </div>
            <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-400 border border-[#0A0E1A]" />
          </div>

          {/* User info — lg only */}
          <div className="hidden lg:block leading-tight">
            <p className="text-xs font-semibold text-[#F0F4FF]">Jane Doe</p>
            <p className="text-[10px] text-[#8892B0]">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
