// ---------------------------------------------------------------------------
// Mock / placeholder data for the MiniMart frontend.
// Replace these with real API calls (see src/services) when wiring the backend.
// ---------------------------------------------------------------------------

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: string;
  initials: string;
  employee_no: string;
  status: "active" | "disabled";
  last_active: string;
}

export const currentUser: MockUser = {
  id: "u1",
  name: "Mikee Romo",
  email: "admin@minimart.com",
  role: "admin",
  initials: "MR",
  employee_no: "ADM-001",
  status: "active",
  last_active: "2026-06-17T08:30:00Z",
};

export const users: MockUser[] = [
  currentUser,
  {
    id: "u2",
    name: "Jasmine Cruz",
    email: "jasmine@minimart.com",
    role: "manager",
    initials: "JC",
    employee_no: "MGR-002",
    status: "active",
    last_active: "2026-06-17T07:55:00Z",
  },
  {
    id: "u3",
    name: "Paolo Reyes",
    email: "paolo@minimart.com",
    role: "cashier",
    initials: "PR",
    employee_no: "CSH-014",
    status: "active",
    last_active: "2026-06-17T09:10:00Z",
  },
  {
    id: "u4",
    name: "Bea Santos",
    email: "bea@minimart.com",
    role: "cashier",
    initials: "BS",
    employee_no: "CSH-015",
    status: "active",
    last_active: "2026-06-16T18:40:00Z",
  },
  {
    id: "u5",
    name: "Diego Lim",
    email: "diego@minimart.com",
    role: "staff",
    initials: "DL",
    employee_no: "STF-021",
    status: "disabled",
    last_active: "2026-05-30T12:00:00Z",
  },
];

export interface MockRole {
  id: string;
  name: string;
  description: string;
  users: number;
  permissions: number;
}

export const roles: MockRole[] = [
  { id: "r1", name: "Admin", description: "Full system access", users: 1, permissions: 38 },
  {
    id: "r2",
    name: "Manager",
    description: "Inventory, purchasing & reports",
    users: 1,
    permissions: 30,
  },
  {
    id: "r3",
    name: "Cashier",
    description: "Process sales & returns",
    users: 2,
    permissions: 5,
  },
  { id: "r4", name: "Staff", description: "Basic operations", users: 1, permissions: 8 },
];

export const permissionModules = [
  {
    module: "Inventory",
    permissions: ["View", "Create", "Edit", "Delete"],
    roles: { Admin: [true, true, true, true], Manager: [true, true, true, true], Cashier: [true, false, false, false], Staff: [true, false, false, false] },
  },
  {
    module: "Sales",
    permissions: ["View", "Create", "Refund", "Void"],
    roles: { Admin: [true, true, true, true], Manager: [true, true, true, false], Cashier: [true, true, true, false], Staff: [false, false, false, false] },
  },
  {
    module: "Purchasing",
    permissions: ["View", "Create", "Approve", "Receive"],
    roles: { Admin: [true, true, true, true], Manager: [true, true, true, true], Cashier: [false, false, false, false], Staff: [true, false, false, true] },
  },
  {
    module: "Admin",
    permissions: ["Users", "Roles", "Audit", "Settings"],
    roles: { Admin: [true, true, true, true], Manager: [true, false, true, false], Cashier: [false, false, false, false], Staff: [false, false, false, false] },
  },
];

export interface MockCategory {
  id: string;
  name: string;
  description: string;
  products: number;
  status: "active" | "inactive";
}

export const categories: MockCategory[] = [
  { id: "c1", name: "Beverages", description: "Soft drinks, juices, water", products: 42, status: "active" },
  { id: "c2", name: "Snacks", description: "Chips, biscuits, candies", products: 67, status: "active" },
  { id: "c3", name: "Dairy & Eggs", description: "Milk, cheese, eggs", products: 23, status: "active" },
  { id: "c4", name: "Household", description: "Cleaning & supplies", products: 35, status: "active" },
  { id: "c5", name: "Personal Care", description: "Soap, shampoo, hygiene", products: 28, status: "active" },
  { id: "c6", name: "Canned Goods", description: "Preserved foods", products: 31, status: "active" },
  { id: "c7", name: "Frozen", description: "Frozen meat & meals", products: 14, status: "inactive" },
];

export interface MockSupplier {
  id: string;
  supplier_code: string;
  company_name: string;
  contact_person: string;
  phone: string;
  email: string;
  address: string;
  products: number;
  status: "active" | "inactive";
}

