import { useMemo, useState } from "react";
import { Plus, Search, MoreHorizontal } from "lucide-react";

const seed = [
  {
    name: "Website Redesign",
    owner: "Marketing & Brand",
    desc: "Complete visual overhaul of the public marketing site and interactive pricing calculator.",
    status: "In Progress",
    progress: 72,
    tasks: "18/25",
    due: "Dec 22",
  },
  {
    name: "Mobile Application",
    owner: "Platform Core",
    desc: "Offline-first sync engine, biometric login, and real-time push notifications.",
    status: "In Progress",
    progress: 58,
    tasks: "14/24",
    due: "Jan 14",
  },
  {
    name: "Marketing Campaign",
    owner: "Growth Team",
    desc: "Q1 product launch assets, lifecycle email drips, and partner webinars.",
    status: "On Track",
    progress: 85,
    tasks: "17/20",
    due: "Dec 19",
  },
  {
    name: "API Development",
    owner: "Platform Core",
    desc: "GraphQL gateway v3 migration, webhook retries, and rate-limiting.",
    status: "At Risk",
    progress: 40,
    tasks: "8/20",
    due: "Dec 28",
  },
  {
    name: "Design System v2",
    owner: "Design Ops",
    desc: "Unified token architecture, Figma component kit, and accessibility audit.",
    status: "Completed",
    progress: 100,
    tasks: "32/32",
    due: "Dec 10",
  },
  {
    name: "Customer Portal",
    owner: "Enterprise",
    desc: "Self-serve billing invoices, SSO SAML setup, and audit log exports.",
    status: "On Track",
    progress: 64,
    tasks: "16/25",
    due: "Jan 20",
  },
];

export default function Projects() {
  const [filter, setFilter] = useState("All Statuses");
  const [search, setSearch] = useState("");

  const filtered = useMemo(
    () =>
      seed.filter(
        (p) =>
          (filter === "All Statuses" || p.status === filter) &&
          p.name.toLowerCase().includes(search.toLowerCase())
      ),
    [filter, search]
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">
            Workspace / Projects
          </p>

          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            My Projects
          </h1>

          <p className="mt-2 text-slate-500">
            Track milestones, assign owners, and monitor delivery across 6 active initiatives.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">
          <Plus size={18} />
          Create Project
        </button>
      </header>

      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-52 flex-1">
          <Search
            className="absolute left-3 top-2.5 text-slate-400"
            size={18}
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-xl border-slate-200 bg-white pl-10 text-sm"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border-slate-200 bg-white text-sm"
        >
          {[
            "All Statuses",
            "In Progress",
            "On Track",
            "At Risk",
            "Completed",
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((p) => (
          <article
            key={p.name}
            className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="flex justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                  {p.owner}
                </p>

                <h2 className="mt-2 text-lg font-bold text-slate-900">
                  {p.name}
                </h2>
              </div>

              <button className="text-slate-400">
                <MoreHorizontal />
              </button>
            </div>

            <p className="mt-3 min-h-12 text-sm leading-5 text-slate-500">
              {p.desc}
            </p>

            <span className="mt-4 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              {p.status}
            </span>

            <div className="mt-5 flex justify-between text-sm">
              <b>{p.progress}%</b>

              <span className="text-slate-500">
                {p.tasks} tasks
              </span>
            </div>

            <div className="mt-2 h-2 rounded-full bg-slate-100">
              <div
                className="h-2 rounded-full bg-indigo-500"
                style={{ width: `${p.progress}%` }}
              />
            </div>

            <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
              <span>Due {p.due}</span>

              <span className="font-semibold text-indigo-600">
                Open project →
              </span>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
          No matching projects. Try clearing your filters.
        </div>
      )}
    </div>
  );
}