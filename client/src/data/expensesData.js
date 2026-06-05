export const expenseKpis = [
  { label: 'Total Expenses (MTD)', value: 284350, change: 8.2, prefix: '$', format: 'currency' },
  { label: 'Approved', value: 231800, change: 5.1, prefix: '$', format: 'currency', isSuccess: true },
  { label: 'Pending Approval', value: 38200, change: -2.3, prefix: '$', format: 'currency', isWarning: true },
  { label: 'Rejected', value: 14350, change: -12.5, prefix: '$', format: 'currency', isDanger: true },
];

export const monthlyExpenseTrend = [
  { month: 'Jan', amount: 198000 },
  { month: 'Feb', amount: 215000 },
  { month: 'Mar', amount: 238000 },
  { month: 'Apr', amount: 251000 },
  { month: 'May', amount: 262000 },
  { month: 'Jun', amount: 284350 },
  { month: 'Jul', amount: 272000 },
  { month: 'Aug', amount: 289000 },
  { month: 'Sep', amount: 265000 },
  { month: 'Oct', amount: 278000 },
  { month: 'Nov', amount: 291000 },
  { month: 'Dec', amount: 305000 },
];

export const expenseByCategory = [
  { name: 'Marketing', value: 25, color: '#FFB347' },
  { name: 'Software', value: 18, color: '#6C63FF' },
  { name: 'Office', value: 15, color: '#00D9C0' },
  { name: 'Travel', value: 22, color: '#FF4D6D' },
  { name: 'Other', value: 20, color: '#8892B0' },
];

export const recentExpenses = [
  { date: '2026-06-04', desc: 'Google Ads — June Campaign', category: 'Marketing', amount: 12500, submittedBy: 'Sarah Chen', status: 'Approved' },
  { date: '2026-06-03', desc: 'AWS Cloud Services — June', category: 'Software', amount: 8740, submittedBy: 'Mike Ross', status: 'Approved' },
  { date: '2026-06-03', desc: 'Client Dinner — The Grill', category: 'Travel', amount: 680, submittedBy: 'David Kim', status: 'Pending' },
  { date: '2026-06-02', desc: 'Office Supplies — Staples', category: 'Office', amount: 1240, submittedBy: 'Lisa Park', status: 'Approved' },
  { date: '2026-06-01', desc: 'LinkedIn Premium — Annual', category: 'Marketing', amount: 479, submittedBy: 'Sarah Chen', status: 'Pending' },
];

export const budgetUtilization = [
  { name: 'Marketing Budget', allocated: 180000, spent: 140400, period: 'Q2 2026' },
  { name: 'IT Budget', allocated: 120000, spent: 54000, period: 'Q2 2026' },
  { name: 'Operations', allocated: 95000, spent: 86450, period: 'Q2 2026' },
];