export const suppliers: MockSupplier[] = [
  { id: "s1", supplier_code: "SUP-001", company_name: "Nestlé Philippines", contact_person: "Andrea Villanueva", phone: "+63 917 555 0101", email: "orders@nestle.ph", address: "Makati City, Metro Manila", products: 54, status: "active" },
  { id: "s2", supplier_code: "SUP-002", company_name: "Universal Robina Corp", contact_person: "Marco Tan", phone: "+63 917 555 0142", email: "sales@urc.com.ph", address: "Pasig City, Metro Manila", products: 73, status: "active" },
  { id: "s3", supplier_code: "SUP-003", company_name: "San Miguel Foods", contact_person: "Liza Mercado", phone: "+63 918 555 0199", email: "trade@sanmiguel.ph", address: "Mandaluyong City", products: 38, status: "active" },
  { id: "s4", supplier_code: "SUP-004", company_name: "Procter & Gamble PH", contact_person: "Kevin Ong", phone: "+63 919 555 0223", email: "supply@pg.ph", address: "Taguig City, Metro Manila", products: 41, status: "active" },
  { id: "s5", supplier_code: "SUP-005", company_name: "Monde Nissin", contact_person: "Patricia Gomez", phone: "+63 917 555 0277", email: "orders@mondenissin.com", address: "Santa Rosa, Laguna", products: 29, status: "inactive" },
];

export type StockStatus = "in-stock" | "low-stock" | "out-of-stock";

export interface MockProduct {
  id: string;
  sku: string;
  barcode: string;
  name: string;
  category: string;
  supplier: string;
  cost_price: number;
  selling_price: number;
  quantity: number;
  reorder_level: number;
  unit: string;
  status: "active" | "inactive";
}

export const products: MockProduct[] = [
  { id: "p1", sku: "BEV-0001", barcode: "4800016641107", name: "Coca-Cola 1.5L", category: "Beverages", supplier: "San Miguel Foods", cost_price: 58, selling_price: 75, quantity: 124, reorder_level: 40, unit: "btl", status: "active" },
  { id: "p2", sku: "BEV-0002", barcode: "4800016012341", name: "C2 Green Tea 500ml", category: "Beverages", supplier: "Universal Robina Corp", cost_price: 18, selling_price: 28, quantity: 18, reorder_level: 30, unit: "btl", status: "active" },
  { id: "p3", sku: "SNK-0014", barcode: "4800194113021", name: "Piattos Cheese 85g", category: "Snacks", supplier: "Universal Robina Corp", cost_price: 22, selling_price: 32, quantity: 210, reorder_level: 50, unit: "pack", status: "active" },
  { id: "p4", sku: "SNK-0021", barcode: "4800194225014", name: "Nova Multigrain 78g", category: "Snacks", supplier: "Universal Robina Corp", cost_price: 20, selling_price: 30, quantity: 0, reorder_level: 40, unit: "pack", status: "active" },
  { id: "p5", sku: "DRY-0003", barcode: "4800024841025", name: "Bear Brand Powder 320g", category: "Dairy & Eggs", supplier: "Nestlé Philippines", cost_price: 142, selling_price: 175, quantity: 64, reorder_level: 25, unit: "box", status: "active" },
  { id: "p6", sku: "DRY-0008", barcode: "4806502211019", name: "Eden Cheese 165g", category: "Dairy & Eggs", supplier: "San Miguel Foods", cost_price: 58, selling_price: 72, quantity: 12, reorder_level: 20, unit: "pack", status: "active" },
  { id: "p7", sku: "HOU-0002", barcode: "4902430735032", name: "Joy Dishwashing 250ml", category: "Household", supplier: "Procter & Gamble PH", cost_price: 38, selling_price: 52, quantity: 88, reorder_level: 30, unit: "btl", status: "active" },
  { id: "p8", sku: "PER-0011", barcode: "4902430442015", name: "Safeguard Soap 130g", category: "Personal Care", supplier: "Procter & Gamble PH", cost_price: 32, selling_price: 45, quantity: 6, reorder_level: 25, unit: "bar", status: "active" },
  { id: "p9", sku: "CAN-0005", barcode: "4800047027019", name: "555 Sardines 155g", category: "Canned Goods", supplier: "Universal Robina Corp", cost_price: 18, selling_price: 26, quantity: 156, reorder_level: 60, unit: "can", status: "active" },
  { id: "p10", sku: "CAN-0009", barcode: "4807770190018", name: "Argentina Corned Beef 150g", category: "Canned Goods", supplier: "San Miguel Foods", cost_price: 35, selling_price: 48, quantity: 23, reorder_level: 30, unit: "can", status: "active" },
  { id: "p11", sku: "SNK-0030", barcode: "4800194552013", name: "Cream-O Vanilla 10s", category: "Snacks", supplier: "Monde Nissin", cost_price: 42, selling_price: 58, quantity: 74, reorder_level: 30, unit: "pack", status: "active" },
  { id: "p12", sku: "BEV-0010", barcode: "4800016664021", name: "Kopiko Black 3-in-1 30s", category: "Beverages", supplier: "Universal Robina Corp", cost_price: 96, selling_price: 128, quantity: 41, reorder_level: 20, unit: "pack", status: "active" },
];

