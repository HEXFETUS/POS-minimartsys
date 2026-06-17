import { PackageCheck, Plus, Truck } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { purchaseOrders, receivings } from "@/lib/mock";
import { formatDateTime } from "@/utils/format";

export default function ReceivingPage() {
  const awaiting = purchaseOrders.filter(
    (p) => p.status === "shipped" || p.status === "approved"
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Receiving"
        description="Receive incoming purchase orders into inventory."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Receive Order
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Awaiting delivery */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Awaiting Delivery</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {awaiting.map((po) => (
              <div
                key={po.id}
                className="rounded-xl border border-slate-100 p-3 transition-colors hover:border-brand-200 hover:bg-brand-50/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-brand-700">
                    {po.po_number}
                  </span>
                  <StatusBadge status={po.status} />
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <Truck className="h-4 w-4 text-slate-400" />
                  {po.supplier}
                </div>
                <div className="mt-1 text-xs text-slate-400">{po.items} items expected</div>
                <Button variant="subtle" size="sm" className="mt-3 w-full">
                  <PackageCheck className="h-4 w-4" />
                  Receive
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent receivings */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recently Received</CardTitle>
          </CardHeader>
          <Table>
            <THead>
              <TR>
                <TH>PO Number</TH>
                <TH>Supplier</TH>
                <TH>Received By</TH>
                <TH className="text-right">Items</TH>
                <TH>Date</TH>
                <TH>Status</TH>
              </TR>
            </THead>
            <TBody>
              {receivings.map((r) => (
                <TR key={r.id}>
                  <TD className="font-semibold text-brand-700">{r.po_number}</TD>
                  <TD className="text-slate-700">{r.supplier}</TD>
                  <TD className="text-slate-500">{r.received_by}</TD>
                  <TD className="text-right tabular-nums">{r.items}</TD>
                  <TD className="text-slate-400">{formatDateTime(r.received_date)}</TD>
                  <TD>
                    <StatusBadge status={r.status} />
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>
      </div>
    </div>
  );
}