export const allExpenses = [
  { date: '2026-06-04', id: 'EXP-2451', desc: 'Google Ads — June Campaign', category: 'Marketing', amount: 12500, payment: 'Credit Card', submittedBy: 'Sarah Chen', status: 'Approved' },
  { date: '2026-06-04', id: 'EXP-2450', desc: 'Uber — Client Meeting', category: 'Travel', amount: 45, payment: 'Corporate Card', submittedBy: 'David Kim', status: 'Approved' },
  { date: '2026-06-03', id: 'EXP-2449', desc: 'AWS Cloud Services — June', category: 'Software', amount: 8740, payment: 'Wire Transfer', submittedBy: 'Mike Ross', status: 'Approved' },
  { date: '2026-06-03', id: 'EXP-2448', desc: 'Client Dinner — The Grill', category: 'Travel', amount: 680, payment: 'Credit Card', submittedBy: 'David Kim', status: 'Pending' },
  { date: '2026-06-03', id: 'EXP-2447', desc: 'Notion Enterprise — Annual', category: 'Software', amount: 5400, payment: 'Credit Card', submittedBy: 'Sarah Chen', status: 'Approved' },
  { date: '2026-06-02', id: 'EXP-2446', desc: 'Office Supplies — Staples', category: 'Office', amount: 1240, payment: 'Debit Card', submittedBy: 'Lisa Park', status: 'Approved' },
  { date: '2026-06-02', id: 'EXP-2445', desc: 'HubSpot CRM — Monthly', category: 'Software', amount: 1600, payment: 'Wire Transfer', submittedBy: 'Mike Ross', status: 'Approved' },
  { date: '2026-06-02', id: 'EXP-2444', desc: 'Team Lunch — Friday', category: 'Other', amount: 380, payment: 'Corporate Card', submittedBy: 'Lisa Park', status: 'Pending' },
  { date: '2026-06-01', id: 'EXP-2443', desc: 'LinkedIn Premium — Annual', category: 'Marketing', amount: 479, payment: 'Credit Card', submittedBy: 'Sarah Chen', status: 'Pending' },
  { date: '2026-06-01', id: 'EXP-2442', desc: 'Electricity Bill — Office', category: 'Office', amount: 2850, payment: 'Wire Transfer', submittedBy: 'Lisa Park', status: 'Approved' },
  { date: '2026-06-01', id: 'EXP-2441', desc: 'Zoom One Business — Monthly', category: 'Software', amount: 250, payment: 'Credit Card', submittedBy: 'Mike Ross', status: 'Approved' },
  { date: '2026-05-31', id: 'EXP-2440', desc: 'Facebook Ads — May', category: 'Marketing', amount: 8200, payment: 'Credit Card', submittedBy: 'Sarah Chen', status: 'Approved' },
  { date: '2026-05-30', id: 'EXP-2439', desc: 'Flight — SFO to NYC', category: 'Travel', amount: 450, payment: 'Corporate Card', submittedBy: 'David Kim', status: 'Approved' },
  { date: '2026-05-29', id: 'EXP-2438', desc: 'Slack Enterprise Grid', category: 'Software', amount: 875, payment: 'Wire Transfer', submittedBy: 'Mike Ross', status: 'Approved' },
  { date: '2026-05-28', id: 'EXP-2437', desc: 'Printer Ink & Toner', category: 'Office', amount: 560, payment: 'Debit Card', submittedBy: 'Lisa Park', status: 'Rejected' },
  { date: '2026-05-27', id: 'EXP-2436', desc: 'Billboard Rental — Highway 101', category: 'Marketing', amount: 15000, payment: 'Wire Transfer', submittedBy: 'Sarah Chen', status: 'Approved' },
  { date: '2026-05-26', id: 'EXP-2435', desc: 'Hotel — NYC Trip', category: 'Travel', amount: 980, payment: 'Corporate Card', submittedBy: 'David Kim', status: 'Approved' },
  { date: '2026-05-25', id: 'EXP-2434', desc: 'GitHub Enterprise', category: 'Software', amount: 2100, payment: 'Credit Card', submittedBy: 'Mike Ross', status: 'Pending' },
  { date: '2026-05-24', id: 'EXP-2433', desc: 'Office Furniture — Desk', category: 'Office', amount: 3200, payment: 'Wire Transfer', submittedBy: 'Lisa Park', status: 'Pending' },
  { date: '2026-05-23', id: 'EXP-2432', desc: 'Content Creator Payment', category: 'Marketing', amount: 4500, payment: 'Wire Transfer', submittedBy: 'Sarah Chen', status: 'Approved' },
  { date: '2026-05-22', id: 'EXP-2431', desc: 'Internet Service — Office', category: 'Office', amount: 350, payment: 'Wire Transfer', submittedBy: 'Lisa Park', status: 'Approved' },
  { date: '2026-05-21', id: 'EXP-2430', desc: 'Salesforce License', category: 'Software', amount: 1800, payment: 'Credit Card', submittedBy: 'Mike Ross', status: 'Approved' },
  { date: '2026-05-20', id: 'EXP-2429', desc: 'Tradeshow Booth Fee', category: 'Marketing', amount: 7500, payment: 'Wire Transfer', submittedBy: 'Sarah Chen', status: 'Rejected' },
  { date: '2026-05-19', id: 'EXP-2428', desc: 'Car Rental — Phoenix', category: 'Travel', amount: 320, payment: 'Corporate Card', submittedBy: 'David Kim', status: 'Approved' },
  { date: '2026-05-18', id: 'EXP-2427', desc: 'Coffee & Snacks — Office', category: 'Other', amount: 180, payment: 'Debit Card', submittedBy: 'Lisa Park', status: 'Approved' },
];

export const budgets = [
  { name: 'Marketing', period: 'Q2 2026', allocated: 180000, spent: 140400, status: 'On Track' },
  { name: 'IT & Software', period: 'Q2 2026', allocated: 120000, spent: 54000, status: 'Under Budget' },
  { name: 'Operations', period: 'Q2 2026', allocated: 95000, spent: 86450, status: 'Near Limit' },
  { name: 'Travel', period: 'Q2 2026', allocated: 45000, spent: 21050, status: 'Under Budget' },
  { name: 'Office Supplies', period: 'Q2 2026', allocated: 15000, spent: 8400, status: 'On Track' },
  { name: 'R&D', period: 'Q2 2026', allocated: 200000, spent: 178000, status: 'On Track' },
  { name: 'Legal & Compliance', period: 'Q2 2026', allocated: 35000, spent: 12100, status: 'Under Budget' },
  { name: 'HR & Recruiting', period: 'Q2 2026', allocated: 28000, spent: 26500, status: 'Near Limit' },
  { name: 'Sales Commission', period: 'Q2 2026', allocated: 60000, spent: 42000, status: 'On Track' },
  { name: 'Facilities', period: 'Q2 2026', allocated: 40000, spent: 38500, status: 'Near Limit' },
];

export const totalBudgetSpent = { allocated: 818000, spent: 607400 };
