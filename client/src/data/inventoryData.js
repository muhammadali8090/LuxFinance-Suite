// ─── Inventory KPIs ─────────────────────────────────────
export const inventoryKpis = [
  {
    label: 'Total SKUs',
    value: 1284,
    change: 23,
    format: 'number',
    icon: 'Package',
    color: '#6C63FF',
    description: 'Across all warehouses',
    changeLabel: 'this month',
  },
  {
    label: 'Inventory Value',
    value: 4127800,
    change: 5.8,
    prefix: '$',
    format: 'currency',
    icon: 'DollarSign',
    color: '#00D9C0',
    description: 'Total stock-on-hand value',
    changeLabel: 'vs last month',
  },
  {
    label: 'Low Stock Items',
    value: 47,
    change: -12,
    format: 'number',
    isWarning: true,
    icon: 'AlertTriangle',
    color: '#FFB347',
    description: 'Below reorder threshold',
    changeLabel: 'this month',
  },
  {
    label: 'Out of Stock',
    value: 12,
    change: -3,
    format: 'number',
    isDanger: true,
    icon: 'AlertCircle',
    color: '#FF4D6D',
    description: 'Immediate action needed',
    changeLabel: 'this month',
  },
];

// ─── Category Distribution ──────────────────────────────
// Total value = $4,127,800
export const categoryDistribution = [
  { name: 'Electronics', value: 1444730, count: 449, percentage: 35, color: '#6C63FF' },
  { name: 'Apparel', value: 825560, count: 257, percentage: 20, color: '#00D9C0' },
  { name: 'Furniture', value: 619170, count: 193, percentage: 15, color: '#FF4D6D' },
  { name: 'Food & Bev', value: 743004, count: 231, percentage: 18, color: '#FFB347' },
  { name: 'Other', value: 495336, count: 154, percentage: 12, color: '#8892B0' },
];

// ─── Monthly Stock Movement (full 12 months) ────────────
export const stockMovementMonthly = [
  { month: 'Jan', inbound: 145000, outbound: 132000 },
  { month: 'Feb', inbound: 158000, outbound: 141000 },
  { month: 'Mar', inbound: 172000, outbound: 165000 },
  { month: 'Apr', inbound: 163000, outbound: 158000 },
  { month: 'May', inbound: 188000, outbound: 172000 },
  { month: 'Jun', inbound: 195000, outbound: 183000 },
  { month: 'Jul', inbound: 210000, outbound: 198000 },
  { month: 'Aug', inbound: 228000, outbound: 215000 },
  { month: 'Sep', inbound: 205000, outbound: 192000 },
  { month: 'Oct', inbound: 240000, outbound: 228000 },
  { month: 'Nov', inbound: 255000, outbound: 242000 },
  { month: 'Dec', inbound: 280000, outbound: 265000 },
];

// ─── Low Stock Alerts ──────────────────────────────────
export const lowStockAlerts = [
  { sku: 'SKU-4821', name: 'Wireless Earbuds Pro', category: 'Electronics', stock: 3, reorder: 15, status: 'Low Stock', daysUntilStockout: 5 },
  { sku: 'SKU-3158', name: 'Ergonomic Office Chair', category: 'Furniture', stock: 2, reorder: 5, status: 'Low Stock', daysUntilStockout: 4 },
  { sku: 'SKU-2204', name: 'Organic Green Tea 100pk', category: 'Food & Bev', stock: 0, reorder: 25, status: 'Out of Stock', daysUntilStockout: 0 },
  { sku: 'SKU-5943', name: 'USB-C Hub 7-in-1', category: 'Electronics', stock: 5, reorder: 20, status: 'Low Stock', daysUntilStockout: 8 },
  { sku: 'SKU-1287', name: 'Premium Hoodie — Navy', category: 'Apparel', stock: 1, reorder: 30, status: 'Out of Stock', daysUntilStockout: 1 },
  { sku: 'SKU-7701', name: '4K Webcam Pro', category: 'Electronics', stock: 0, reorder: 10, status: 'Out of Stock', daysUntilStockout: 0 },
  { sku: 'SKU-8823', name: 'Stainless Steel Water Bottle', category: 'Other', stock: 4, reorder: 18, status: 'Low Stock', daysUntilStockout: 6 },
  { sku: 'SKU-4456', name: 'Protein Bars Variety Pack', category: 'Food & Bev', stock: 8, reorder: 40, status: 'Low Stock', daysUntilStockout: 3 },
  { sku: 'SKU-3341', name: 'Merino Wool Sweater', category: 'Apparel', stock: 5, reorder: 20, status: 'Low Stock', daysUntilStockout: 7 },
  { sku: 'SKU-9908', name: 'Standing Desk — Bamboo', category: 'Furniture', stock: 2, reorder: 5, status: 'Low Stock', daysUntilStockout: 2 },
];

