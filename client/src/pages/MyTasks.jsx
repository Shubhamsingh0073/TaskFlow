import { useState } from "react";
import { CalendarDays, Search } from "lucide-react";

const initial = [
  {
    name: "Implement offline sync conflict resolver",
    project: "Mobile Application",
    desc: "Handle optimistic local edits and server timestamp reconciliation for iOS/Android.",
    priority: "Medium",
    status: "To Do",
    due: "Dec 21, 2026",
  },
  {
    name: "Finalize pricing table tiers",
    project: "Website Redesign",
    desc: "Verify annual billing discount copy and enterprise CTA routing.",
    priority: "High",
    status: "In Progress",
    due: "Dec 18, 2026",
  },
  {
    name: "Configure webhook retry queue",
    project: "API Development",
    desc: "Add exponential backoff with dead-letter alerting for failed 5xx deliveries.",
    priority: "High",
    status: "To Do",
    due: "Dec 19, 2026",
  },
  {
    name: "Approve Q1 launch email sequence",
    project: "Marketing Campaign",
    desc: "Final copy sign-off for 4-part onboarding drip.",
    priority: "Low",
    status: "Done",
    due: "Dec 15, 2026",
  },
];

export default function MyTasks() {
  const [tasks, setTasks] = useState(initial);
  const [priority, setPriority] = useState("All Priorities");
  const [status, setStatus] = useState("All Statuses");
  const [search, setSearch] = useState("");

  const list = tasks.filter(
    (t) =>
      (priority === "All Priorities" || t.priority === priority) &&
      (status === "All Statuses" || t.status === status) &&
      t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm text-slate-500">
          Workspace / My Tasks
        </p>

        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          My Tasks
        </h1>

        <p className="mt-2 text-slate-500">
          Manage assigned deliverables, update statuses, and stay
          ahead of deadlines.
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        <div className="relative min-w-52 flex-1">
          <Search
            size={18}
            className="absolute left-3 top-2.5 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="w-1/2 h-10 rounded-xl border-slate-200 bg-gray-200 pl-10 text-sm"
          />
        </div>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="rounded-xl border-slate-200 bg-white text-sm"
        >
          {["All Priorities", "High", "Medium", "Low"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border-slate-200 bg-white text-sm"
        >
          {["All Statuses", "To Do", "In Progress", "Done"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>

      <div className="space-y-3">
        {list.map((task) => (
          <article
            key={task.name}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5"
          >
            <div className="flex min-w-0 gap-4">
              <button
                onClick={() =>
                  setTasks((old) =>
                    old.map((t) =>
                      t.name === task.name
                        ? {
                            ...t,
                            status:
                              t.status === "Done" ? "To Do" : "Done",
                          }
                        : t
                    )
                  )
                }
                className={`mt-1 size-5 shrink-0 rounded-full border-2 ${
                  task.status === "Done"
                    ? "border-emerald-500 bg-emerald-500"
                    : "border-slate-300"
                }`}
              />

              <div>
                <h2
                  className={`font-semibold ${
                    task.status === "Done"
                      ? "text-slate-400 line-through"
                      : "text-slate-900"
                  }`}
                >
                  {task.name}
                </h2>

                <p className="mt-1 text-xs font-semibold text-indigo-600">
                  {task.project}
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  {task.desc}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="rounded-full bg-slate-100 px-3 py-1.5 font-semibold text-slate-600">
                {task.priority}
              </span>

              <select
                value={task.status}
                onChange={(e) =>
                  setTasks((old) =>
                    old.map((t) =>
                      t.name === task.name
                        ? { ...t, status: e.target.value }
                        : t
                    )
                  )
                }
                className="rounded-lg border-slate-200 text-xs"
              >
                {["To Do", "In Progress", "Done"].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>

              <span className="flex items-center gap-1 text-slate-500">
                <CalendarDays size={14} />
                {task.due}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}