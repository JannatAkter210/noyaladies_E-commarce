import { Outlet } from "react-router-dom";
import Sidebar from "@/components/Sidebar";

export default function DashboardLayout() {
  return (
    <div className="flex flex-col gap-6 md:flex-row">
      <Sidebar />
      <section className="min-w-0 flex-1"><Outlet /></section>
    </div>
  );
}