// ─── Products (25+ across all 5 categories) ─────────────
export const products = [
  // Electronics (7)
  { sku: 'SKU-1001', name: 'MacBook Pro 16"', category: 'Electronics', price: 2499, cost: 1999, stock: 48, reorder: 10, status: 'In Stock', supplier: 'Apple Inc.', lastRestocked: '2026-05-20', inventoryValue: 2499 * 48 },
  { sku: 'SKU-1002', name: 'Dell UltraSharp Monitor', category: 'Electronics', price: 849, cost: 620, stock: 72, reorder: 15, status: 'In Stock', supplier: 'Dell Technologies', lastRestocked: '2026-05-28', inventoryValue: 849 * 72 },
  { sku: 'SKU-1003', name: 'Wireless Keyboard MX', category: 'Electronics', price: 99, cost: 55, stock: 120, reorder: 30, status: 'In Stock', supplier: 'Logitech', lastRestocked: '2026-05-15', inventoryValue: 99 * 120 },
  { sku: 'SKU-1004', name: 'USB-C Hub 7-in-1', category: 'Electronics', price: 49, cost: 22, stock: 5, reorder: 20, status: 'Low Stock', supplier: 'Anker', lastRestocked: '2026-04-10', inventoryValue: 49 * 5 },
  { sku: 'SKU-1005', name: 'Wireless Earbuds Pro', category: 'Electronics', price: 179, cost: 98, stock: 3, reorder: 15, status: 'Low Stock', supplier: 'Sony', lastRestocked: '2026-04-22', inventoryValue: 179 * 3 },
  { sku: 'SKU-1006', name: '4K Webcam Pro', category: 'Electronics', price: 129, cost: 72, stock: 0, reorder: 10, status: 'Out of Stock', supplier: 'Logitech', lastRestocked: '2026-03-05', inventoryValue: 129 * 0 },
  { sku: 'SKU-1007', name: '27" 5K Retina Display', category: 'Electronics', price: 1599, cost: 1200, stock: 22, reorder: 8, status: 'In Stock', supplier: 'Apple Inc.', lastRestocked: '2026-05-18', inventoryValue: 1599 * 22 },

  // Apparel (6)
  { sku: 'SKU-2001', name: 'Premium Hoodie — Navy', category: 'Apparel', price: 89, cost: 42, stock: 1, reorder: 30, status: 'Out of Stock', supplier: 'Nordic Threads', lastRestocked: '2026-03-28', inventoryValue: 89 * 1 },
  { sku: 'SKU-2002', name: 'Classic Fit Chinos', category: 'Apparel', price: 69, cost: 31, stock: 64, reorder: 25, status: 'In Stock', supplier: 'Nordic Threads', lastRestocked: '2026-05-22', inventoryValue: 69 * 64 },
  { sku: 'SKU-2003', name: 'Merino Wool Sweater', category: 'Apparel', price: 119, cost: 58, stock: 38, reorder: 20, status: 'In Stock', supplier: 'Boreal Knitwear', lastRestocked: '2026-05-10', inventoryValue: 119 * 38 },
  { sku: 'SKU-2004', name: 'Performance Running Shoes', category: 'Apparel', price: 149, cost: 78, stock: 52, reorder: 15, status: 'In Stock', supplier: 'Stride Athletic', lastRestocked: '2026-05-25', inventoryValue: 149 * 52 },
  { sku: 'SKU-2005', name: 'Denim Jacket — Indigo', category: 'Apparel', price: 199, cost: 95, stock: 28, reorder: 10, status: 'In Stock', supplier: 'Nordic Threads', lastRestocked: '2026-05-12', inventoryValue: 199 * 28 },
  { sku: 'SKU-2006', name: 'Cotton V-Neck T-Shirt 3pk', category: 'Apparel', price: 54, cost: 22, stock: 180, reorder: 50, status: 'In Stock', supplier: 'Boreal Knitwear', lastRestocked: '2026-06-01', inventoryValue: 54 * 180 },

  // Furniture (5)
  { sku: 'SKU-3001', name: 'Ergonomic Office Chair', category: 'Furniture', price: 599, cost: 320, stock: 2, reorder: 5, status: 'Low Stock', supplier: 'ErgoWorks', lastRestocked: '2026-04-18', inventoryValue: 599 * 2 },
  { sku: 'SKU-3002', name: 'Standing Desk — Bamboo', category: 'Furniture', price: 799, cost: 450, stock: 14, reorder: 5, status: 'In Stock', supplier: 'ErgoWorks', lastRestocked: '2026-05-08', inventoryValue: 799 * 14 },
  { sku: 'SKU-3003', name: 'Bookshelf — Walnut', category: 'Furniture', price: 349, cost: 185, stock: 18, reorder: 8, status: 'In Stock', supplier: 'TimberCraft', lastRestocked: '2026-05-16', inventoryValue: 349 * 18 },
  { sku: 'SKU-3004', name: 'LED Floor Lamp', category: 'Furniture', price: 159, cost: 78, stock: 42, reorder: 12, status: 'In Stock', supplier: 'LumiHome', lastRestocked: '2026-05-30', inventoryValue: 159 * 42 },
  { sku: 'SKU-3005', name: 'Modular Sectional Sofa', category: 'Furniture', price: 1899, cost: 1100, stock: 8, reorder: 3, status: 'In Stock', supplier: 'TimberCraft', lastRestocked: '2026-04-25', inventoryValue: 1899 * 8 },

  // Food & Bev (5)
  { sku: 'SKU-4001', name: 'Organic Green Tea 100pk', category: 'Food & Bev', price: 24, cost: 11, stock: 0, reorder: 25, status: 'Out of Stock', supplier: 'PureLeaf', lastRestocked: '2026-04-30', inventoryValue: 24 * 0 },
  { sku: 'SKU-4002', name: 'Cold Brew Coffee Concentrate', category: 'Food & Bev', price: 32, cost: 15, stock: 88, reorder: 20, status: 'In Stock', supplier: 'RoastCraft', lastRestocked: '2026-06-02', inventoryValue: 32 * 88 },
  { sku: 'SKU-4003', name: 'Protein Bars Variety Pack', category: 'Food & Bev', price: 45, cost: 24, stock: 156, reorder: 40, status: 'In Stock', supplier: 'NutriFuel', lastRestocked: '2026-05-28', inventoryValue: 45 * 156 },
  { sku: 'SKU-4004', name: 'Alkaline Water 24pk', category: 'Food & Bev', price: 28, cost: 12, stock: 210, reorder: 50, status: 'In Stock', supplier: 'AquaPure', lastRestocked: '2026-05-22', inventoryValue: 28 * 210 },
  { sku: 'SKU-4005', name: 'Trail Mix — Himalayan Salt', category: 'Food & Bev', price: 18, cost: 8, stock: 94, reorder: 35, status: 'In Stock', supplier: 'NutriFuel', lastRestocked: '2026-05-19', inventoryValue: 18 * 94 },

  // Other (5)
  { sku: 'SKU-5001', name: 'Desk Pad — Felt Gray', category: 'Other', price: 35, cost: 14, stock: 94, reorder: 20, status: 'In Stock', supplier: 'Workspace Co.', lastRestocked: '2026-06-01', inventoryValue: 35 * 94 },
  { sku: 'SKU-5002', name: 'Cable Management Kit', category: 'Other', price: 22, cost: 8, stock: 78, reorder: 30, status: 'In Stock', supplier: 'Workspace Co.', lastRestocked: '2026-05-24', inventoryValue: 22 * 78 },
  { sku: 'SKU-5003', name: 'Monitor Stand — Aluminum', category: 'Other', price: 65, cost: 30, stock: 33, reorder: 10, status: 'In Stock', supplier: 'Workspace Co.', lastRestocked: '2026-05-18', inventoryValue: 65 * 33 },
  { sku: 'SKU-5004', name: 'Stainless Steel Water Bottle', category: 'Other', price: 28, cost: 11, stock: 4, reorder: 18, status: 'Low Stock', supplier: 'HydroFlask', lastRestocked: '2026-04-15', inventoryValue: 28 * 4 },
  { sku: 'SKU-5005', name: 'Noise-Cancelling Headphones Stand', category: 'Other', price: 42, cost: 18, stock: 55, reorder: 15, status: 'In Stock', supplier: 'Workspace Co.', lastRestocked: '2026-05-26', inventoryValue: 42 * 55 },
];

