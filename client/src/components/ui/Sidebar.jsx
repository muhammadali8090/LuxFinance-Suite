import { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Calculator, BookOpen, FileText, TrendingUp,
  Package, Boxes, ArrowRightLeft, BarChart3,
  DollarSign, Receipt, Target, FileBarChart,
  ChevronDown, ChevronRight, Menu, X, Sparkles,
} from 'lucide-react';

const navSections = [
  {
    label: 'Accounting',
    icon: Calculator,
    base: '/accounting',
    items: [
      { label: 'Dashboard', path: '/accounting', icon: LayoutDashboard, exact: true },
      { label: 'Chart of Accounts', path: '/accounting/chart-of-accounts', icon: BookOpen },
      { label: 'Journal Entries', path: '/accounting/journal-entries', icon: FileText },
      { label: 'Profit & Loss', path: '/accounting/profit-loss', icon: TrendingUp },
    ],
  },
  {
    label: 'Inventory',
    icon: Package,
    base: '/inventory',
    items: [
      { label: 'Dashboard', path: '/inventory', icon: LayoutDashboard, exact: true },
      { label: 'Products', path: '/inventory/products', icon: Boxes },
      { label: 'Stock Movements', path: '/inventory/stock-movements', icon: ArrowRightLeft },
      { label: 'Analytics', path: '/inventory/analytics', icon: BarChart3 },
    ],
  },
  {
    label: 'Expenses',
    icon: DollarSign,
    base: '/expenses',
    items: [
      { label: 'Dashboard', path: '/expenses', icon: LayoutDashboard, exact: true },
      { label: 'Records', path: '/expenses/records', icon: Receipt },
      { label: 'Budgets', path: '/expenses/budgets', icon: Target },
      { label: 'Reports', path: '/expenses/reports', icon: FileBarChart },
    ],
  },
];

export default function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [openSections, setOpenSections] = useState({ Accounting: true, Inventory: true, Expenses: true });

  const handleSectionClick = (section) => {
    navigate(section.base);
    setOpenSections((prev) => ({ ...prev, [section.label]: true }));
  };

  const isActive = (path, exact) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile overlay */}
      {!collapsed && (
        <div className="fixed inset-0 bg-black/60 z-30 lg:hidden" onClick={onToggle} />
      )}

      <aside
        className={`fixed top-0 left-0 h-full bg-[#0D1121] border-r border-white/[0.06] z-40 transition-all duration-300 flex flex-col ${
          collapsed ? '-translate-x-full lg:translate-x-0 lg:w-[72px]' : 'w-[260px]'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 h-16 border-b border-white/[0.06] shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          {!collapsed && <span className="text-lg font-bold text-[#F0F4FF] tracking-tight">Finova</span>}
          <button
            onClick={onToggle}
            className="ml-auto p-1.5 rounded-lg hover:bg-white/[0.06] text-[#8892B0] lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {navSections.map((section) => {
            const SectionIcon = section.icon;
            const isOpen = openSections[section.label];
            const sectionActive = isActive(section.base, false);

            return (
              <div key={section.label} className="mb-1">
                <button
                  onClick={() => handleSectionClick(section)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    sectionActive
                      ? 'text-[#6C63FF] bg-indigo-500/10'
                      : 'text-[#8892B0] hover:text-[#F0F4FF] hover:bg-white/[0.04]'
                  } ${collapsed ? 'justify-center' : ''}`}
                >
                  <SectionIcon className="w-5 h-5 shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{section.label}</span>
                      <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </>
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && !collapsed && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="ml-4 mt-1 space-y-0.5">
                        {section.items.map((item) => {
                          const ItemIcon = item.icon;
                          const active = isActive(item.path, item.exact);
                          return (
                            <NavLink
                              key={item.path}
                              to={item.path}
                              end={item.exact}
                              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                                active
                                  ? 'sidebar-active text-[#F0F4FF]'
                                  : 'text-[#8892B0] hover:text-[#F0F4FF] hover:bg-white/[0.04]'
                              }`}
                            >
                              <ItemIcon className="w-4 h-4" />
                              <span>{item.label}</span>
                            </NavLink>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className={`p-4 border-t border-white/[0.06] ${collapsed ? 'hidden' : 'block'}`}>
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[#F0F4FF] truncate">Jane Doe</p>
              <p className="text-xs text-[#8892B0] truncate">Administrator</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
