import { NavLink } from "react-router-dom";
import { useUIStore } from "@/store/uiStore";
import { useLogout } from "@/hooks/useAuth";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Tag,
  Truck,
  ClipboardList,
  Users,
  BarChart3,
  Settings,
  FileText,
  DollarSign,
  ChevronLeft,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard", end: true },
  { to: "/pos", icon: ShoppingCart, label: "POS" },
  { to: "/inventory/products", icon: Package, label: "Products" },
  { to: "/inventory/categories", icon: Tag, label: "Categories" },
  { to: "/inventory/stock", icon: ClipboardList, label: "Stock Levels" },
  { to: "/suppliers", icon: Truck, label: "Suppliers" },
  { to: "/purchases/orders", icon: ClipboardList, label: "Purchase Orders" },
  { to: "/sales/transactions", icon: FileText, label: "Sales" },
  { to: "/sales/returns", icon: DollarSign, label: "Returns" },
  { to: "/customers", icon: Users, label: "Customers" },
  { to: "/reports/sales", icon: BarChart3, label: "Reports" },
  { to: "/admin/users", icon: Settings, label: "Admin" },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const logout = useLogout();

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r bg-white transition-all duration-300",
        sidebarOpen ? "w-64" : "w-16"
      )}
    >
      <div className="flex h-16 items-center justify-between border-b px-4">
        {sidebarOpen && (
          <span className="text-xl font-bold text-gray-900">MiniMart</span>
        )}
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
          aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          <ChevronLeft
            className={cn("h-5 w-5 transition-transform", !sidebarOpen && "rotate-180")}
          />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-700"
                  : "text-gray-700 hover:bg-gray-100"
              )
            }
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {sidebarOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="border-t p-2">
        <button
          onClick={() => logout.mutate()}
          disabled={logout.isPending}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50"
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {sidebarOpen && <span>{logout.isPending ? "Logging out..." : "Logout"}</span>}
        </button>
      </div>
    </aside>
  );
}