// ─── Stock Movements (30+ entries) ─────────────────────
export const stockMovements = [
  // June 2026
  { date: '2026-06-04', sku: 'SKU-1001', name: 'MacBook Pro 16"', type: 'Inbound', qty: 20, ref: 'PO-4521', warehouse: 'Main Warehouse', notes: 'Supplier delivery — batch A' },
  { date: '2026-06-04', sku: 'SKU-2001', name: 'Premium Hoodie — Navy', type: 'Outbound', qty: 5, ref: 'SO-8823', warehouse: 'East Coast Hub', notes: 'Customer order #CA-221' },
  { date: '2026-06-03', sku: 'SKU-4001', name: 'Organic Green Tea 100pk', type: 'Inbound', qty: 50, ref: 'PO-4518', warehouse: 'Main Warehouse', notes: 'Restock from supplier' },
  { date: '2026-06-03', sku: 'SKU-3002', name: 'Standing Desk — Bamboo', type: 'Outbound', qty: 3, ref: 'SO-8819', warehouse: 'West Coast DC', notes: 'Bulk order — Client X' },
  { date: '2026-06-02', sku: 'SKU-1006', name: '4K Webcam Pro', type: 'Adjustment', qty: -2, ref: 'ADJ-312', warehouse: 'Main Warehouse', notes: 'Damaged stock write-off' },
  { date: '2026-06-02', sku: 'SKU-4002', name: 'Cold Brew Coffee Concentrate', type: 'Inbound', qty: 40, ref: 'PO-4515', warehouse: 'East Coast Hub', notes: 'Monthly restock' },
  { date: '2026-06-01', sku: 'SKU-2004', name: 'Performance Running Shoes', type: 'Outbound', qty: 12, ref: 'SO-8812', warehouse: 'Main Warehouse', notes: 'Retail partner shipment' },
  { date: '2026-06-01', sku: 'SKU-5001', name: 'Desk Pad — Felt Gray', type: 'Inbound', qty: 30, ref: 'PO-4511', warehouse: 'Main Warehouse', notes: 'New supplier batch' },
  { date: '2026-06-01', sku: 'SKU-1007', name: '27" 5K Retina Display', type: 'Inbound', qty: 8, ref: 'PO-4510', warehouse: 'West Coast DC', notes: 'Premium stock intake' },

  // Late May 2026
  { date: '2026-05-31', sku: 'SKU-1002', name: 'Dell UltraSharp Monitor', type: 'Outbound', qty: 15, ref: 'SO-8805', warehouse: 'East Coast Hub', notes: 'Corporate order — 15 units' },
  { date: '2026-05-30', sku: 'SKU-3001', name: 'Ergonomic Office Chair', type: 'Inbound', qty: 8, ref: 'PO-4508', warehouse: 'Main Warehouse', notes: 'Partial fulfillment' },
  { date: '2026-05-30', sku: 'SKU-2006', name: 'Cotton V-Neck T-Shirt 3pk', type: 'Return', qty: 4, ref: 'RET-115', warehouse: 'East Coast Hub', notes: 'Customer return — wrong size' },
  { date: '2026-05-29', sku: 'SKU-2003', name: 'Merino Wool Sweater', type: 'Outbound', qty: 22, ref: 'SO-8798', warehouse: 'Main Warehouse', notes: 'Seasonal clearance' },
  { date: '2026-05-28', sku: 'SKU-4003', name: 'Protein Bars Variety Pack', type: 'Adjustment', qty: 5, ref: 'ADJ-308', warehouse: 'West Coast DC', notes: 'Inventory recount adjustment' },
  { date: '2026-05-27', sku: 'SKU-1004', name: 'USB-C Hub 7-in-1', type: 'Inbound', qty: 25, ref: 'PO-4502', warehouse: 'Main Warehouse', notes: 'Backorder fulfillment' },
  { date: '2026-05-26', sku: 'SKU-2005', name: 'Denim Jacket — Indigo', type: 'Outbound', qty: 8, ref: 'SO-8790', warehouse: 'East Coast Hub', notes: 'Online store order' },
  { date: '2026-05-26', sku: 'SKU-4005', name: 'Trail Mix — Himalayan Salt', type: 'Return', qty: 2, ref: 'RET-113', warehouse: 'West Coast DC', notes: 'Damaged packaging return' },
  { date: '2026-05-25', sku: 'SKU-3003', name: 'Bookshelf — Walnut', type: 'Outbound', qty: 4, ref: 'SO-8785', warehouse: 'Main Warehouse', notes: 'Furniture gallery order' },
  { date: '2026-05-24', sku: 'SKU-5002', name: 'Cable Management Kit', type: 'Inbound', qty: 60, ref: 'PO-4498', warehouse: 'East Coast Hub', notes: 'Quarterly bulk restock' },
  { date: '2026-05-23', sku: 'SKU-1005', name: 'Wireless Earbuds Pro', type: 'Outbound', qty: 18, ref: 'SO-8780', warehouse: 'Main Warehouse', notes: 'Promotional event stock' },
  { date: '2026-05-22', sku: 'SKU-4004', name: 'Alkaline Water 24pk', type: 'Inbound', qty: 100, ref: 'PO-4492', warehouse: 'West Coast DC', notes: 'Monthly beverage restock' },
  { date: '2026-05-21', sku: 'SKU-3004', name: 'LED Floor Lamp', type: 'Outbound', qty: 7, ref: 'SO-8775', warehouse: 'Main Warehouse', notes: 'Home decor shipment' },
  { date: '2026-05-20', sku: 'SKU-1003', name: 'Wireless Keyboard MX', type: 'Adjustment', qty: -3, ref: 'ADJ-301', warehouse: 'Main Warehouse', notes: 'Quality control removal' },
  { date: '2026-05-19', sku: 'SKU-2002', name: 'Classic Fit Chinos', type: 'Outbound', qty: 28, ref: 'SO-8770', warehouse: 'East Coast Hub', notes: 'Department store order' },
  { date: '2026-05-18', sku: 'SKU-5003', name: 'Monitor Stand — Aluminum', type: 'Inbound', qty: 15, ref: 'PO-4488', warehouse: 'West Coast DC', notes: 'Supplier shipment' },
  { date: '2026-05-17', sku: 'SKU-1001', name: 'MacBook Pro 16"', type: 'Outbound', qty: 10, ref: 'SO-8765', warehouse: 'Main Warehouse', notes: 'Corporate bulk order' },
  { date: '2026-05-16', sku: 'SKU-3001', name: 'Ergonomic Office Chair', type: 'Outbound', qty: 5, ref: 'SO-8760', warehouse: 'East Coast Hub', notes: 'Online order fulfillment' },
  { date: '2026-05-15', sku: 'SKU-4001', name: 'Organic Green Tea 100pk', type: 'Outbound', qty: 30, ref: 'SO-8755', warehouse: 'Main Warehouse', notes: 'Cafe supply order' },
  { date: '2026-05-14', sku: 'SKU-3005', name: 'Modular Sectional Sofa', type: 'Inbound', qty: 3, ref: 'PO-4480', warehouse: 'West Coast DC', notes: 'Custom order intake' },
  { date: '2026-05-12', sku: 'SKU-5004', name: 'Stainless Steel Water Bottle', type: 'Outbound', qty: 12, ref: 'SO-8748', warehouse: 'East Coast Hub', notes: 'Corporate gifting order' },
  { date: '2026-05-10', sku: 'SKU-1007', name: '27" 5K Retina Display', type: 'Return', qty: 1, ref: 'RET-109', warehouse: 'Main Warehouse', notes: 'Dead pixel return — RMA #445' },
];

