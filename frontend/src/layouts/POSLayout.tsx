import { Outlet } from "react-router-dom";

export default function POSLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}