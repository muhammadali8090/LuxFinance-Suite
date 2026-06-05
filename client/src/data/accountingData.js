// ─── KPI Cards (Dashboard) ───────────────────────────────
export const kpiData = [
  {
    label: 'Total Revenue',
    value: 2847350,
    change: 12.4,
    icon: 'DollarSign',
    accent: '#6C63FF',
    subLabel: 'YTD 2026',
    prefix: '$',
    format: 'currency',
    sparkline: [185000, 192000, 205000, 218000, 225000, 240000, 255000, 268000, 250000, 262000, 248000, 280000, 198000, 215000, 238000, 262000, 251000, 289000, 305000, 320000, 298000, 315000, 302000, 334000],
  },
  {
    label: 'Net Profit',
    value: 634820,
    change: 8.7,
    icon: 'TrendingUp',
    accent: '#00C896',
    subLabel: 'YTD 2026',
    prefix: '$',
    format: 'currency',
    sparkline: [57000, 60000, 65000, 70000, 70000, 75000, 83000, 88000, 75000, 84000, 78000, 90000, 64000, 74000, 83000, 94000, 79000, 104000, 107000, 110000, 95000, 108000, 107000, 116000],
  },
  {
    label: 'Cash Balance',
    value: 1203445,
    change: 3.2,
    icon: 'Wallet',
    accent: '#00D9C0',
    subLabel: 'As of today',
    prefix: '$',
    format: 'currency',
    sparkline: [980000, 995000, 1020000, 1055000, 1080000, 1112000, 1145000, 1168000, 1150000, 1175000, 1189000, 1215000, 1178000, 1182000, 1190000, 1200000, 1192000, 1205000, 1208000, 1212000, 1198000, 1206000, 1209000, 1203445],
  },
  {
    label: 'Outstanding Payments',
    value: 287600,
    change: -5.1,
    icon: 'Clock',
    accent: '#FF4D6D',
    subLabel: '30-day AR',
    prefix: '$',
    format: 'currency',
    sparkline: [320000, 335000, 345000, 358000, 342000, 330000, 325000, 340000, 355000, 348000, 332000, 315000, 328000, 340000, 352000, 338000, 320000, 310000, 305000, 315000, 308000, 295000, 292000, 287600],
  },
];

// ─── Revenue vs Expenses (24 months — 2025 + 2026) ──────
export const revenueExpensesData = [
  { month: 'Jan 25', revenue: 185000, expenses: 128000, netProfit: 57000 },
  { month: 'Feb 25', revenue: 192000, expenses: 132000, netProfit: 60000 },
  { month: 'Mar 25', revenue: 205000, expenses: 140000, netProfit: 65000 },
  { month: 'Apr 25', revenue: 218000, expenses: 148000, netProfit: 70000 },
  { month: 'May 25', revenue: 225000, expenses: 155000, netProfit: 70000 },
  { month: 'Jun 25', revenue: 240000, expenses: 165000, netProfit: 75000 },
  { month: 'Jul 25', revenue: 255000, expenses: 172000, netProfit: 83000 },
  { month: 'Aug 25', revenue: 268000, expenses: 180000, netProfit: 88000 },
  { month: 'Sep 25', revenue: 250000, expenses: 175000, netProfit: 75000 },
  { month: 'Oct 25', revenue: 262000, expenses: 178000, netProfit: 84000 },
  { month: 'Nov 25', revenue: 248000, expenses: 170000, netProfit: 78000 },
  { month: 'Dec 25', revenue: 280000, expenses: 190000, netProfit: 90000 },
  { month: 'Jan 26', revenue: 198000, expenses: 134000, netProfit: 64000 },
  { month: 'Feb 26', revenue: 215000, expenses: 141000, netProfit: 74000 },
  { month: 'Mar 26', revenue: 238000, expenses: 155000, netProfit: 83000 },
  { month: 'Apr 26', revenue: 262000, expenses: 168000, netProfit: 94000 },
  { month: 'May 26', revenue: 251000, expenses: 172000, netProfit: 79000 },
  { month: 'Jun 26', revenue: 289000, expenses: 185000, netProfit: 104000 },
  { month: 'Jul 26', revenue: 305000, expenses: 198000, netProfit: 107000 },
  { month: 'Aug 26', revenue: 320000, expenses: 210000, netProfit: 110000 },
  { month: 'Sep 26', revenue: 298000, expenses: 203000, netProfit: 95000 },
  { month: 'Oct 26', revenue: 315000, expenses: 207000, netProfit: 108000 },
  { month: 'Nov 26', revenue: 302000, expenses: 195000, netProfit: 107000 },
  { month: 'Dec 26', revenue: 334000, expenses: 218000, netProfit: 116000 },
];