// ─── Turnover Rate (12 months) ─────────────────────────
export const turnoverRate = [
  { month: 'Jan', rate: 4.2 },
  { month: 'Feb', rate: 4.5 },
  { month: 'Mar', rate: 4.8 },
  { month: 'Apr', rate: 4.6 },
  { month: 'May', rate: 5.1 },
  { month: 'Jun', rate: 5.3 },
  { month: 'Jul', rate: 5.0 },
  { month: 'Aug', rate: 5.4 },
  { month: 'Sep', rate: 4.9 },
  { month: 'Oct', rate: 5.2 },
  { month: 'Nov', rate: 4.7 },
  { month: 'Dec', rate: 5.5 },
];

// ─── Top 10 Products by Inventory Value (derived from products) ──
export const topProductsByValue = [...products]
  .sort((a, b) => b.inventoryValue - a.inventoryValue)
  .slice(0, 10)
  .map((p) => ({
    name: p.name,
    sku: p.sku,
    value: p.inventoryValue,
    stock: p.stock,
    price: p.price,
    category: p.category,
  }));

// ─── Category Stock Summary (for Analytics) ────────────
export const categoryStockSummary = [
  { category: 'Electronics', totalSKUs: 449, totalValue: 1444730, avgTurnover: 5.8, lowStockCount: 8 },
  { category: 'Apparel', totalSKUs: 257, totalValue: 825560, avgTurnover: 6.2, lowStockCount: 5 },
  { category: 'Furniture', totalSKUs: 193, totalValue: 619170, avgTurnover: 3.9, lowStockCount: 4 },
  { category: 'Food & Bev', totalSKUs: 231, totalValue: 743004, avgTurnover: 8.1, lowStockCount: 3 },
  { category: 'Other', totalSKUs: 154, totalValue: 495336, avgTurnover: 4.5, lowStockCount: 2 },
];

// ─── Warehouse Data ────────────────────────────────────
export const warehouseData = [
  { name: 'Main Warehouse', location: 'Dallas, TX', capacity: 100000, used: 78000, utilizationPct: 78 },
  { name: 'East Coast Hub', location: 'Atlanta, GA', capacity: 60000, used: 51000, utilizationPct: 85 },
  { name: 'West Coast DC', location: 'Reno, NV', capacity: 50000, used: 34000, utilizationPct: 68 },
];

// ─── Analytics Summary (enriched) ──────────────────────
export const analyticsSummary = {
  avgDaysInStock: 42,
  turnoverRatio: 5.3,
  carryingCost: 82456,
  deadStockPct: 3.8,
  avgTurnoverRate: 5.3,
  inventoryAccuracyPct: 96.5,
  deadStockValue: 156800,
  carryingCostRatio: 2.0,
  lastMonthAccuracy: 95.8,
  lastMonthTurnover: 5.1,
  lastMonthDeadStock: 164500,
  lastMonthCarryingCost: 2.1,
};
