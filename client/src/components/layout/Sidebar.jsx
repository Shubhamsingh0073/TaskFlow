import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  CalendarDays,
  Users,
  ChartNoAxesCombined,
  Settings,
  Plus,
  UserCog,
  UserShield,
  Logs,
  MonitorCog,
  UserGroup,
} from "lucide-react";

const items = [
  ["Dashboard", "/dashboard", LayoutDashboard],
  ["Sprints", "/tasks", CheckSquare],
  ["Projects", "/projects", FolderKanban],
  ["Calendar", "/calendar", CalendarDays],
  ["Team", "/team", UserGroup],
  ["Analytics", "/reports", ChartNoAxesCombined],
  // ["Settings", "/settings", Settings],
];

const adminControls = [
  ["User Management", "/user-management", UserCog],
  ["Service Management", "/Service-management", CheckSquare],
  ["Roles & Permission", "/roles&permission", UserShield],
  ["Audit Logs", "/audit-logs", Logs],
  ["System Settings", "/system-settings", MonitorCog],
  // ["Reports", "/reports", ChartNoAxesCombined],
  // ["Settings", "/settings", Settings],
]

export default function Sidebar() {
  // const {logout}= useAuth();
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-[#0F172A] px-4 py-5 text-white lg:flex">
      <div className="mb-8 flex items-center gap-3 px-3">
        <div className="grid size-9 place-items-center rounded-xl bg-indigo-500 font-bold">
          T
        </div>
        <span className="text-xl font-bold tracking-tight">TaskFlow</span>
      </div>

      <div className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Workspace
      </div>

      <nav className="space-y-1">
        {items.map(([name, path, Icon]) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Icon size={18} />
            {name}
          </NavLink>
        ))}
      </nav>

      <div className="mb-3 px-3 mt-10 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Admin control
      </div>

      <nav className="space-y-1">
        {adminControls.map(([name, path, Icon]) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Icon size={18} />
            {name}
          </NavLink>
        ))}
      </nav>

      {/* <button className="mt-6 flex items-center gap-3 rounded-xl border border-slate-700 px-3 py-2.5 text-sm text-slate-300 hover:bg-slate-800">
        <Plus size={18} />
        Create New
      </button> */}
    </aside>
  );
}