export function stockStatus(p: { quantity: number; reorder_level: number }): StockStatus {
  if (p.quantity <= 0) return "out-of-stock";
  if (p.quantity <= p.reorder_level) return "low-stock";
  return "in-stock";
}

export interface MockCustomer {
  id: string;
  customer_code: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  loyalty_points: number;
  total_spent: number;
  orders: number;
}

export const customers: MockCustomer[] = [
  { id: "cu1", customer_code: "CUST-0001", name: "Maria Dela Cruz", phone: "+63 917 100 2001", email: "maria.dc@gmail.com", address: "Quezon City", loyalty_points: 1240, total_spent: 28450, orders: 42 },
  { id: "cu2", customer_code: "CUST-0002", name: "Juan Ramos", phone: "+63 918 100 2044", email: "juanramos@gmail.com", address: "Caloocan City", loyalty_points: 860, total_spent: 18230, orders: 27 },
  { id: "cu3", customer_code: "CUST-0003", name: "Ana Lopez", phone: "+63 919 100 2087", email: "ana.lopez@yahoo.com", address: "Manila", loyalty_points: 2310, total_spent: 51200, orders: 73 },
  { id: "cu4", customer_code: "CUST-0004", name: "Carlo Mendoza", phone: "+63 917 100 2130", email: "carlo.m@gmail.com", address: "Pasig City", loyalty_points: 430, total_spent: 9870, orders: 15 },
  { id: "cu5", customer_code: "CUST-0005", name: "Sofia Garcia", phone: "+63 920 100 2173", email: "sofiag@outlook.com", address: "Mandaluyong", loyalty_points: 1680, total_spent: 36750, orders: 54 },
];

export interface MockTransaction {
  id: string;
  invoice_no: string;
  cashier: string;
  customer: string;
  items: number;
  payment_method: "cash" | "card" | "gcash" | "maya";
  total: number;
  status: "completed" | "refunded" | "void";
  date: string;
}

export const transactions: MockTransaction[] = [
  { id: "t1", invoice_no: "INV-002041", cashier: "Paolo Reyes", customer: "Maria Dela Cruz", items: 8, payment_method: "gcash", total: 845.5, status: "completed", date: "2026-06-17T09:12:00Z" },
  { id: "t2", invoice_no: "INV-002040", cashier: "Bea Santos", customer: "Walk-in", items: 3, payment_method: "cash", total: 215.0, status: "completed", date: "2026-06-17T08:55:00Z" },
  { id: "t3", invoice_no: "INV-002039", cashier: "Paolo Reyes", customer: "Ana Lopez", items: 15, payment_method: "card", total: 1620.75, status: "completed", date: "2026-06-17T08:40:00Z" },
  { id: "t4", invoice_no: "INV-002038", cashier: "Bea Santos", customer: "Walk-in", items: 2, payment_method: "cash", total: 96.0, status: "refunded", date: "2026-06-17T08:22:00Z" },
  { id: "t5", invoice_no: "INV-002037", cashier: "Paolo Reyes", customer: "Carlo Mendoza", items: 6, payment_method: "maya", total: 532.25, status: "completed", date: "2026-06-16T19:05:00Z" },
  { id: "t6", invoice_no: "INV-002036", cashier: "Bea Santos", customer: "Sofia Garcia", items: 11, payment_method: "gcash", total: 1188.0, status: "completed", date: "2026-06-16T18:30:00Z" },
  { id: "t7", invoice_no: "INV-002035", cashier: "Paolo Reyes", customer: "Walk-in", items: 1, payment_method: "cash", total: 75.0, status: "void", date: "2026-06-16T17:58:00Z" },
];

