import { Plus, Pencil, Trash2, Tags } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { categories } from "@/lib/mock";

export default function CategoriesPage() {
  return (
    <div>
      <PageHeader
        title="Categories"
        description="Organize products into categories."
        actions={
          <Button>
            <Plus className="h-4 w-4" />
            Add Category
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <Card key={c.id} className="group transition-shadow hover:shadow-md">
            <CardContent className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Tags className="h-5 w-5" />
                </div>
                <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <Button variant="ghost" size="icon" aria-label="Edit">
                    <Pencil className="h-4 w-4 text-slate-400" />
                  </Button>
                  <Button variant="ghost" size="icon" aria-label="Delete">
                    <Trash2 className="h-4 w-4 text-slate-400" />
                  </Button>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{c.name}</h3>
                <p className="mt-0.5 text-sm text-slate-500">{c.description}</p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-sm text-slate-500">
                  <span className="font-semibold text-slate-900">{c.products}</span> products
                </span>
                <StatusBadge status={c.status} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
