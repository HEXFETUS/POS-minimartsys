import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download, DollarSign, TrendingUp, TrendingDown, Percent } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import StatCard from "@/components/shared/StatCard";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { expenseBreakdown, monthlyRevenue } from "@/lib/mock";
import { formatCurrency } from "@/utils/format";

const profitData = monthlyRevenue.map((m) => ({
  month: m.month,
  profit: m.revenue - m.expenses - m.revenue * 0.62,
}));

export default function ProfitReportPage() {
  const revenue = 642300;
  const expenses = 84200;
  const cogs = revenue * 0.62;
  const profit = revenue - expenses - cogs;
  const margin = ((profit / revenue) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profit Report"
        description="Track margins, costs and net profit."
        actions={
          <Button variant="secondary">
            <Download className="h-4 w-4" />
            Export
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Net Profit" value={formatCurrency(profit)} icon={DollarSign} trend={11.3} tone="emerald" />
        <StatCard label="Gross Revenue" value={formatCurrency(revenue)} icon={TrendingUp} trend={8.2} tone="brand" />
        <StatCard label="Total Expenses" value={formatCurrency(expenses)} icon={TrendingDown} trend={-4.1} tone="rose" />
        <StatCard label="Profit Margin" value={`${margin}%`} icon={Percent} trend={2.6} tone="sky" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Profit Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={profitData} margin={{ left: -12, right: 8 }}>
                <defs>
                  <linearGradient id="gProfitR" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                <Tooltip formatter={(v) => formatCurrency(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
                <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2.5} fill="url(#gProfitR)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Expense Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={expenseBreakdown} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
                  {expenseBreakdown.map((e) => (
                    <Cell key={e.name} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => formatCurrency(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profit &amp; Loss Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { label: "Gross Revenue", value: revenue, strong: false },
            { label: "Cost of Goods Sold", value: -cogs, strong: false },
            { label: "Operating Expenses", value: -expenses, strong: false },
            { label: "Net Profit", value: profit, strong: true },
          ].map((row) => (
            <div
              key={row.label}
              className={
                row.strong
                  ? "flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900"
                  : "flex items-center justify-between text-sm text-slate-600"
              }
            >
              <span>{row.label}</span>
              <span className={row.value < 0 ? "tabular-nums text-red-600" : "tabular-nums"}>
                {row.value < 0 ? `(${formatCurrency(Math.abs(row.value))})` : formatCurrency(row.value)}
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
