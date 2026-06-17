import { useMemo, useState } from "react";
import { Download, Eye, Receipt, Wallet, CreditCard, Smartphone } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SearchInput from "@/components/shared/SearchInput";
import StatusBadge from "@/components/shared/StatusBadge";
import StatCard from "@/components/shared/StatCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Input";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { transactions } from "@/lib/mock";
import { formatCurrency, formatDateTime } from "@/utils/format";

const paymentIcon: Record<string, typeof Wallet> = {
  cash: Wallet,
  card: CreditCard,
  gcash: Smartphone,
  maya: Smartphone,
};

export default function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [method, setMethod] = useState("all");

  const stats = useMemo(() => {
    const completed = transactions.filter((t) => t.status === "completed");
    const revenue = completed.reduce((s, t) => s + t.total, 0);
    return { count: transactions.length, revenue, refunds: transactions.filter((t) => t.status === "refunded").length };
  }, []);

  const filtered = transactions.filter((t) => {
    const matchesSearch =
      t.invoice_no.toLowerCase().includes(search.toLowerCase()) ||
      t.customer.toLowerCase().includes(search.toLowerCase());
    const matchesMethod = method === "all" || t.payment_method === method;
    return matchesSearch && matchesMethod;
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Sales Transactions"
        description="Browse and reconcile completed sales."
        actions={
          <Button variant="secondary">
            <Download className="h-4 w-4" />
            Export
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Transactions" value={String(stats.count)} icon={Receipt} tone="brand" />
        <StatCard label="Revenue" value={formatCurrency(stats.revenue)} icon={Wallet} tone="emerald" />
        <StatCard label="Refunds" value={String(stats.refunds)} icon={CreditCard} tone="rose" />
      </div>

      <Card>
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
          <SearchInput
            placeholder="Search invoice or customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="sm:max-w-xs"
          />
          <Select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="sm:ml-auto sm:w-44"
          >
            <option value="all">All Payments</option>
            <option value="cash">Cash</option>
            <option value="card">Card</option>
            <option value="gcash">GCash</option>
            <option value="maya">Maya</option>
          </Select>
        </div>
        <Table>
          <THead>
            <TR>
              <TH>Invoice</TH>
              <TH>Customer</TH>
              <TH>Cashier</TH>
              <TH className="text-right">Items</TH>
              <TH>Payment</TH>
              <TH className="text-right">Total</TH>
              <TH>Status</TH>
              <TH>Date</TH>
              <TH className="text-right">View</TH>
            </TR>
          </THead>
          <TBody>
            {filtered.map((t) => {
              const Icon = paymentIcon[t.payment_method] ?? Wallet;
              return (
                <TR key={t.id}>
                  <TD className="font-semibold text-brand-700">{t.invoice_no}</TD>
                  <TD className="text-slate-700">{t.customer}</TD>
                  <TD className="text-slate-500">{t.cashier}</TD>
                  <TD className="text-right tabular-nums">{t.items}</TD>
                  <TD>
                    <Badge tone="neutral">
                      <Icon className="h-3 w-3" />
                      <span className="capitalize">{t.payment_method}</span>
                    </Badge>
                  </TD>
                  <TD className="text-right font-medium tabular-nums">
                    {formatCurrency(t.total)}
                  </TD>
                  <TD>
                    <StatusBadge status={t.status} />
                  </TD>
                  <TD className="whitespace-nowrap text-slate-400">
                    {formatDateTime(t.date)}
                  </TD>
                  <TD>
                    <div className="flex justify-end">
                      <Button variant="ghost" size="icon" aria-label="View receipt">
                        <Eye className="h-4 w-4 text-slate-400" />
                      </Button>
                    </div>
                  </TD>
                </TR>
              );
            })}
          </TBody>
        </Table>
      </Card>
    </div>
  );
}
