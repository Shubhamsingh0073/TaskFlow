import { useState, useRef, useEffect } from "react";
import { Bell, Search, ChevronDown, LogOut, ShieldUser } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { Link } from "react-router-dom";


export default function Topbar() {
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
        <button
          type="button"
          className="relative cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-slate-100"
        >
          <Bell size={20} />
          <span className="absolute right-1 top-1 size-2 rounded-full bg-indigo-500" />
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-haspopup="true"
            className="flex cursor-pointer items-center gap-2 rounded-xl p-1.5 transition-colors hover:bg-slate-100"
          >
            <span className="grid size-9 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
              AM
            </span>

            <span className="hidden text-left sm:block">
              <span className="block text-sm font-semibold text-slate-800">
                {user?.name || user?.fullname}
              </span>
              <span className="block text-s text-slate-500">
                {user?.role || ""}
              </span>
            </span>

            <ChevronDown
              size={16}
              className={`text-slate-400 transition-transform duration-200 ease-out ${
                isMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Animated Dropdown Menu */}
          <div
            role="menu"
            aria-hidden={!isMenuOpen}
            className={`absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg transition-all duration-200 ease-out ${
              isMenuOpen
                ? "visible translate-y-0 scale-100 opacity-100"
                : "invisible -translate-y-2 scale-95 opacity-0 pointer-events-none"
            }`}
          >
            <div className="border-b border-slate-100 px-4 py-2.5 sm:hidden">
              <p className="text-sm font-semibold text-slate-800">
                {user?.name || user?.fullname}
              </p>
              <p className="truncate text-xs text-slate-500">
                {user?.username || ""}
              </p>
            </div>

            {/* <button
              type="button"
              role="menuitem"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-slate-50"
            >
              <User size={16} className="text-slate-400" />
              Profile
            </button> */}

            <Link
              to="/settings"
              role="menuitem"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-slate-50"
            >
              <ShieldUser size={16} className="text-slate-400" />
              My Account
            </Link>

            <div className="my-1 border-t border-slate-100" />

            <button
              type="button"
              role="menuitem"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => {
                setIsMenuOpen(false);
                logout?.();
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-sm text-red-600 transition-colors hover:bg-red-50"
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </div>
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-haspopup="true"
            className="flex cursor-pointer items-center gap-2 rounded-xl p-1.5 transition-colors hover:bg-slate-100"
          >
            <span className="grid size-9 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
              AM
            </span>

            <span className="hidden text-left sm:block">
              <span className="block text-sm font-semibold text-slate-800">
                {user?.name || user?.fullname}
              </span>
              <span className="block text-s text-slate-500">
                {user?.role || ""}
              </span>
            </span>

            <ChevronDown
              size={16}
              className={`text-slate-400 transition-transform duration-200 ease-out ${
                isMenuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Animated Dropdown Menu */}
          <div
            role="menu"
            aria-hidden={!isMenuOpen}
            className={`absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg transition-all duration-200 ease-out ${
              isMenuOpen
                ? "visible translate-y-0 scale-100 opacity-100"
                : "invisible -translate-y-2 scale-95 opacity-0 pointer-events-none"
            }`}
          >
            <div className="border-b border-slate-100 px-4 py-2.5 sm:hidden">
              <p className="text-sm font-semibold text-slate-800">
                {user?.name || user?.fullname}
              </p>
              <p className="truncate text-xs text-slate-500">
                {user?.username || ""}
              </p>
            </div>

            {/* <button
              type="button"
              role="menuitem"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-slate-50"
            >
              <User size={16} className="text-slate-400" />
              Profile
            </button> */}

            <Link
              to="/settings"
              role="menuitem"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-slate-50"
            >
              <ShieldUser size={16} className="text-slate-400" />
              My Account
            </Link>

            <div className="my-1 border-t border-slate-100" />

            <button
              type="button"
              role="menuitem"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => {
                setIsMenuOpen(false);
                logout?.();
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-sm text-red-600 transition-colors hover:bg-red-50"
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