// ─── Profit Margin Trends (24 months) ────────────────────
export const profitMarginData = [
  { month: 'Jan 25', grossMargin: 65.2, operatingMargin: 28.4, netMargin: 19.2 },
  { month: 'Feb 25', grossMargin: 66.1, operatingMargin: 29.1, netMargin: 20.8 },
  { month: 'Mar 25', grossMargin: 67.3, operatingMargin: 29.8, netMargin: 21.4 },
  { month: 'Apr 25', grossMargin: 66.8, operatingMargin: 30.2, netMargin: 22.1 },
  { month: 'May 25', grossMargin: 67.5, operatingMargin: 28.9, netMargin: 20.5 },
  { month: 'Jun 25', grossMargin: 68.2, operatingMargin: 30.5, netMargin: 22.8 },
  { month: 'Jul 25', grossMargin: 68.9, operatingMargin: 31.2, netMargin: 24.1 },
  { month: 'Aug 25', grossMargin: 69.5, operatingMargin: 31.8, netMargin: 24.8 },
  { month: 'Sep 25', grossMargin: 68.0, operatingMargin: 30.1, netMargin: 22.5 },
  { month: 'Oct 25', grossMargin: 68.7, operatingMargin: 30.8, netMargin: 23.4 },
  { month: 'Nov 25', grossMargin: 67.9, operatingMargin: 29.5, netMargin: 21.8 },
  { month: 'Dec 25', grossMargin: 69.8, operatingMargin: 32.4, netMargin: 25.1 },
  { month: 'Jan 26', grossMargin: 66.0, operatingMargin: 28.8, netMargin: 19.8 },
  { month: 'Feb 26', grossMargin: 67.2, operatingMargin: 29.5, netMargin: 21.2 },
  { month: 'Mar 26', grossMargin: 68.1, operatingMargin: 30.2, netMargin: 22.8 },
  { month: 'Apr 26', grossMargin: 67.8, operatingMargin: 30.9, netMargin: 23.1 },
  { month: 'May 26', grossMargin: 68.4, operatingMargin: 29.2, netMargin: 20.7 },
  { month: 'Jun 26', grossMargin: 69.1, operatingMargin: 31.5, netMargin: 24.5 },
  { month: 'Jul 26', grossMargin: 69.7, operatingMargin: 32.1, netMargin: 25.1 },
  { month: 'Aug 26', grossMargin: 70.2, operatingMargin: 32.8, netMargin: 26.3 },
  { month: 'Sep 26', grossMargin: 69.0, operatingMargin: 31.2, netMargin: 24.8 },
  { month: 'Oct 26', grossMargin: 69.5, operatingMargin: 31.9, netMargin: 25.6 },
  { month: 'Nov 26', grossMargin: 68.8, operatingMargin: 30.5, netMargin: 24.2 },
  { month: 'Dec 26', grossMargin: 70.5, operatingMargin: 33.2, netMargin: 27.8 },
];

