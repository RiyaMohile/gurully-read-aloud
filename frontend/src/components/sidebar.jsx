import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, Mic, LogOut } from "lucide-react";

export default function Sidebar() {
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition
     ${
       isActive
         ? "bg-blue-600 text-white shadow"
         : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
     }`;

  const logout = () => {
    localStorage.removeItem("login");
    navigate("/");
  };

  return (
    <aside className="w-64 bg-white border-r min-h-screen px-3 py-6 fixed left-0 top-0 flex flex-col">
      
      {/* LOGO */}
      <div className="mb-8 px-4">
        <h1 className="text-2xl font-bold text-blue-600">
          Gurully
        </h1>
        <p className="text-xs text-gray-400">
          Student Practice Portal
        </p>
      </div>

      {/* NAV LINKS */}
      <nav className="space-y-1 flex-1">
        <NavLink to="/dashboard" className={linkClass}>
          <LayoutDashboard size={18} />
          Dashboard
        </NavLink>

        <NavLink to="/practice" className={linkClass}>
          <Mic size={18} />
          Practice
        </NavLink>
      </nav>

      {/* LOGOUT */}
      <div className="px-2">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
}
