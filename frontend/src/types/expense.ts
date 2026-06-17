export interface Expense {
  id: string;
  expense_type: string;
  description: string;
  amount: number;
  expense_date: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  module: string;
  description: string;
  created_at: string;
}

export interface Report {
  id: string;
  name: string;
  type: string;
  data: Record<string, unknown>;
  generated_at: string;
}

export interface DashboardKPI {
  todaySales: number;
  weeklySales: number;
  monthlySales: number;
  totalProducts: number;
  lowStockItems: number;
  outOfStockItems: number;
  revenue: number;
  profit: number;
  expenses: number;
  activeCashiers: number;
  pendingDeliveries: number;
  recentTransactions: number;
}