// ─── Cash Flow Data (12 months — 2026) ───────────────────
export const cashFlowData = [
  { month: 'Jan 26', operating: 142000, investing: -45000, financing: -22000 },
  { month: 'Feb 26', operating: 158000, investing: -52000, financing: -18000 },
  { month: 'Mar 26', operating: 175000, investing: -38000, financing: -25000 },
  { month: 'Apr 26', operating: 168000, investing: -62000, financing: -20000 },
  { month: 'May 26', operating: 182000, investing: -48000, financing: -28000 },
  { month: 'Jun 26', operating: 195000, investing: -55000, financing: -22000 },
  { month: 'Jul 26', operating: 210000, investing: -72000, financing: -15000 },
  { month: 'Aug 26', operating: 198000, investing: -58000, financing: -24000 },
  { month: 'Sep 26', operating: 228000, investing: -65000, financing: -30000 },
  { month: 'Oct 26', operating: 205000, investing: -42000, financing: -18000 },
  { month: 'Nov 26', operating: 192000, investing: -51000, financing: -26000 },
  { month: 'Dec 26', operating: 245000, investing: -68000, financing: -32000 },
];

// ─── Recent Journal Entries (dashboard — 8 entries) ──────
export const journalEntries = [
  { date: '2026-06-03', entry: 'JE-2026-0621', description: 'Client payment — Acme Corp', type: 'Credit', account: 'Accounts Receivable', reference: 'INV-2026-0482', debit: 48500, credit: 48500, status: 'Posted' },
  { date: '2026-06-02', entry: 'JE-2026-0618', description: 'Monthly payroll disbursement', type: 'Debit', account: 'Salary Expense', reference: 'PR-2026-06', debit: 128350, credit: 128350, status: 'Posted' },
  { date: '2026-06-01', entry: 'JE-2026-0616', description: 'Service revenue recognition — Q2', type: 'Credit', account: 'Service Revenue', reference: 'REV-2026-Q2', debit: 82000, credit: 82000, status: 'Posted' },
  { date: '2026-06-01', entry: 'JE-2026-0615', description: 'Vendor payment — TechSupply Inc', type: 'Debit', account: 'Accounts Payable', reference: 'PO-2026-0315', debit: 32100, credit: 32100, status: 'Posted' },
  { date: '2026-05-31', entry: 'JE-2026-0613', description: 'Depreciation expense — Q2', type: 'Debit', account: 'Depreciation Expense', reference: 'DEP-2026-Q2', debit: 31000, credit: 31000, status: 'Posted' },
  { date: '2026-05-30', entry: 'JE-2026-0612', description: 'Office lease payment Q2', type: 'Debit', account: 'Rent Expense', reference: 'LS-2026-04', debit: 24000, credit: 24000, status: 'Posted' },
  { date: '2026-05-29', entry: 'JE-2026-0611', description: 'Product revenue — Enterprise deal', type: 'Credit', account: 'Product Revenue', reference: 'INV-2026-0478', debit: 53400, credit: 53400, status: 'Posted' },
  { date: '2026-05-28', entry: 'JE-2026-0609', description: 'Marketing campaign accrual Q2', type: 'Debit', account: 'Marketing Expense', reference: 'MKT-2026-014', debit: 18700, credit: 18700, status: 'Draft' },
];

// ─── P&L Summary with quarterly breakdown ────────────────
export const plSummary = {
  revenue: 2847350,
  cogs: 1315780,
  grossProfit: 1531570,
  operatingExpenses: 764920,
  ebitda: 766650,
  netIncome: 634820,
  deltas: { revenue: 6.2, cogs: 4.8, grossProfit: 7.1, operatingExpenses: 5.3, ebitda: 8.9, netIncome: 8.7 },
  quarterly: {
    Q1: { revenue: 651000, cogs: 304200, grossProfit: 346800, operatingExpenses: 175780, ebitda: 171020, netIncome: 140500 },
    Q2: { revenue: 802000, cogs: 371000, grossProfit: 431000, operatingExpenses: 213450, ebitda: 217550, netIncome: 180800 },
    Q3: { revenue: 923000, cogs: 427300, grossProfit: 495700, operatingExpenses: 249180, ebitda: 246520, netIncome: 203400 },
    Q4: { revenue: 471350, cogs: 213280, grossProfit: 258070, operatingExpenses: 126510, ebitda: 131560, netIncome: 110120 },
  },
};

