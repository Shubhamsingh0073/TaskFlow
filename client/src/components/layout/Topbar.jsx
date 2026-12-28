import { Bell, Search } from "lucide-react";
import {useAuth} from "../../hooks/useAuth"

export default function Topbar() {
  const {user} = useAuth();
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-8">
      <div className="relative hidden w-full max-w-md sm:block">
        <Search
          className="absolute left-3 top-2.5 text-slate-600"
          size={18}
        />

        <input
          placeholder="Search anything..."
          className="w-full rounded-xl border-slate-400 bg-slate-200 py-2 pl-10 pr-4 text-sm focus:border-indigo-400 focus:ring-indigo-100"
        />
      </div>

      <div className="ml-auto flex items-center gap-4">
        <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 cursor-pointer">
          <Bell size={20} />
          <span className="absolute right-1 top-1 size-2 rounded-full bg-indigo-500" />
        </button>

        <button className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
            AM
          </span>

          <span className="hidden text-left sm:block cursor-pointer">
            <span className="block text-m font-semibold text-slate-800">
              {user?.name|| user?.fullname}
            </span>
            <span className="block text-xs text-slate-500">
              {user?.username||""}
            </span>
          </span>

          {/* <ChevronDown size={16} className="text-slate-400" /> */}
        </button>
      </div>
    </header>
  );
}