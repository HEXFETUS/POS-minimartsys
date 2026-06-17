import { useState } from "react";
import { LogIn, Pencil, Plus, Trash2, RotateCcw, ScrollText } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SearchInput from "@/components/shared/SearchInput";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { auditLogs } from "@/lib/mock";
import { formatDateTime } from "@/utils/format";

const actionConfig: Record<
  string,
  { icon: LucideIcon; tone: "info" | "success" | "warning" | "danger" | "neutral" }
> = {
  login: { icon: LogIn, tone: "info" },
  create: { icon: Plus, tone: "success" },
  update: { icon: Pencil, tone: "warning" },
  delete: { icon: Trash2, tone: "danger" },
  refund: { icon: RotateCcw, tone: "neutral" },
};

export default function AuditLogsPage() {
  const [search, setSearch] = useState("");
  const filtered = auditLogs.filter(
    (l) =>
      l.user.toLowerCase().includes(search.toLowerCase()) ||
      l.description.toLowerCase().includes(search.toLowerCase()) ||
      l.module.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader title="Audit Logs" description="A timeline of system activity." />

      <Card className="p-5">
        <div className="mb-5 max-w-xs">
          <SearchInput
            placeholder="Search activity..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <ol className="relative space-y-5 border-l border-slate-200 pl-6">
          {filtered.map((log) => {
            const cfg = actionConfig[log.action] ?? { icon: ScrollText, tone: "neutral" as const };
            const Icon = cfg.icon;
            return (
              <li key={log.id} className="relative">
                <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500">
                  <Icon className="h-3 w-3" />
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">{log.user}</span>
                  <Badge tone={cfg.tone}>
                    <span className="capitalize">{log.action}</span>
                  </Badge>
                  <Badge tone="neutral">{log.module}</Badge>
                  <span className="ml-auto text-xs text-slate-400">
                    {formatDateTime(log.date)}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-500">{log.description}</p>
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}