// ─── Chart of Accounts (24 accounts) ─────────────────────
export const chartOfAccounts = [
  { code: '1000', name: 'Cash & Cash Equivalents', type: 'Asset', subtype: 'Current Asset', balance: 1203445, ytdChange: 3.2, updated: '2026-06-03' },
  { code: '1100', name: 'Accounts Receivable', type: 'Asset', subtype: 'Current Asset', balance: 387600, ytdChange: 5.8, updated: '2026-06-02' },
  { code: '1200', name: 'Inventory', type: 'Asset', subtype: 'Current Asset', balance: 841200, ytdChange: -2.4, updated: '2026-06-01' },
  { code: '1300', name: 'Prepaid Expenses', type: 'Asset', subtype: 'Current Asset', balance: 124500, ytdChange: 1.5, updated: '2026-05-28' },
  { code: '1400', name: 'Property & Equipment', type: 'Asset', subtype: 'Fixed Asset', balance: 2450000, ytdChange: 0, updated: '2026-05-15' },
  { code: '1500', name: 'Accumulated Depreciation', type: 'Asset', subtype: 'Contra Asset', balance: -620000, ytdChange: -5.2, updated: '2026-05-31' },
  { code: '2000', name: 'Accounts Payable', type: 'Liability', subtype: 'Current Liability', balance: 312400, ytdChange: 8.1, updated: '2026-06-03' },
  { code: '2100', name: 'Accrued Expenses', type: 'Liability', subtype: 'Current Liability', balance: 89700, ytdChange: 2.3, updated: '2026-05-30' },
  { code: '2200', name: 'Tax Payable', type: 'Liability', subtype: 'Current Liability', balance: 156300, ytdChange: 14.2, updated: '2026-05-31' },
  { code: '2300', name: 'Long-term Debt', type: 'Liability', subtype: 'Non-Current Liability', balance: 1800000, ytdChange: 0, updated: '2026-04-15' },
  { code: '2400', name: 'Deferred Revenue', type: 'Liability', subtype: 'Current Liability', balance: 245000, ytdChange: 18.5, updated: '2026-05-20' },
  { code: '3000', name: 'Common Stock', type: 'Equity', subtype: 'Capital Stock', balance: 1000000, ytdChange: 0, updated: '2026-01-01' },
  { code: '3100', name: 'Retained Earnings', type: 'Equity', subtype: 'Retained Earnings', balance: 1873400, ytdChange: 6.8, updated: '2026-05-31' },
  { code: '3200', name: 'Dividends', type: 'Equity', subtype: 'Distribution', balance: -150000, ytdChange: 0, updated: '2026-03-15' },
  { code: '4000', name: 'Service Revenue', type: 'Revenue', subtype: 'Operating Revenue', balance: 2140000, ytdChange: 6.9, updated: '2026-06-03' },
  { code: '4100', name: 'Product Revenue', type: 'Revenue', subtype: 'Operating Revenue', balance: 666150, ytdChange: 4.2, updated: '2026-06-02' },
  { code: '4200', name: 'Other Income', type: 'Revenue', subtype: 'Non-Operating Revenue', balance: 41200, ytdChange: 12.5, updated: '2026-05-28' },
  { code: '5000', name: 'Cost of Goods Sold', type: 'Expense', subtype: 'Direct Cost', balance: 1315780, ytdChange: 4.8, updated: '2026-06-03' },
  { code: '5100', name: 'Salaries & Wages', type: 'Expense', subtype: 'Payroll', balance: 482000, ytdChange: 4.8, updated: '2026-05-31' },
  { code: '5200', name: 'Rent & Utilities', type: 'Expense', subtype: 'Facility', balance: 144000, ytdChange: 4.3, updated: '2026-05-30' },
  { code: '5300', name: 'Marketing & Advertising', type: 'Expense', subtype: 'Sales & Marketing', balance: 138920, ytdChange: 8.5, updated: '2026-05-29' },
  { code: '5400', name: 'Professional Services', type: 'Expense', subtype: 'Admin', balance: 87300, ytdChange: 6.5, updated: '2026-05-25' },
  { code: '5500', name: 'Software & Subscriptions', type: 'Expense', subtype: 'Technology', balance: 76700, ytdChange: 6.5, updated: '2026-05-22' },
  { code: '5600', name: 'Depreciation Expense', type: 'Expense', subtype: 'Non-Cash', balance: 62000, ytdChange: 0, updated: '2026-05-31' },
];

