import {  Link } from "react-router-dom";
import { Plus, ChevronRight } from "lucide-react";

const tasks = [
  [
    "Finalize pricing table tiers",
    "Include annual toggle & enterprise tier comparison",
    "High",
    "In Progress",
    "Dec 18",
  ],
  [
    "Optimize hero illustration",
    "Serve responsive WebP & preload critical fonts",
    "Medium",
    "To Do",
    "Dec 20",
  ],
  [
    "Homepage Hero Specs",
    "Typography scale and mobile breakpoint sign-off",
    "Low",
    "Done",
    "Dec 15",
  ],
];

export default function ProjectDetails() {
  // const { projectId } = useParams();

  return (
    <div className="space-y-6">
      <p className="flex items-center gap-2 text-sm text-slate-500">
        <Link to="/projects" className="hover:text-indigo-600">
          Projects
        </Link>

        <ChevronRight size={15} />

        Project Details
      </p>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            In Progress
          </span>

          <h1 className="mt-3 text-3xl font-bold text-slate-900">
            Website Redesign
          </h1>

          <p className="mt-2 max-w-3xl text-slate-500">
            Complete visual overhaul of the public marketing site,
            interactive pricing calculator, and customer case-study
            templates for the Q1 launch.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white">
          <Plus size={18} />
          Create Task
        </button>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Start Date", "Nov 04, 2026"],
          ["Due Date", "Dec 22, 2026"],
          ["Total Tasks", "25"],
          ["Completed", "18"],
        ].map(([a, b]) => (
          <div
            key={a}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm text-slate-500">{a}</p>

            <p className="mt-2 text-2xl font-bold text-slate-900">
              {b}
            </p>
          </div>
        ))}
      </section>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex justify-between">
          <h2 className="font-bold">Overall Progress</h2>

          <span className="font-bold text-indigo-600">72%</span>
        </div>

        <div className="mt-3 h-3 rounded-full bg-slate-100">
          <div className="h-3 w-[72%] rounded-full bg-indigo-500" />
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-bold">Project Tasks</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                {[
                  "Task",
                  "Priority",
                  "Status",
                  "Due Date",
                  "Assignee",
                ].map((x) => (
                  <th key={x} className="px-5 py-3">
                    {x}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {tasks.map(
                ([name, desc, priority, status, due]) => (
                  <tr
                    key={name}
                    className="border-t border-slate-100"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">
                        {name}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {desc}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      {priority}
                    </td>

                    <td className="px-5 py-4">
                      {status}
                    </td>

                    <td className="px-5 py-4">
                      {due}
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      Alex Morgan
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}