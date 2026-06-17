import { useLocation } from "react-router-dom";
import { Bell, Menu, Search } from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import { currentUser } from "@/lib/mock";

const titleMap: Record<string, string> = {
  "/": "Dashboard",
  "/inventory/products": "Products",
  "/inventory/categories": "Categories",
  "/inventory/stock": "Stock Levels",
  "/inventory/movements": "Stock Movements",
  "/suppliers": "Suppliers",
  "/purchases/orders": "Purchase Orders",
  "/purchases/receiving": "Receiving",
  "/sales/transactions": "Sales Transactions",
  "/sales/returns": "Returns",
  "/customers": "Customers",
  "/reports/sales": "Sales Report",
  "/reports/inventory": "Inventory Report",
  "/reports/profit": "Profit Report",
  "/admin/users": "Users",
  "/admin/roles": "Roles & Permissions",
  "/admin/audit-logs": "Audit Logs",
  "/admin/settings": "Settings",
};

export default function Topbar() {
  const { pathname } = useLocation();
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const title = titleMap[pathname] ?? "MiniMart";

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={toggleSidebar}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
        aria-label="Toggle sidebar"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden sm:block">
        <p className="text-xs font-medium text-slate-400">MiniMart / {title}</p>
        <h2 className="text-sm font-semibold text-slate-900">{title}</h2>
      </div>

      <div className="relative ml-auto hidden md:block md:w-72">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          placeholder="Search anything..."
          className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
        />
      </div>

      <button
        className="relative ml-auto rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:ml-0"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
        <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-500 ring-2 ring-white" />
      </button>

      <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-900">{currentUser.name}</p>
          <p className="text-xs capitalize text-slate-400">{currentUser.role}</p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
          {currentUser.initials}
        </div>
      </div>
    </header>
  );
}