// ─── All Journal Entries (15 entries with rich detail) ───
export const allJournalEntries = [
  { entry: 'JE-2026-0621', date: '2026-06-03', description: 'Client payment — Acme Corp', accounts: 'Cash, Accounts Receivable', totalDebit: 48500, totalCredit: 48500, status: 'Posted', type: 'Payment', reference: 'INV-2026-0482', lines: [{ account: 'Cash', debit: 48500, credit: 0, notes: 'Wire transfer received' }, { account: 'Accounts Receivable', debit: 0, credit: 48500, notes: 'Cleared invoice INV-2026-0482' }] },
  { entry: 'JE-2026-0620', date: '2026-06-03', description: 'Software license renewal', accounts: 'Prepaid Expenses, Cash', totalDebit: 18900, totalCredit: 18900, status: 'Pending Review', type: 'Expense', reference: 'SW-2026-019', lines: [{ account: 'Prepaid Expenses', debit: 18900, credit: 0, notes: 'Annual Slack Enterprise license' }, { account: 'Cash', debit: 0, credit: 18900, notes: 'ACH payment' }] },
  { entry: 'JE-2026-0619', date: '2026-06-02', description: 'Inventory purchase — bulk order', accounts: 'Inventory, Accounts Payable', totalDebit: 42300, totalCredit: 42300, status: 'Posted', type: 'Purchase', reference: 'PO-2026-0418', lines: [{ account: 'Inventory', debit: 42300, credit: 0, notes: 'Component batch B-2026-06' }, { account: 'Accounts Payable', debit: 0, credit: 42300, notes: 'Net-30 terms' }] },
  { entry: 'JE-2026-0618', date: '2026-06-02', description: 'Monthly payroll disbursement', accounts: 'Salary Expense, Cash', totalDebit: 128350, totalCredit: 128350, status: 'Posted', type: 'Payroll', reference: 'PR-2026-06', lines: [{ account: 'Salary Expense', debit: 128350, credit: 0, notes: 'June payroll — 42 employees' }, { account: 'Cash', debit: 0, credit: 128350, notes: 'Direct deposits via Gusto' }] },
  { entry: 'JE-2026-0617', date: '2026-06-02', description: 'Marketing ad spend — Q2', accounts: 'Marketing Expense, Cash', totalDebit: 24500, totalCredit: 24500, status: 'Posted', type: 'Expense', reference: 'MKT-2026-015', lines: [{ account: 'Marketing Expense', debit: 24500, credit: 0, notes: 'Google Ads Q2 campaign' }, { account: 'Cash', debit: 0, credit: 24500, notes: 'Credit card batch' }] },
  { entry: 'JE-2026-0616', date: '2026-06-01', description: 'Service revenue recognition — Q2', accounts: 'Accounts Receivable, Service Revenue', totalDebit: 82000, totalCredit: 82000, status: 'Posted', type: 'Revenue', reference: 'REV-2026-Q2', lines: [{ account: 'Accounts Receivable', debit: 82000, credit: 0, notes: '3 enterprise SaaS contracts' }, { account: 'Service Revenue', debit: 0, credit: 82000, notes: 'Recognized per ASC 606' }] },
  { entry: 'JE-2026-0615', date: '2026-06-01', description: 'Vendor payment — TechSupply Inc', accounts: 'Accounts Payable, Cash', totalDebit: 32100, totalCredit: 32100, status: 'Posted', type: 'Payment', reference: 'PO-2026-0315', lines: [{ account: 'Accounts Payable', debit: 32100, credit: 0, notes: 'Cleared PO-2026-0315' }, { account: 'Cash', debit: 0, credit: 32100, notes: 'Wire transfer' }] },
  { entry: 'JE-2026-0614', date: '2026-06-01', description: 'Office supplies expense', accounts: 'Office Expense, Cash', totalDebit: 3240, totalCredit: 3240, status: 'Draft', type: 'Expense', reference: 'EXP-2026-0051', lines: [{ account: 'Office Expense', debit: 3240, credit: 0, notes: 'Staples order #88214' }, { account: 'Cash', debit: 0, credit: 3240, notes: 'Corporate card' }] },
  { entry: 'JE-2026-0613', date: '2026-05-31', description: 'Depreciation — Q2', accounts: 'Depreciation Expense, Accum. Depreciation', totalDebit: 31000, totalCredit: 31000, status: 'Posted', type: 'Adjustment', reference: 'DEP-2026-Q2', lines: [{ account: 'Depreciation Expense', debit: 31000, credit: 0, notes: 'Straight-line — 5-year schedule' }, { account: 'Accum. Depreciation', debit: 0, credit: 31000, notes: 'Q2 2026' }] },
  { entry: 'JE-2026-0612', date: '2026-05-30', description: 'Office lease payment Q2', accounts: 'Rent Expense, Cash', totalDebit: 24000, totalCredit: 24000, status: 'Posted', type: 'Expense', reference: 'LS-2026-04', lines: [{ account: 'Rent Expense', debit: 24000, credit: 0, notes: 'Suite 400, 12-month lease' }, { account: 'Cash', debit: 0, credit: 24000, notes: 'ACH rent payment' }] },
  { entry: 'JE-2026-0611', date: '2026-05-29', description: 'Product revenue — Enterprise', accounts: 'Cash, Product Revenue', totalDebit: 53400, totalCredit: 53400, status: 'Posted', type: 'Revenue', reference: 'INV-2026-0478', lines: [{ account: 'Cash', debit: 53400, credit: 0, notes: 'Enterprise license deal' }, { account: 'Product Revenue', debit: 0, credit: 53400, notes: '3-year term, up-front' }] },
  { entry: 'JE-2026-0610', date: '2026-05-29', description: 'Consulting fees — KPMG audit', accounts: 'Professional Fees, Cash', totalDebit: 15200, totalCredit: 15200, status: 'Draft', type: 'Expense', reference: 'KPMG-2026-03', lines: [{ account: 'Professional Fees', debit: 15200, credit: 0, notes: 'Q1 audit review engagement' }, { account: 'Cash', debit: 0, credit: 15200, notes: 'Pending approval' }] },
  { entry: 'JE-2026-0609', date: '2026-05-28', description: 'Marketing campaign accrual', accounts: 'Marketing Expense, Accrued Expenses', totalDebit: 18700, totalCredit: 18700, status: 'Pending Review', type: 'Accrual', reference: 'MKT-2026-014', lines: [{ account: 'Marketing Expense', debit: 18700, credit: 0, notes: 'LinkedIn Ads Q2 accrual' }, { account: 'Accrued Expenses', debit: 0, credit: 18700, notes: 'Invoice not yet received' }] },
  { entry: 'JE-2026-0608', date: '2026-05-27', description: 'Tax provision — May', accounts: 'Tax Expense, Tax Payable', totalDebit: 42100, totalCredit: 42100, status: 'Posted', type: 'Tax', reference: 'TAX-2026-05', lines: [{ account: 'Tax Expense', debit: 42100, credit: 0, notes: 'Estimated quarterly income tax' }, { account: 'Tax Payable', debit: 0, credit: 42100, notes: 'Due 06/15' }] },
  { entry: 'JE-2026-0607', date: '2026-05-26', description: 'Insurance premium — annual', accounts: 'Prepaid Insurance, Cash', totalDebit: 18600, totalCredit: 18600, status: 'Posted', type: 'Expense', reference: 'INS-2026-01', lines: [{ account: 'Prepaid Insurance', debit: 18600, credit: 0, notes: 'General liability — annual' }, { account: 'Cash', debit: 0, credit: 18600, notes: 'Auto-pay' }] },
];

