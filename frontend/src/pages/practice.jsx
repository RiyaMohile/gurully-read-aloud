import { Outlet } from "react-router-dom";

export default function Practice() {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Practice</h1>

      <div className="mb-4 space-x-2">
        <button>Speaking</button>
        <button>Writing</button>
        <button>Reading</button>
        <button>Listening</button>
      </div>

      {/* 🔥 CHILD ROUTES RENDER HERE */}
      <Outlet />
    </div>
  );
}
