import { useMemo, useState } from "react";
import { AlertTriangle, PackageX, Boxes, Layers } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SearchInput from "@/components/shared/SearchInput";
import StatusBadge from "@/components/shared/StatusBadge";
import StatCard from "@/components/shared/StatCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { products, stockStatus } from "@/lib/mock";
import { cn } from "@/lib/utils";

const filters = ["all", "in-stock", "low-stock", "out-of-stock"] as const;
const filterLabel: Record<(typeof filters)[number], string> = {
  all: "All",
  "in-stock": "In Stock",
  "low-stock": "Low Stock",
  "out-of-stock": "Out of Stock",
};

export default function StockLevelsPage() {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState<(typeof filters)[number]>("all");

  const counts = useMemo(() => {
    const low = products.filter((p) => stockStatus(p) === "low-stock").length;
    const out = products.filter((p) => stockStatus(p) === "out-of-stock").length;
    return { low, out, total: products.length };
  }, []);

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.sku.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = active === "all" || stockStatus(p) === active;
        return matchesSearch && matchesFilter;
      }),
    [search, active]
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Stock Levels" description="Monitor inventory and reorder points." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Products" value={String(counts.total)} icon={Boxes} tone="brand" />
        <StatCard label="Low Stock" value={String(counts.low)} icon={AlertTriangle} tone="amber" />
        <StatCard label="Out of Stock" value={String(counts.out)} icon={PackageX} tone="rose" />
      </div>

      <Card>
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
          <SearchInput
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="sm:max-w-xs"
          />
          <div className="flex flex-wrap items-center gap-1.5 sm:ml-auto">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                  active === f
                    ? "bg-brand-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                )}
              >
                {filterLabel[f]}
              </button>
            ))}
          </div>
        </div>

        <Table>
          <THead>
            <TR>
              <TH>Product</TH>
              <TH>SKU</TH>
              <TH className="text-right">On Hand</TH>
              <TH className="text-right">Reorder Level</TH>
              <TH>Stock Bar</TH>
              <TH>Status</TH>
            </TR>
          </THead>
          <TBody>
            {filtered.map((p) => {
              const pct = Math.min(
                100,
                Math.round((p.quantity / Math.max(p.reorder_level * 2, 1)) * 100)
              );
              const status = stockStatus(p);
              return (
                <TR key={p.id}>
                  <TD className="font-medium text-slate-900">{p.name}</TD>
                  <TD className="text-slate-400">{p.sku}</TD>
                  <TD className="text-right tabular-nums">{p.quantity}</TD>
                  <TD className="text-right tabular-nums text-slate-500">{p.reorder_level}</TD>
                  <TD>
                    <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={cn(
                          "h-full rounded-full",
                          status === "out-of-stock"
                            ? "bg-red-500"
                            : status === "low-stock"
                              ? "bg-amber-500"
                              : "bg-emerald-500"
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </TD>
                  <TD>
                    <StatusBadge status={status} />
                  </TD>
                </TR>
              );
            })}
          </TBody>
        </Table>

        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-sm text-slate-500">
          <span>{filtered.length} products</span>
          <Button variant="secondary" size="sm">
            <Layers className="h-4 w-4" />
            Export
          </Button>
        </div>
      </Card>
    </div>
  );
}
