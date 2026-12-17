import { Bell, Search, ChevronDown } from "lucide-react";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-8">
      <div className="relative hidden w-full max-w-md sm:block">
        <Search
          className="absolute left-3 top-2.5 text-slate-400"
          size={18}
        />

        <input
          placeholder="Search anything..."
          className="w-full rounded-xl border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm focus:border-indigo-400 focus:ring-indigo-100"
        />
      </div>

      <div className="ml-auto flex items-center gap-4">
        <button className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100">
          <Bell size={20} />
          <span className="absolute right-1 top-1 size-2 rounded-full bg-indigo-500" />
        </button>

        <button className="flex items-center gap-2">
          <span className="grid size-9 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
            AM
          </span>

          <span className="hidden text-left sm:block">
            <span className="block text-sm font-semibold text-slate-800">
              Alex Morgan
            </span>
            <span className="block text-xs text-slate-500">
              Product Lead
            </span>
          </span>

          <ChevronDown size={16} className="text-slate-400" />
        </button>
      </div>
    </header>
  );
}