// ─── Profit & Loss Statement Data ────────────────────────
export const profitLossData = [
  { line: 'Revenue', current: 2847350, prior: 2680000, isSection: true },
  { line: '  Service Revenue', current: 2140000, prior: 2020000 },
  { line: '  Product Revenue', current: 666150, prior: 630000 },
  { line: '  Other Income', current: 41200, prior: 30000 },
  { line: 'Cost of Goods Sold', current: 1315780, prior: 1255000, isSection: true },
  { line: 'Gross Profit', current: 1531570, prior: 1425000, isBold: true },
  { line: 'Operating Expenses', current: 764920, prior: 726000, isSection: true },
  { line: '  Salaries & Wages', current: 482000, prior: 460000 },
  { line: '  Rent & Utilities', current: 144000, prior: 138000 },
  { line: '  Marketing & Advertising', current: 138920, prior: 128000 },
  { line: '  Software & Subscriptions', current: 76700, prior: 72000 },
  { line: '  Professional Services', current: 87300, prior: 82000 },
  { line: '  Depreciation', current: 62000, prior: 62000 },
  { line: 'EBITDA', current: 766650, prior: 699000, isBold: true },
  { line: 'Taxes', current: 131830, prior: 115000 },
  { line: 'Net Income', current: 634820, prior: 584000, isBold: true, isProfit: true },
];

