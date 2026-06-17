import { useState } from "react";
import { Plus, Pencil, Trash2, UserCog } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SearchInput from "@/components/shared/SearchInput";
import StatusBadge from "@/components/shared/StatusBadge";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { users } from "@/lib/mock";
import { formatDateTime } from "@/utils/format";

const roleTone: Record<string, "brand" | "info" | "success" | "neutral"> = {
  admin: "brand",
  manager: "info",
  cashier: "success",
  staff: "neutral",
};

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.employee_no.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Users"
        description="Manage staff accounts and access."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Add User
          </Button>
        }
      />

      <Card>
        <div className="border-b border-slate-100 p-4">
          <SearchInput
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
        </div>
        <Table>
          <THead>
            <TR>
              <TH>User</TH>
              <TH>Employee No.</TH>
              <TH>Role</TH>
              <TH>Status</TH>
              <TH>Last Active</TH>
              <TH className="text-right">Actions</TH>
            </TR>
          </THead>
          <TBody>
            {filtered.map((u) => (
              <TR key={u.id}>
                <TD>
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-xs font-semibold text-white">
                      {u.initials}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{u.name}</p>
                      <p className="text-xs text-slate-400">{u.email}</p>
                    </div>
                  </div>
                </TD>
                <TD className="text-slate-500">{u.employee_no}</TD>
                <TD>
                  <Badge tone={roleTone[u.role] ?? "neutral"}>
                    <UserCog className="h-3 w-3" />
                    <span className="capitalize">{u.role}</span>
                  </Badge>
                </TD>
                <TD>
                  <StatusBadge status={u.status} />
                </TD>
                <TD className="text-slate-400">{formatDateTime(u.last_active)}</TD>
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
