import { useParams, useNavigate } from "react-router-dom";
import { CheckCircle2, Printer, Plus, Store } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatCurrency, formatDateTime } from "@/utils/format";

const receiptItems = [
  { name: "Coca-Cola 1.5L", qty: 2, price: 75 },
  { name: "Piattos Cheese 85g", qty: 3, price: 32 },
  { name: "555 Sardines 155g", qty: 4, price: 26 },
  { name: "Bear Brand Powder 320g", qty: 1, price: 175 },
];

export default function ReceiptPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const subtotal = receiptItems.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = subtotal * 0.12;
  const total = subtotal + tax;
  const cash = Math.ceil(total / 100) * 100;

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="mb-5 flex flex-col items-center gap-2 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Payment Successful</h1>
          <p className="text-sm text-slate-500">Transaction completed and recorded.</p>
        </div>

        {/* Receipt */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center border-b border-dashed border-slate-200 pb-4 text-center">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Store className="h-5 w-5" />
            </div>
            <p className="font-bold text-slate-900">MiniMart Store</p>
            <p className="text-xs text-slate-400">123 Market St, Quezon City</p>
            <p className="mt-1 text-xs text-slate-400">{formatDateTime(new Date())}</p>
          </div>

          <div className="border-b border-dashed border-slate-200 py-3 text-xs text-slate-500">
            <div className="flex justify-between">
              <span>Invoice</span>
              <span className="font-medium text-slate-700">{id}</span>
            </div>
            <div className="flex justify-between">
              <span>Cashier</span>
              <span className="font-medium text-slate-700">Paolo Reyes</span>
            </div>
          </div>

          <div className="space-y-2 border-b border-dashed border-slate-200 py-3">
            {receiptItems.map((i) => (
              <div key={i.name} className="flex justify-between text-sm">
                <div>
                  <p className="text-slate-700">{i.name}</p>
                  <p className="text-xs text-slate-400">
                    {i.qty} × {formatCurrency(i.price)}
                  </p>
                </div>
                <span className="font-medium tabular-nums text-slate-900">
                  {formatCurrency(i.price * i.qty)}
                </span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 py-3 text-sm">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>VAT (12%)</span>
              <span className="tabular-nums">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between text-base font-bold text-slate-900">
              <span>Total</span>
              <span className="tabular-nums">{formatCurrency(total)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Cash</span>
              <span className="tabular-nums">{formatCurrency(cash)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Change</span>
              <span className="tabular-nums">{formatCurrency(cash - total)}</span>
            </div>
          </div>

          <p className="border-t border-dashed border-slate-200 pt-4 text-center text-xs text-slate-400">
            Thank you for shopping with us!
          </p>
        </div>

        <div className="mt-5 flex gap-3">
          <Button variant="secondary" size="lg" className="flex-1" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Print
          </Button>
          <Button size="lg" className="flex-1" onClick={() => navigate("/pos")}>
            <Plus className="h-4 w-4" />
            New Sale
          </Button>
        </div>
      </div>
    </div>
  );
}
