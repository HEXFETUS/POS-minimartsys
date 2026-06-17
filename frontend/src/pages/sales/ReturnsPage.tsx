import { Plus, RotateCcw, Check, X } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import StatusBadge from "@/components/shared/StatusBadge";
import StatCard from "@/components/shared/StatCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { returns } from "@/lib/mock";
import { formatDateTime } from "@/utils/format";

export default function ReturnsPage() {
  const pending = returns.filter((r) => r.status === "pending").length;
  const approved = returns.filter((r) => r.status === "approved").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Returns"
        description="Process and review product returns and refunds."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            New Return
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Returns" value={String(returns.length)} icon={RotateCcw} tone="brand" />
        <StatCard label="Pending Review" value={String(pending)} icon={RotateCcw} tone="amber" />
        <StatCard label="Approved" value={String(approved)} icon={Check} tone="emerald" />
      </div>

      <Card>
        <Table>
          <THead>
            <TR>
              <TH>Invoice</TH>
              <TH>Product</TH>
              <TH className="text-right">Qty</TH>
              <TH>Reason</TH>
              <TH>Date</TH>
              <TH>Status</TH>
              <TH className="text-right">Actions</TH>
            </TR>
          </THead>
          <TBody>
            {returns.map((r) => (
              <TR key={r.id}>
                <TD className="font-semibold text-brand-700">{r.invoice_no}</TD>
                <TD className="text-slate-700">{r.product}</TD>
                <TD className="text-right tabular-nums">{r.qty}</TD>
                <TD className="text-slate-500">{r.reason}</TD>
                <TD className="text-slate-400">{formatDateTime(r.date)}</TD>
                <TD>
                  <StatusBadge status={r.status} />
                </TD>
                <TD>
                  <div className="flex items-center justify-end gap-1">
                    {r.status === "pending" ? (
                      <>
                        <Button variant="ghost" size="icon" aria-label="Approve">
                          <Check className="h-4 w-4 text-emerald-500" />
                        </Button>
                        <Button variant="ghost" size="icon" aria-label="Reject">
                          <X className="h-4 w-4 text-red-500" />
                        </Button>
                      </>
                    ) : (
                      <span className="text-xs text-slate-300">—</span>
                    )}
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
