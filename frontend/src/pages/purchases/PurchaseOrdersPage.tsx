import { useMemo, useState } from "react";
import { Plus, ClipboardList, Clock, CheckCircle2, Eye } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SearchInput from "@/components/shared/SearchInput";
import StatusBadge from "@/components/shared/StatusBadge";
import StatCard from "@/components/shared/StatCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { purchaseOrders } from "@/lib/mock";
import { formatCurrency, formatDate } from "@/utils/format";

export default function PurchaseOrdersPage() {
  const [search, setSearch] = useState("");

  const stats = useMemo(() => {
    const pending = purchaseOrders.filter((p) => p.status === "pending" || p.status === "approved").length;
    const received = purchaseOrders.filter((p) => p.status === "received").length;
    const value = purchaseOrders.reduce((s, p) => s + p.total_amount, 0);
    return { pending, received, value };
  }, []);

  const filtered = purchaseOrders.filter(
    (p) =>
      p.po_number.toLowerCase().includes(search.toLowerCase()) ||
      p.supplier.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Purchase Orders"
        description="Create and track orders to your suppliers."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            New Purchase Order
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Open Orders" value={String(stats.pending)} icon={Clock} tone="amber" />
        <StatCard label="Received" value={String(stats.received)} icon={CheckCircle2} tone="emerald" />
        <StatCard label="Total Value" value={formatCurrency(stats.value)} icon={ClipboardList} tone="brand" />
      </div>

      <Card>
        <div className="border-b border-slate-100 p-4">
          <SearchInput
            placeholder="Search by PO number or supplier..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
        </div>
        <Table>
          <THead>
            <TR>
              <TH>PO Number</TH>
              <TH>Supplier</TH>
              <TH>Order Date</TH>
              <TH>Expected</TH>
              <TH className="text-right">Items</TH>
              <TH className="text-right">Amount</TH>
              <TH>Status</TH>
              <TH className="text-right">Actions</TH>
            </TR>
          </THead>
          <TBody>
            {filtered.map((po) => (
              <TR key={po.id}>
                <TD className="font-semibold text-brand-700">{po.po_number}</TD>
                <TD className="text-slate-700">{po.supplier}</TD>
                <TD className="text-slate-500">{formatDate(po.order_date)}</TD>
                <TD className="text-slate-500">{formatDate(po.expected_date)}</TD>
                <TD className="text-right tabular-nums">{po.items}</TD>
                <TD className="text-right font-medium tabular-nums">
                  {formatCurrency(po.total_amount)}
                </TD>
                <TD>
                  <StatusBadge status={po.status} />
                </TD>
                <TD>
                  <div className="flex justify-end">
                    <Button variant="ghost" size="icon" aria-label="View">
                      <Eye className="h-4 w-4 text-slate-400" />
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
