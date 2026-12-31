import { useMemo, useState } from "react";
import { Plus, Search, MoreHorizontal } from "lucide-react";
import CreateProjectModal from "../components/projects/CreateProjectModal";
import { useProjects } from "../context/ProjectContext"; // 1. Import your context hook

export default function Projects() {
  const { projects, loading, fetchProjects } = useProjects(); // 2. Pull live projects from context
  const [filter, setFilter] = useState("All Statuses");
  const [search, setSearch] = useState("");
  const [isCreateProjectOpen, setIsCreateProjectOpen] = useState(false);

  const handleCreateProject = async () => {
    // Re-fetch from backend so both Projects.jsx and Dashboard.jsx update immediately
    await fetchProjects();
    setIsCreateProjectOpen(false);
  };

  // 3. Filter over live `projects` instead of `seed` (included `projects` in dependency array)
  const filtered = useMemo(
    () =>
      projects.filter((p) => {
        const status = p.status || "In Progress";
        const name = p.name || "";
        return (
          (filter === "All Statuses" || status === filter) &&
          name.toLowerCase().includes(search.toLowerCase())
        );
      }),
    [projects, filter, search]
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">Workspace / Projects</p>

          <h1 className="mt-1 text-3xl font-bold text-slate-900">
            My Projects
          </h1>

          <p className="mt-2 text-slate-500">
            Track milestones, assign owners, and monitor delivery across{" "}
            {projects.length} active initiatives.
          </p>
        </div>

        <button
          className="flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
          onClick={() => setIsCreateProjectOpen(true)}
        >
          <Plus size={18} />
          Create Project
        </button>

        <CreateProjectModal
          open={isCreateProjectOpen}
          onClose={() => setIsCreateProjectOpen(false)}
          onCreate={handleCreateProject}
        />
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
            className="w-1/2 h-10 rounded-xl border-slate-200 bg-gray-200 pl-10 text-sm"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl border-slate-200 bg-white text-sm"
        >
          {[
            "All Statuses",
            "Draft",
            "Active",
            "Paused",
            "In-Progress",
            "Completed",
            "Closed",
          ].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          Loading projects...
        </div>
      ) : (
        <>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((p) => {
              const progress = p.progress ?? 0;
              const status = p.status || "In Progress";
              const ownerLabel =
                p.owner?.fullname ||
                p.createdBy?.fullname ||
                p.owner ||
                "Workspace Team";
              const formattedDue = p.deadline
                ? new Date(p.deadline).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                : "No deadline";

              return (
                <article
                  key={p._id || p.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
                        {ownerLabel}
                      </p>

                      <h2 className="mt-2 text-lg font-bold text-slate-900">
                        {p.title}
                      </h2>
                    </div>

                    <button className="text-slate-400">
                      <MoreHorizontal />
                    </button>
                  </div>

                  <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                    {p.description}
                  </p>

                  <span className="mt-4 inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                    {status}
                  </span>

                  <div className="mt-5 flex justify-between text-sm">
                    <b>{progress}%</b>

                    <span className="text-slate-500">
                      {p.tasksCount || `${p.members?.length || 0} members`}
                    </span>
                  </div>

                  <div className="mt-2 h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-indigo-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span>Due {formattedDue}</span>

                    <span className="font-semibold text-indigo-600">
                      Open project →
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
              No matching projects. Try clearing your filters.
            </div>
          )}
        </>
      )}
    </div>
  );
}
