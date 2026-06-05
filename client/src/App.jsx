import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/ui/DashboardLayout';
import AccountingDashboard from './pages/accounting/AccountingDashboard';
import ChartOfAccounts from './pages/accounting/ChartOfAccounts';
import JournalEntries from './pages/accounting/JournalEntries';
import ProfitLoss from './pages/accounting/ProfitLoss';
import InventoryDashboard from './pages/inventory/InventoryDashboard';
import Products from './pages/inventory/Products';
import StockMovements from './pages/inventory/StockMovements';
import Analytics from './pages/inventory/Analytics';
import ExpenseDashboard from './pages/expenses/ExpenseDashboard';
import Records from './pages/expenses/Records';
import Budgets from './pages/expenses/Budgets';
import Reports from './pages/expenses/Reports';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/accounting" replace />} />

        <Route element={<DashboardLayout />}>
          {/* Accounting */}
          <Route path="/accounting" element={<AccountingDashboard />} />
          <Route path="/accounting/chart-of-accounts" element={<ChartOfAccounts />} />
          <Route path="/accounting/journal-entries" element={<JournalEntries />} />
          <Route path="/accounting/profit-loss" element={<ProfitLoss />} />

          {/* Inventory */}
          <Route path="/inventory" element={<InventoryDashboard />} />
          <Route path="/inventory/products" element={<Products />} />
          <Route path="/inventory/stock-movements" element={<StockMovements />} />
          <Route path="/inventory/analytics" element={<Analytics />} />

          {/* Expenses */}
          <Route path="/expenses" element={<ExpenseDashboard />} />
          <Route path="/expenses/records" element={<Records />} />
          <Route path="/expenses/budgets" element={<Budgets />} />
          <Route path="/expenses/reports" element={<Reports />} />
        </Route>

        <Route path="*" element={<Navigate to="/accounting" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
