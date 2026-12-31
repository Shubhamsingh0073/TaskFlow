import { FolderPlus, Clock3, CheckCircle2, AlertTriangle,Plus } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useProjects } from "../context/ProjectContext"; // 1. Import your context hook
// import CreateProjectModal from "../components/projects/CreateProjectModal";
import CreateProjectModal from "../components/workspace/CreateWorkspaceModal";
import { useState } from "react";

const tasks = [
  [
    "Finalize pricing table tiers",
    "Website Redesign",
    "High",
    "In Progress",
    "Dec 18",
  ],
  [
    "Configure webhook retry queue",
    "API Development",
    "High",
    "To Do",
    "Dec 19",
  ],
  [
    "Implement offline sync conflict resolver",
    "Mobile Application",
    "Medium",
    "In Progress",
    "Dec 21",
  ],
  [
    "Approve Q1 launch email sequence",
    "Marketing Campaign",
    "Low",
    "Done",
    "Dec 15",
  ],
];

const pill = {
  "In Progress": "bg-indigo-50 text-indigo-700",
  "On Track": "bg-emerald-50 text-emerald-700",
  "At Risk": "bg-rose-50 text-rose-700",
  Done: "bg-emerald-50 text-emerald-700",
  Completed: "bg-emerald-50 text-emerald-700",
  "To Do": "bg-slate-100 text-slate-600",
  Pending: "bg-slate-100 text-slate-600",
};

export default function Dashboard() {
  const [isCreateProjectOpen,setIsCreateProjectOpen]=useState(false)
  const { user } = useAuth();
  // 2. Pull live projects and loading state from ProjectContext
  const { projects, loading } = useProjects();

  const handleCreateWorkspace = () => {
    setIsCreateProjectOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Welcome back, {user?.fullname} !!
            <span className="text-indigo-500"> ✦</span>
          </h1>

          <p className="mt-2 text-slate-500">
            Here's what's happening with your workspace today.
          </p>
        </div>
        <button
                  className="flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white"
                  onClick={() => setIsCreateProjectOpen(true)}
                >
                  <Plus size={18} />
                  Create new Workspace
                </button>
        
                <CreateProjectModal
                  open={isCreateProjectOpen}
                  onClose={() => setIsCreateProjectOpen(false)}
                  onCreate={handleCreateWorkspace}
                />
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          // Connected Total Projects dynamically to projects.length
          ["Total Projects", projects.length, "+8.3%", FolderPlus],
          ["Active Tasks", "24", "+12.5%", Clock3],
          ["Completed Tasks", "48", "+18.2%", CheckCircle2],
          ["Overdue Tasks", "3", "-25.0%", AlertTriangle],
        ].map(([title, value, change, Icon]) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{title}</p>

              <Icon size={19} className="text-indigo-500" />
            </div>

            <div className="mt-3 flex items-end justify-between">
              <p className="text-3xl font-bold text-slate-900">{value}</p>

              <span className="text-xs font-semibold text-emerald-600">
                {change}
              </span>
            </div>

            <p className="mt-1 text-xs text-slate-400">Workspace overview</p>
          </div>
        ))}
      </section>

      {/* Project Progress */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Project Progress</h2>

          <a href="/projects" className="text-sm font-semibold text-indigo-600">
            View all projects ↗
          </a>
        </div>

        {loading ? (
          <p className="text-sm text-slate-500">Loading projects...</p>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
            No projects found. Create your first project to get started!
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {/* 3. Map over API objects (limited to 4 cards on dashboard) */}
            {projects.slice(0, 4).map((project) => {
              const progress = project.progress ?? 0;
              const status = project.status || "In Progress";
              const formattedDue = project.deadline
                ? new Date(project.deadline).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                : "No deadline";

              return (
                <article
                  key={project._id || project.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="flex justify-between gap-2">
                    <h3 className="font-semibold text-slate-900">
                      {project.title}
                    </h3>

                    <span
                      className={`h-fit shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        pill[status] || "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {status}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">
                    {project.description}
                  </p>

                  <div className="mt-5 flex justify-between text-sm">
                    <span className="font-semibold text-slate-800">
                      {progress}%
                    </span>

                    <span className="text-slate-500">
                      {project.tasksCount ||
                        `${project.members?.length || 0} members`}
                    </span>
                  </div>

                  <div className="mt-2 h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-indigo-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  <p className="mt-4 text-xs text-slate-500">
                    Due {formattedDue}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Tasks and Activity */}
      <section className="grid gap-6 xl:grid-cols-3">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white xl:col-span-2">
          <div className="border-b border-slate-100 p-5">
            <h2 className="font-bold text-slate-900">Task Overview</h2>

            <p className="mt-1 text-sm text-slate-500">
              Your team's latest deliverables
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  {["Task", "Project", "Priority", "Status", "Due Date"].map(
                    (x) => (
                      <th key={x} className="px-5 py-3 font-semibold">
                        {x}
                      </th>
                    ),
                  )}
                </tr>
              </thead>

              <tbody>
                {tasks.map(([title, project, priority, status, due]) => (
                  <tr key={title} className="border-t border-slate-100">
                    <td className="px-5 py-4 font-semibold text-slate-800">
                      {title}
                    </td>

                    <td className="px-5 py-4 text-slate-500">{project}</td>

                    <td className="px-5 py-4">{priority}</td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${pill[status]}`}
                      >
                        {status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-500">{due}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-bold text-slate-900">Recent Activity</h2>

          <div className="mt-5 space-y-5">
            {[
              "Maya Lin moved Homepage Hero Specs to Done",
              "Liam Patel commented on GraphQL Gateway v3",
              "Sofia Rossi uploaded 6 launch banners",
              "Alex Morgan created project Mobile Application",
            ].map((x, i) => (
              <div key={x} className="flex gap-3">
                <span className="mt-1 size-2 shrink-0 rounded-full bg-indigo-500" />

                <div>
                  <p className="text-sm leading-5 text-slate-700">{x}</p>

                  <p className="mt-1 text-xs text-slate-400">
                    {["12m ago", "45m ago", "2h ago", "Yesterday"][i]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
