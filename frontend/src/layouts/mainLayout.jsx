import Sidebar from "../components/sidebar";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 flex-1 bg-slate-100 min-h-screen p-6">
        <Outlet />
      </main>
    </div>
  );
}