export interface MockReturn {
  id: string;
  invoice_no: string;
  product: string;
  qty: number;
  reason: string;
  status: "pending" | "approved" | "rejected";
  date: string;
}

export const returns: MockReturn[] = [
  { id: "rt1", invoice_no: "INV-002038", product: "C2 Green Tea 500ml", qty: 2, reason: "Damaged packaging", status: "pending", date: "2026-06-17T08:25:00Z" },
  { id: "rt2", invoice_no: "INV-002012", product: "Eden Cheese 165g", qty: 1, reason: "Expired item", status: "approved", date: "2026-06-16T14:10:00Z" },
  { id: "rt3", invoice_no: "INV-001998", product: "Joy Dishwashing 250ml", qty: 1, reason: "Wrong item", status: "rejected", date: "2026-06-15T11:42:00Z" },
  { id: "rt4", invoice_no: "INV-002030", product: "Piattos Cheese 85g", qty: 3, reason: "Customer changed mind", status: "approved", date: "2026-06-16T16:20:00Z" },
];

export interface MockPurchaseOrder {
  id: string;
  po_number: string;
  supplier: string;
  order_date: string;
  expected_date: string;
  items: number;
  status: "pending" | "approved" | "shipped" | "received" | "cancelled";
  total_amount: number;
}

export const purchaseOrders: MockPurchaseOrder[] = [
  { id: "po1", po_number: "PO-000128", supplier: "Universal Robina Corp", order_date: "2026-06-14", expected_date: "2026-06-19", items: 12, status: "shipped", total_amount: 48200 },
  { id: "po2", po_number: "PO-000127", supplier: "Nestlé Philippines", order_date: "2026-06-13", expected_date: "2026-06-18", items: 8, status: "approved", total_amount: 32600 },
  { id: "po3", po_number: "PO-000126", supplier: "Procter & Gamble PH", order_date: "2026-06-12", expected_date: "2026-06-16", items: 15, status: "received", total_amount: 27800 },
  { id: "po4", po_number: "PO-000125", supplier: "San Miguel Foods", order_date: "2026-06-11", expected_date: "2026-06-15", items: 6, status: "pending", total_amount: 19400 },
  { id: "po5", po_number: "PO-000124", supplier: "Monde Nissin", order_date: "2026-06-10", expected_date: "2026-06-14", items: 9, status: "cancelled", total_amount: 14200 },
];

export interface MockReceiving {
  id: string;
  po_number: string;
  supplier: string;
  received_by: string;
  received_date: string;
  items: number;
  status: "received";
}

export const receivings: MockReceiving[] = [
  { id: "rc1", po_number: "PO-000126", supplier: "Procter & Gamble PH", received_by: "Diego Lim", received_date: "2026-06-16T10:30:00Z", items: 15, status: "received" },
  { id: "rc2", po_number: "PO-000122", supplier: "Universal Robina Corp", received_by: "Diego Lim", received_date: "2026-06-13T09:15:00Z", items: 11, status: "received" },
  { id: "rc3", po_number: "PO-000119", supplier: "Nestlé Philippines", received_by: "Jasmine Cruz", received_date: "2026-06-11T14:50:00Z", items: 7, status: "received" },
];

export interface MockMovement {
  id: string;
  product: string;
  sku: string;
  movement_type: "in" | "out" | "adjustment" | "transfer";
  quantity: number;
  reference_no: string;
  user: string;
  date: string;
}

export const movements: MockMovement[] = [
  { id: "m1", product: "Coca-Cola 1.5L", sku: "BEV-0001", movement_type: "out", quantity: 8, reference_no: "INV-002041", user: "Paolo Reyes", date: "2026-06-17T09:12:00Z" },
  { id: "m2", product: "Piattos Cheese 85g", sku: "SNK-0014", movement_type: "in", quantity: 120, reference_no: "PO-000126", user: "Diego Lim", date: "2026-06-16T10:30:00Z" },
  { id: "m3", product: "Safeguard Soap 130g", sku: "PER-0011", movement_type: "adjustment", quantity: 6, reference_no: "ADJ-0042", user: "Jasmine Cruz", date: "2026-06-16T09:05:00Z" },
  { id: "m4", product: "555 Sardines 155g", sku: "CAN-0005", movement_type: "in", quantity: 60, reference_no: "PO-000122", user: "Diego Lim", date: "2026-06-13T09:15:00Z" },
  { id: "m5", product: "C2 Green Tea 500ml", sku: "BEV-0002", movement_type: "out", quantity: 24, reference_no: "INV-002033", user: "Bea Santos", date: "2026-06-16T17:20:00Z" },
  { id: "m6", product: "Eden Cheese 165g", sku: "DRY-0008", movement_type: "out", quantity: 12, reference_no: "INV-002028", user: "Paolo Reyes", date: "2026-06-16T15:48:00Z" },
];