// ─── Top Vendors ─────────────────────────────────────────
export const topVendors = [
  { name: 'TechSupply Inc', amount: 32100, invoices: 14, status: 'Paid' },
  { name: 'CloudBase Hosting', amount: 28400, invoices: 6, status: 'Paid' },
  { name: 'KPMG Consulting', amount: 15200, invoices: 3, status: 'Pending Review' },
  { name: 'OfficeLease Corp', amount: 24000, invoices: 4, status: 'Paid' },
  { name: 'MarketPro Agency', amount: 24500, invoices: 8, status: 'Paid' },
  { name: 'DevTools Inc', amount: 18900, invoices: 5, status: 'Pending Review' },
  { name: 'SecureShield Insurance', amount: 18600, invoices: 2, status: 'Paid' },
  { name: 'DataStream Analytics', amount: 12300, invoices: 3, status: 'Overdue' },
];

// ─── Cash Flow Statement (2026 YTD summary) ──────────────
export const cashFlowStatement = {
  operatingCashFlow: 2298000,
  investingCashFlow: -646000,
  financingCashFlow: -280000,
  netCashFlow: 1372000,
  priorYearNetCashFlow: 1195000,
  operatingActivities: [
    { label: 'Net Income', amount: 634820 },
    { label: 'Depreciation & Amortization', amount: 62000 },
    { label: 'Change in AR', amount: -45200 },
    { label: 'Change in Inventory', amount: 20800 },
    { label: 'Change in AP', amount: 23400 },
    { label: 'Deferred Revenue', amount: 38200 },
    { label: 'Other Operating', amount: 1543980 },
  ],
};

// ─── Outstanding Payments Aging ──────────────────────────
export const outstandingAging = [
  { bucket: 'Current', value: 184200, color: '#3B82F6' },
  { bucket: '30-60 Days', value: 68500, color: '#F59E0B' },
  { bucket: '60+ Days', value: 34900, color: '#FF4D6D' },
];
