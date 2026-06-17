import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "@/layouts/AuthLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import POSLayout from "@/layouts/POSLayout";
import ProtectedRoute from "./ProtectedRoute";

// Lazy-loaded pages — each becomes its own chunk so heavy deps
// (e.g. recharts on dashboard/reports) only load when needed.
const LoginPage = lazy(() => import("@/pages/auth/LoginPage"));
const ForgotPasswordPage = lazy(() => import("@/pages/auth/ForgotPasswordPage"));
const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage"));
const ProductsPage = lazy(() => import("@/pages/inventory/ProductsPage"));
const CategoriesPage = lazy(() => import("@/pages/inventory/CategoriesPage"));
const StockLevelsPage = lazy(() => import("@/pages/inventory/StockLevelsPage"));
const StockMovementPage = lazy(() => import("@/pages/inventory/StockMovementPage"));
const SupplierListPage = lazy(() => import("@/pages/suppliers/SupplierListPage"));
const PurchaseOrdersPage = lazy(() => import("@/pages/purchases/PurchaseOrdersPage"));
const ReceivingPage = lazy(() => import("@/pages/purchases/ReceivingPage"));
const NewSalePage = lazy(() => import("@/pages/pos/NewSalePage"));
const ReceiptPage = lazy(() => import("@/pages/pos/ReceiptPage"));
const TransactionsPage = lazy(() => import("@/pages/sales/TransactionsPage"));
const ReturnsPage = lazy(() => import("@/pages/sales/ReturnsPage"));
const CustomerListPage = lazy(() => import("@/pages/customers/CustomerListPage"));
const SalesReportPage = lazy(() => import("@/pages/reports/SalesReportPage"));
const InventoryReportPage = lazy(() => import("@/pages/reports/InventoryReportPage"));
const ProfitReportPage = lazy(() => import("@/pages/reports/ProfitReportPage"));
const UsersPage = lazy(() => import("@/pages/admin/UsersPage"));
const RolesPage = lazy(() => import("@/pages/admin/RolesPage"));
const AuditLogsPage = lazy(() => import("@/pages/admin/AuditLogsPage"));
const SettingsPage = lazy(() => import("@/pages/admin/SettingsPage"));

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <AuthLayout />,
    children: [
      { index: true, element: <LoginPage /> },
      { path: "forgot-password", element: <ForgotPasswordPage /> },
    ],
  },
  {
    path: "/",
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { index: true, element: <DashboardPage /> },
          // Inventory
          { path: "inventory/products", element: <ProductsPage /> },
          { path: "inventory/categories", element: <CategoriesPage /> },
          { path: "inventory/stock", element: <StockLevelsPage /> },
          { path: "inventory/movements", element: <StockMovementPage /> },
          // Suppliers
          { path: "suppliers", element: <SupplierListPage /> },
          // Purchases
          { path: "purchases/orders", element: <PurchaseOrdersPage /> },
          { path: "purchases/receiving", element: <ReceivingPage /> },
          // Sales
          { path: "sales/transactions", element: <TransactionsPage /> },
          { path: "sales/returns", element: <ReturnsPage /> },
          // Customers
          { path: "customers", element: <CustomerListPage /> },
          // Reports
          { path: "reports/sales", element: <SalesReportPage /> },
          { path: "reports/inventory", element: <InventoryReportPage /> },
          { path: "reports/profit", element: <ProfitReportPage /> },
          // Admin
          { path: "admin/users", element: <UsersPage /> },
          { path: "admin/roles", element: <RolesPage /> },
          { path: "admin/audit-logs", element: <AuditLogsPage /> },
          { path: "admin/settings", element: <SettingsPage /> },
        ],
      },
      {
        path: "pos",
        element: <POSLayout />,
        children: [
          { index: true, element: <NewSalePage /> },
          { path: "receipt/:id", element: <ReceiptPage /> },
        ],
      },
    ],
  },
]);
