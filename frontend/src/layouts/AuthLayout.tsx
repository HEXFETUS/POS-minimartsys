import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-6 p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            MiniMart
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Point of Sale & Inventory System
          </p>
        </div>
        <Outlet />
      </div>
    </div>
  );
}