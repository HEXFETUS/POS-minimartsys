import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Download, DollarSign, ShoppingBag, TrendingUp, Calendar } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import StatCard from "@/components/shared/StatCard";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Select } from "@/components/ui/Input";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { monthlyRevenue, salesTrend, topProducts } from "@/lib/mock";
import { formatCurrency } from "@/utils/format";

export default function SalesReportPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales Report"
        description="Analyze revenue, volume and best sellers."
        actions={
          <>
            <Select className="w-40">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>This year</option>
            </Select>
            <Button variant="secondary">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Revenue" value={formatCurrency(642300)} icon={DollarSign} trend={8.2} tone="brand" />
        <StatCard label="Orders" value="2,041" icon={ShoppingBag} trend={5.1} tone="sky" />
        <StatCard label="Avg. Order Value" value={formatCurrency(314.7)} icon={TrendingUp} trend={3.4} tone="emerald" />
        <StatCard label="Best Day" value="Saturday" icon={Calendar} tone="amber" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily Sales</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={salesTrend} margin={{ left: -12, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip formatter={(v) => formatCurrency(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
                <Line type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={monthlyRevenue} margin={{ left: -12, right: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip formatter={(v) => formatCurrency(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
                <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={26} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Best Selling Products</CardTitle>
        </CardHeader>
        <Table>
          <THead>
            <TR>
              <TH className="w-12">#</TH>
              <TH>Product</TH>
              <TH className="text-right">Units Sold</TH>
              <TH className="text-right">Revenue</TH>
            </TR>
          </THead>
          <TBody>
            {topProducts.map((p, i) => (
              <TR key={p.name}>
                <TD>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-600">
                    {i + 1}
                  </span>
                </TD>
                <TD className="font-medium text-slate-900">{p.name}</TD>
                <TD className="text-right tabular-nums">{p.sold.toLocaleString()}</TD>
                <TD className="text-right font-medium tabular-nums">{formatCurrency(p.revenue)}</TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </Card>
    </div>
  );
}
