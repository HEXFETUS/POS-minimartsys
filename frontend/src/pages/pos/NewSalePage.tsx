import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Minus,
  ShoppingCart,
  X,
  ArrowLeft,
  Wallet,
  CreditCard,
  Smartphone,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { products, posCategories, type MockProduct } from "@/lib/mock";
import { formatCurrency } from "@/utils/format";
import { cn } from "@/lib/utils";

interface Line {
  product: MockProduct;
  qty: number;
}

const payments = [
  { id: "cash", label: "Cash", icon: Wallet },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "gcash", label: "GCash", icon: Smartphone },
  { id: "maya", label: "Maya", icon: Smartphone },
];

export default function NewSalePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [lines, setLines] = useState<Line[]>([]);
  const [payment, setPayment] = useState("cash");

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const matchesSearch =
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.sku.toLowerCase().includes(search.toLowerCase());
        const matchesCat = category === "All" || p.category === category;
        return matchesSearch && matchesCat && p.quantity > 0;
      }),
    [search, category]
  );

  function addProduct(product: MockProduct) {
    setLines((prev) => {
      const found = prev.find((l) => l.product.id === product.id);
      if (found) {
        return prev.map((l) =>
          l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  }

  function changeQty(id: string, delta: number) {
    setLines((prev) =>
      prev
        .map((l) => (l.product.id === id ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  }

  function removeLine(id: string) {
    setLines((prev) => prev.filter((l) => l.product.id !== id));
  }

  const subtotal = lines.reduce((s, l) => s + l.product.selling_price * l.qty, 0);
  const tax = subtotal * 0.12;
  const total = subtotal + tax;
  const itemCount = lines.reduce((s, l) => s + l.qty, 0);

  return (
    <div className="flex h-screen flex-col lg:flex-row">
      {/* Catalog */}
      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-6">
        <div className="mb-4 flex items-center gap-3">
          <Link
            to="/"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
            aria-label="Back to dashboard"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search or scan products..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {posCategories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                category === c
                  ? "bg-brand-600 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100"
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 auto-rows-min grid-cols-2 gap-3 overflow-y-auto pb-4 sm:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <button
              key={p.id}
              onClick={() => addProduct(p)}
              className="group flex flex-col rounded-xl border border-slate-200 bg-white p-3 text-left transition-all hover:border-brand-300 hover:shadow-md"
            >
              <div className="mb-3 flex aspect-square items-center justify-center rounded-lg bg-slate-100 text-slate-300 group-hover:bg-brand-50 group-hover:text-brand-400">
                <Package className="h-8 w-8" />
              </div>
              <p className="line-clamp-2 text-sm font-medium text-slate-900">{p.name}</p>
              <p className="mt-0.5 text-xs text-slate-400">{p.quantity} in stock</p>
              <p className="mt-1.5 font-semibold text-brand-700">
                {formatCurrency(p.selling_price)}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="flex w-full flex-col border-t border-slate-200 bg-white lg:w-[400px] lg:border-l lg:border-t-0">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5 text-brand-600" />
            <h2 className="font-semibold text-slate-900">Current Sale</h2>
          </div>
          {lines.length > 0 && (
            <button
              onClick={() => setLines([])}
              className="text-xs font-medium text-red-500 hover:text-red-600"
            >
              Clear all
            </button>
          )}
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-slate-400">
              <ShoppingCart className="h-10 w-10" />
              <p className="text-sm font-medium">Cart is empty</p>
              <p className="text-xs">Tap a product to add it to the sale.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {lines.map((l) => (
                <div
                  key={l.product.id}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 p-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {l.product.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {formatCurrency(l.product.selling_price)} each
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => changeQty(l.product.id, -1)}
                      className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50"
                      aria-label="Decrease"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium tabular-nums">
                      {l.qty}
                    </span>
                    <button
                      onClick={() => changeQty(l.product.id, 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-500 hover:bg-slate-50"
                      aria-label="Increase"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="w-20 text-right text-sm font-semibold tabular-nums text-slate-900">
                    {formatCurrency(l.product.selling_price * l.qty)}
                  </div>
                  <button
                    onClick={() => removeLine(l.product.id)}
                    className="text-slate-300 hover:text-red-500"
                    aria-label="Remove"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="border-t border-slate-100 p-5">
          <div className="mb-3 grid grid-cols-4 gap-2">
            {payments.map((p) => (
              <button
                key={p.id}
                onClick={() => setPayment(p.id)}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-lg border py-2 text-xs font-medium transition-colors",
                  payment === p.id
                    ? "border-brand-300 bg-brand-50 text-brand-700"
                    : "border-slate-200 text-slate-500 hover:bg-slate-50"
                )}
              >
                <p.icon className="h-4 w-4" />
                {p.label}
              </button>
            ))}
          </div>

          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>VAT (12%)</span>
              <span className="tabular-nums">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-2 text-base font-bold text-slate-900">
              <span>Total</span>
              <span className="tabular-nums">{formatCurrency(total)}</span>
            </div>
          </div>

          <Button
            size="lg"
            className="mt-4 w-full"
            disabled={lines.length === 0}
            onClick={() => navigate("/pos/receipt/INV-002042")}
          >
            Charge {itemCount > 0 && formatCurrency(total)}
          </Button>
        </div>
      </div>
    </div>
  );
}
