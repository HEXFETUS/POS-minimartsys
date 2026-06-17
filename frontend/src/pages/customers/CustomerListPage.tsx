import { useState } from "react";
import { Plus, Star, Users, Pencil, Trash2 } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SearchInput from "@/components/shared/SearchInput";
import StatCard from "@/components/shared/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { customers } from "@/lib/mock";
import { formatCurrency } from "@/utils/format";

export default function CustomerListPage() {
  const [search, setSearch] = useState("");
  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.customer_code.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  const totalLoyalty = customers.reduce((sum, c) => sum + c.loyalty_points, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="Manage customer profiles and loyalty points."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Add Customer
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Customers" value={String(customers.length)} icon={Users} tone="brand" />
        <StatCard label="Loyalty Points Issued" value={totalLoyalty.toLocaleString()} icon={Star} tone="amber" />
        <StatCard
          label="Avg. Spend"
          value={formatCurrency(
            customers.reduce((s, c) => s + c.total_spent, 0) / customers.length
          )}
          icon={Users}
          tone="emerald"
        />
      </div>

      <Card>
        <div className="border-b border-slate-100 p-4">
          <SearchInput
            placeholder="Search by name, code or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
        </div>
        <Table>
          <THead>
            <TR>
              <TH>Customer</TH>
              <TH>Contact</TH>
              <TH className="text-right">Orders</TH>
              <TH className="text-right">Total Spent</TH>
              <TH className="text-right">Loyalty</TH>
              <TH className="text-right">Actions</TH>
            </TR>
          </THead>
          <TBody>
            {filtered.map((c) => (
              <TR key={c.id}>
                <TD>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-xs font-semibold text-brand-600">
                      {c.name
                        .split(" ")
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{c.name}</p>
                      <p className="text-xs text-slate-400">{c.customer_code}</p>
                    </div>
                  </div>
                </TD>
                <TD>
                  <p className="text-slate-700">{c.phone}</p>
                  <p className="text-xs text-slate-400">{c.email}</p>
                </TD>
                <TD className="text-right tabular-nums">{c.orders}</TD>
                <TD className="text-right font-medium tabular-nums">
                  {formatCurrency(c.total_spent)}
                </TD>
                <TD className="text-right">
                  <Badge tone="warning">
                    <Star className="h-3 w-3" />
                    {c.loyalty_points.toLocaleString()}
                  </Badge>
                </TD>
                <TD>
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" aria-label="Edit">
                      <Pencil className="h-4 w-4 text-slate-400" />
                    </Button>
                    <Button variant="ghost" size="icon" aria-label="Delete">
                      <Trash2 className="h-4 w-4 text-slate-400" />
                    </Button>
                  </div>
                </TD>
              </TR>
            ))}
          </TBody>
        </Table>
      </Card>
    </div>
  );
}
