import { Fragment } from "react";
import { Plus, ShieldCheck, Check, Minus, Users } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/Table";
import { permissionModules, roles } from "@/lib/mock";

const roleNames = ["Admin", "Manager", "Cashier", "Staff"] as const;

export default function RolesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Roles & Permissions"
        description="Define what each role can access."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            New Role
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {roles.map((r) => (
          <Card key={r.id} className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{r.name}</h3>
                <p className="text-xs text-slate-400">{r.permissions} permissions</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-500">{r.description}</p>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
              <Users className="h-3.5 w-3.5" />
              {r.users} {r.users === 1 ? "user" : "users"}
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Permission Matrix</CardTitle>
        </CardHeader>
        <Table>
          <THead>
            <TR>
              <TH>Module / Permission</TH>
              {roleNames.map((r) => (
                <TH key={r} className="text-center">
                  {r}
                </TH>
              ))}
            </TR>
          </THead>
          <TBody>
            {permissionModules.map((mod) => (
              <Fragment key={mod.module}>
                <TR>
                  <TD colSpan={5} className="bg-slate-50/60 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {mod.module}
                  </TD>
                </TR>
                {mod.permissions.map((perm, pi) => (
                  <TR key={`${mod.module}-${perm}`}>
                    <TD className="pl-6 text-slate-700">{perm}</TD>
                    {roleNames.map((rn) => {
                      const allowed = mod.roles[rn][pi];
                      return (
                        <TD key={rn} className="text-center">
                          {allowed ? (
                            <Check className="mx-auto h-4 w-4 text-emerald-500" />
                          ) : (
                            <Minus className="mx-auto h-4 w-4 text-slate-300" />
                          )}
                        </TD>
                      );
                    })}
                  </TR>
                ))}
              </Fragment>
            ))}
          </TBody>
        </Table>
      </Card>
    </div>
  );
}
