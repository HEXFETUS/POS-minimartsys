import { ArrowDownLeft, ArrowUpRight, Plus, SlidersHorizontal } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { movements } from "@/lib/mock";
import { formatDateTime } from "@/utils/format";

const typeConfig: Record<
  string,
  { tone: "success" | "danger" | "warning" | "info"; label: string }
> = {
  in: { tone: "success", label: "Stock In" },
  out: { tone: "danger", label: "Stock Out" },
  adjustment: { tone: "warning", label: "Adjustment" },
  transfer: { tone: "info", label: "Transfer" },
};

export default function StockMovementPage() {
  return (
    <div>
      <PageHeader
        title="Stock Movements"
        description="Track every stock-in, stock-out and adjustment."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            New Movement
          </Button>
        }
      />

      <Card>
        <div className="flex items-center justify-between border-b border-slate-100 p-4">
          <p className="text-sm font-medium text-slate-600">Recent activity</p>
          <Button variant="secondary" size="sm">
            <SlidersHorizontal className="h-4 w-4" />
            Filter
          </Button>
        </div>
        <Table>
          <THead>
            <TR>
              <TH>Type</TH>
              <TH>Product</TH>
              <TH className="text-right">Quantity</TH>
              <TH>Reference</TH>
              <TH>User</TH>
              <TH>Date</TH>
            </TR>
          </THead>
          <TBody>
            {movements.map((m) => {
              const cfg = typeConfig[m.movement_type];
              const isIn = m.movement_type === "in";
              return (
                <TR key={m.id}>
                  <TD>
                    <Badge tone={cfg.tone}>
                      {isIn ? (
                        <ArrowDownLeft className="h-3 w-3" />
                      ) : (
                        <ArrowUpRight className="h-3 w-3" />
                      )}
                      {cfg.label}
                    </Badge>
                  </TD>
                  <TD>
                    <p className="font-medium text-slate-900">{m.product}</p>
                    <p className="text-xs text-slate-400">{m.sku}</p>
                  </TD>
                  <TD className="text-right font-medium tabular-nums">
                    <span className={isIn ? "text-emerald-600" : "text-red-600"}>
                      {isIn ? "+" : "-"}
                      {m.quantity}
                    </span>
                  </TD>
                  <TD className="text-slate-500">{m.reference_no}</TD>
                  <TD className="text-slate-500">{m.user}</TD>
                  <TD className="text-slate-400">{formatDateTime(m.date)}</TD>
                </TR>
              );
            })}
          </TBody>
        </Table>
      </Card>
    </div>
  );
}
