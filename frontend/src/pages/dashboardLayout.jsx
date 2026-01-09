import Sidebar from "../components/sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar ALWAYS visible */}
      <Sidebar />

      {/* Right content area */}
      <div className="flex-1 relative">
        {children}
      </div>
    </div>
  );
}
