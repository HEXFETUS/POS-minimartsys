import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "@/layouts/AuthLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import POSLayout from "@/layouts/POSLayout";
import ProtectedRoute from "./ProtectedRoute";

// Lazy load pages
import LoginPage from "@/pages/auth/LoginPage";
import ForgotPasswordPage from "@/pages/auth/ForgotPasswordPage";
import DashboardPage from "@/pages/dashboard/DashboardPage";
import ProductsPage from "@/pages/inventory/ProductsPage";
import CategoriesPage from "@/pages/inventory/CategoriesPage";
import StockLevelsPage from "@/pages/inventory/StockLevelsPage";
import StockMovementPage from "@/pages/inventory/StockMovementPage";
import SupplierListPage from "@/pages/suppliers/SupplierListPage";
import PurchaseOrdersPage from "@/pages/purchases/PurchaseOrdersPage";
import ReceivingPage from "@/pages/purchases/ReceivingPage";
import NewSalePage from "@/pages/pos/NewSalePage";
import ReceiptPage from "@/pages/pos/ReceiptPage";
import TransactionsPage from "@/pages/sales/TransactionsPage";
import ReturnsPage from "@/pages/sales/ReturnsPage";
import CustomerListPage from "@/pages/customers/CustomerListPage";
import SalesReportPage from "@/pages/reports/SalesReportPage";
import InventoryReportPage from "@/pages/reports/InventoryReportPage";
import ProfitReportPage from "@/pages/reports/ProfitReportPage";
import UsersPage from "@/pages/admin/UsersPage";
import RolesPage from "@/pages/admin/RolesPage";
import AuditLogsPage from "@/pages/admin/AuditLogsPage";
import SettingsPage from "@/pages/admin/SettingsPage";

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