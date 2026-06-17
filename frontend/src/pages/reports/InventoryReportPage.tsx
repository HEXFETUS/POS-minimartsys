import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import { Download, Boxes, AlertTriangle, PackageX, Wallet } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import StatCard from "@/components/shared/StatCard";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { categoryShare, products, stockStatus } from "@/lib/mock";
import { formatCurrency } from "@/utils/format";

export default function InventoryReportPage() {
  const stockValue = products.reduce((s, p) => s + p.cost_price * p.quantity, 0);
  const low = products.filter((p) => stockStatus(p) === "low-stock");
  const out = products.filter((p) => stockStatus(p) === "out-of-stock");
  const stockByCategory = categoryShare.map((c) => ({ name: c.name, value: c.value, color: c.color }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Inventory Report"
        description="Stock valuation and replenishment insights."
        actions={
          <Button variant="secondary">
            <Download className="h-4 w-4" />
            Export
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Stock Value" value={formatCurrency(stockValue)} icon={Wallet} tone="brand" />
        <StatCard label="Total SKUs" value={String(products.length)} icon={Boxes} tone="sky" />
        <StatCard label="Low Stock" value={String(low.length)} icon={AlertTriangle} tone="amber" />
        <StatCard label="Out of Stock" value={String(out.length)} icon={PackageX} tone="rose" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Stock Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={stockByCategory} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={2}>
                  {stockByCategory.map((c) => (
                    <Cell key={c.name} fill={c.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `${Number(v)}%`} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Stock Value by Product</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={[...products]
                  .map((p) => ({ name: p.name.split(" ")[0], value: p.cost_price * p.quantity }))
                  .sort((a, b) => b.value - a.value)
                  .slice(0, 6)}
                margin={{ left: -12, right: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={11} stroke="#94a3b8" />
                <YAxis tickLine={false} axisLine={false} fontSize={12} stroke="#94a3b8" tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip formatter={(v) => formatCurrency(Number(v))} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
                <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} barSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Reorder Suggestions</CardTitle>
        </CardHeader>
        <Table>
          <THead>
            <TR>
              <TH>Product</TH>
              <TH>SKU</TH>
              <TH className="text-right">On Hand</TH>
              <TH className="text-right">Reorder Level</TH>
              <TH>Status</TH>
            </TR>
          </THead>
          <TBody>
            {[...low, ...out].map((p) => (
              <TR key={p.id}>
                <TD className="font-medium text-slate-900">{p.name}</TD>
                <TD className="text-slate-400">{p.sku}</TD>
                <TD className="text-right tabular-nums">{p.quantity}</TD>
                <TD className="text-right tabular-nums text-slate-500">{p.reorder_level}</TD>
                <TD>
                  <StatusBadge status={stockStatus(p)} />
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </Card>
    </div>
  );
}
