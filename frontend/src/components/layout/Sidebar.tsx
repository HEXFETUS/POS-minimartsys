import { NavLink } from "react-router-dom";
import { useUIStore } from "@/store/uiStore";
import { useLogout } from "@/hooks/useAuth";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Tags,
  Layers,
  ArrowLeftRight,
  Truck,
  ClipboardList,
  PackageCheck,
  Receipt,
  RotateCcw,
  Users,
  TrendingUp,
  Boxes,
  PiggyBank,
  UserCog,
  ShieldCheck,
  ScrollText,
  Settings,
  LogOut,
  Store,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { currentUser } from "@/lib/mock";

interface NavItem {
  to: string;
  icon: LucideIcon;
  label: string;
  end?: boolean;
}

interface NavGroup {
  heading: string;
  items: NavItem[];
}

const groups: NavGroup[] = [
  {
    heading: "Overview",
    items: [
      { to: "/", icon: LayoutDashboard, label: "Dashboard", end: true },
      { to: "/pos", icon: ShoppingCart, label: "Point of Sale" },
    ],
  },
  {
    heading: "Inventory",
    items: [
      { to: "/inventory/products", icon: Package, label: "Products" },
      { to: "/inventory/categories", icon: Tags, label: "Categories" },
      { to: "/inventory/stock", icon: Layers, label: "Stock Levels" },
      { to: "/inventory/movements", icon: ArrowLeftRight, label: "Stock Movements" },
    ],
  },
  {
    heading: "Purchasing",
    items: [
      { to: "/suppliers", icon: Truck, label: "Suppliers" },
      { to: "/purchases/orders", icon: ClipboardList, label: "Purchase Orders" },
      { to: "/purchases/receiving", icon: PackageCheck, label: "Receiving" },
    ],
  },
  {
    heading: "Sales",
    items: [
      { to: "/sales/transactions", icon: Receipt, label: "Transactions" },
      { to: "/sales/returns", icon: RotateCcw, label: "Returns" },
      { to: "/customers", icon: Users, label: "Customers" },
    ],
  },
  {
    heading: "Reports",
    items: [
      { to: "/reports/sales", icon: TrendingUp, label: "Sales Report" },
      { to: "/reports/inventory", icon: Boxes, label: "Inventory Report" },
      { to: "/reports/profit", icon: PiggyBank, label: "Profit Report" },
    ],
  },
  {
    heading: "Administration",
    items: [
      { to: "/admin/users", icon: UserCog, label: "Users" },
      { to: "/admin/roles", icon: ShieldCheck, label: "Roles" },
      { to: "/admin/audit-logs", icon: ScrollText, label: "Audit Logs" },
      { to: "/admin/settings", icon: Settings, label: "Settings" },
    ],
  },
];

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useUIStore();
  const logout = useLogout();

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:static lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Store className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-slate-900">MiniMart</p>
              <p className="text-[11px] text-slate-400">POS &amp; Inventory</p>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {groups.map((group) => (
            <div key={group.heading}>
              <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {group.heading}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-brand-50 text-brand-700"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <item.icon
                          className={cn(
                            "h-[18px] w-[18px] flex-shrink-0",
                            isActive
                              ? "text-brand-600"
                              : "text-slate-400 group-hover:text-slate-600"
                          )}
                        />
                        <span>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-3">
          <div className="mb-2 flex items-center gap-3 rounded-lg px-2 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
              {currentUser.initials}
            </div>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-semibold text-slate-900">
                {currentUser.name}
              </p>
              <p className="truncate text-xs capitalize text-slate-400">
                {currentUser.role}
              </p>
            </div>
          </div>
          <button
            onClick={() => logout.mutate()}
            disabled={logout.isPending}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
          >
            <LogOut className="h-[18px] w-[18px]" />
            <span>{logout.isPending ? "Logging out..." : "Logout"}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
