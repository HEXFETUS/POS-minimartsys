import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import PageLoader from "@/components/shared/PageLoader";

export default function POSLayout() {
  return (
    <div className="h-screen overflow-hidden bg-slate-100">
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </div>
  );
}
