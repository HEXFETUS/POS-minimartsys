import { useState } from "react";
import { Plus, Mail, Phone, MapPin, Pencil, Building2 } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SearchInput from "@/components/shared/SearchInput";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { suppliers } from "@/lib/mock";

export default function SupplierListPage() {
  const [search, setSearch] = useState("");
  const filtered = suppliers.filter(
    (s) =>
      s.company_name.toLowerCase().includes(search.toLowerCase()) ||
      s.supplier_code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Suppliers"
        description="Manage your vendors and supplier relationships."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Add Supplier
          </Button>
        }
      />

      <div className="mb-5 max-w-xs">
        <SearchInput
          placeholder="Search suppliers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((s) => (
          <Card key={s.id} className="group transition-shadow hover:shadow-md">
            <CardContent className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold leading-tight text-slate-900">
                      {s.company_name}
                    </h3>
                    <p className="text-xs text-slate-400">{s.supplier_code}</p>
                  </div>
                </div>
                <StatusBadge status={s.status} />
              </div>

              <div className="space-y-2 text-sm text-slate-600">
                <p className="flex items-center gap-2">
                  <span className="text-slate-400">Contact:</span>
                  <span className="font-medium text-slate-700">{s.contact_person}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-slate-400" />
                  {s.phone}
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-slate-400" />
                  <span className="truncate">{s.email}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {s.address}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-sm text-slate-500">
                  <span className="font-semibold text-slate-900">{s.products}</span> products
                  supplied
                </span>
                <Button variant="ghost" size="icon" aria-label="Edit supplier">
                  <Pencil className="h-4 w-4 text-slate-400" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
