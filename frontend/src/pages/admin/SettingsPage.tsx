import { useState } from "react";
import { Store, Receipt, Bell, CreditCard, Save } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input, Label, Select } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

function Toggle({
  label,
  description,
  defaultOn = false,
}: {
  label: string;
  description: string;
  defaultOn?: boolean;
}) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-medium text-slate-900">{label}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        className={cn(
          "relative h-6 w-11 rounded-full transition-colors",
          on ? "bg-brand-600" : "bg-slate-200"
        )}
        aria-pressed={on}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
            on ? "translate-x-5" : "translate-x-0.5"
          )}
        />
      </button>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Configure your store preferences."
        actions={
          <Button>
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Store className="h-4 w-4 text-brand-600" />
              <CardTitle>Store Profile</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="store-name">Store name</Label>
              <Input id="store-name" defaultValue="MiniMart Store" />
            </div>
            <div>
              <Label htmlFor="store-address">Address</Label>
              <Input id="store-address" defaultValue="123 Market St, Quezon City" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="currency">Currency</Label>
                <Select id="currency" defaultValue="PHP">
                  <option value="PHP">PHP (₱)</option>
                  <option value="USD">USD ($)</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="tax">Tax rate (%)</Label>
                <Input id="tax" type="number" defaultValue={12} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Receipt className="h-4 w-4 text-brand-600" />
              <CardTitle>Receipt</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100">
            <Toggle label="Print receipt automatically" description="Print after each completed sale" defaultOn />
            <Toggle label="Show store logo" description="Display logo on printed receipts" defaultOn />
            <Toggle label="Email receipt" description="Send a digital copy to customers" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-brand-600" />
              <CardTitle>Notifications</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100">
            <Toggle label="Low stock alerts" description="Notify when items hit reorder level" defaultOn />
            <Toggle label="Daily sales summary" description="Email a summary at end of day" defaultOn />
            <Toggle label="New order alerts" description="Notify on incoming purchase orders" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-brand-600" />
              <CardTitle>Payment Methods</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="divide-y divide-slate-100">
            <Toggle label="Cash" description="Accept cash payments" defaultOn />
            <Toggle label="Card" description="Accept credit/debit cards" defaultOn />
            <Toggle label="GCash" description="Accept GCash e-wallet" defaultOn />
            <Toggle label="Maya" description="Accept Maya e-wallet" />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