export interface MockAuditLog {
  id: string;
  user: string;
  action: string;
  module: string;
  description: string;
  date: string;
}

export const auditLogs: MockAuditLog[] = [
  { id: "a1", user: "Mikee Romo", action: "login", module: "Auth", description: "Signed in from 192.168.1.10", date: "2026-06-17T08:30:00Z" },
  { id: "a2", user: "Jasmine Cruz", action: "update", module: "Inventory", description: "Adjusted stock for PER-0011 (+6)", date: "2026-06-16T09:05:00Z" },
  { id: "a3", user: "Diego Lim", action: "create", module: "Purchasing", description: "Received PO-000126 (15 items)", date: "2026-06-16T10:30:00Z" },
  { id: "a4", user: "Paolo Reyes", action: "create", module: "Sales", description: "Completed sale INV-002041", date: "2026-06-17T09:12:00Z" },
  { id: "a5", user: "Bea Santos", action: "refund", module: "Sales", description: "Refunded INV-002038", date: "2026-06-17T08:25:00Z" },
  { id: "a6", user: "Mikee Romo", action: "delete", module: "Admin", description: "Disabled user STF-021", date: "2026-05-30T12:00:00Z" },
];

// --------------------------- Dashboard / charts ----------------------------

export const dashboardKpis = {
  todaySales: 24580.5,
  monthlySales: 642300,
  profit: 168400,
  expenses: 84200,
  totalProducts: 240,
  lowStockItems: 8,
  outOfStockItems: 2,
  activeCashiers: 3,
  customers: 1240,
  transactions: 2041,
};

export const salesTrend = [
  { day: "Mon", sales: 38200, profit: 9800 },
  { day: "Tue", sales: 42100, profit: 11200 },
  { day: "Wed", sales: 35600, profit: 8900 },
  { day: "Thu", sales: 51800, profit: 14100 },
  { day: "Fri", sales: 62400, profit: 17600 },
  { day: "Sat", sales: 78900, profit: 22300 },
  { day: "Sun", sales: 54300, profit: 15400 },
];

export const monthlyRevenue = [
  { month: "Jan", revenue: 410000, expenses: 62000 },
  { month: "Feb", revenue: 388000, expenses: 58000 },
  { month: "Mar", revenue: 472000, expenses: 71000 },
  { month: "Apr", revenue: 521000, expenses: 76000 },
  { month: "May", revenue: 498000, expenses: 69000 },
  { month: "Jun", revenue: 642300, expenses: 84200 },
];

export const categoryShare = [
  { name: "Snacks", value: 32, color: "#6366f1" },
  { name: "Beverages", value: 26, color: "#0ea5e9" },
  { name: "Canned Goods", value: 16, color: "#10b981" },
  { name: "Household", value: 12, color: "#f59e0b" },
  { name: "Personal Care", value: 8, color: "#f43f5e" },
  { name: "Dairy & Eggs", value: 6, color: "#a855f7" },
];

export const topProducts = [
  { name: "Coca-Cola 1.5L", sold: 1240, revenue: 93000 },
  { name: "Piattos Cheese 85g", sold: 1180, revenue: 37760 },
  { name: "555 Sardines 155g", sold: 980, revenue: 25480 },
  { name: "Bear Brand Powder 320g", sold: 640, revenue: 112000 },
  { name: "Kopiko Black 3-in-1", sold: 520, revenue: 66560 },
];

export const expenseBreakdown = [
  { name: "Rent", value: 35000, color: "#6366f1" },
  { name: "Utilities", value: 18200, color: "#0ea5e9" },
  { name: "Salaries", value: 22000, color: "#10b981" },
  { name: "Supplies", value: 9000, color: "#f59e0b" },
];

// ------------------------------- POS catalog -------------------------------

export const posCategories = [
  "All",
  ...Array.from(new Set(products.map((p) => p.category))),
];
