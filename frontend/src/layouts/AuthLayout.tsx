import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { Store, TrendingUp, ShieldCheck, Boxes } from "lucide-react";
import PageLoader from "@/components/shared/PageLoader";

const highlights = [
  { icon: TrendingUp, label: "Real-time sales analytics" },
  { icon: Boxes, label: "Smart inventory tracking" },
  { icon: ShieldCheck, label: "Role-based access control" },
];

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Brand panel */}
      <div className="relative hidden w-1/2 overflow-hidden bg-brand-700 lg:flex lg:flex-col lg:justify-between">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #818cf8 0, transparent 45%), radial-gradient(circle at 80% 70%, #312e81 0, transparent 50%)",
          }}
        />
        <div className="relative p-10">
          <div className="flex items-center gap-3 text-white">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Store className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold">MiniMart</span>
          </div>
        </div>
        <div className="relative p-10 text-white">
          <h2 className="max-w-md text-3xl font-bold leading-tight">
            Run your store smarter, from one dashboard.
          </h2>
          <p className="mt-3 max-w-md text-brand-100">
            Point of sale, inventory, purchasing and reports — all in one modern
            workspace.
          </p>
          <div className="mt-8 space-y-3">
            {highlights.map((h) => (
              <div key={h.label} className="flex items-center gap-3 text-brand-50">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/15">
                  <h.icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative p-10 text-xs text-brand-200">
          &copy; {new Date().getFullYear()} MiniMart System. All rights reserved.
        </div>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Store className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold text-slate-900">MiniMart</span>
          </div>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
