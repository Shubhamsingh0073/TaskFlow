
import {
  Download,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  Clock,
  Activity,
} from "lucide-react";

const stats = [
  {
    title: "Tasks Completed",
    value: "142",
    change: "+18.4%",
    positive: true,
    icon: CheckCircle2,
  },
  {
    title: "On-Time Delivery",
    value: "94%",
    change: "+3.1%",
    positive: true,
    icon: Clock,
  },
  {
    title: "Avg. Cycle Time",
    value: "2.4d",
    change: "-12%",
    positive: true,
    icon: Activity,
  },
  {
    title: "Sprint Velocity",
    value: "38",
    change: "+6 pts",
    positive: true,
    icon: TrendingUp,
  },
];

const weeklyData = [
  { week: "W45", completed: 65, created: 80 },
  { week: "W46", completed: 78, created: 95 },
  { week: "W47", completed: 58, created: 70 },
  { week: "W48", completed: 88, created: 75 },
  { week: "W49", completed: 72, created: 90 },
  { week: "W50", completed: 95, created: 85 },
];

const statusData = [
  { name: "Completed", percentage: 48, color: "bg-emerald-500" },
  { name: "In Progress", percentage: 31, color: "bg-indigo-500" },
  { name: "To Do", percentage: 16, color: "bg-slate-400" },
  { name: "Overdue", percentage: 5, color: "bg-rose-500" },
];

const projects = [
  {
    name: "Website Redesign",
    completed: "18 / 25",
    rate: "96%",
    hours: "124h",
    health: "In Progress",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Marketing Campaign",
    completed: "17 / 20",
    rate: "98%",
    hours: "86h",
    health: "On Track",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "API Development",
    completed: "8 / 20",
    rate: "78%",
    hours: "142h",
    health: "At Risk",
    color: "bg-rose-100 text-rose-700",
  },
];

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Analytics & Reports
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track sprint velocity, completion rates, and project delivery health.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm">
            <option>Last 30 Days</option>
            <option>This Quarter</option>
            <option>Year to Date</option>
          </select>

          <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700">
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.title}</p>
                <Icon size={20} className="text-indigo-500" />
              </div>

              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>

              <div className="mt-2 flex items-center gap-1 text-xs font-medium text-emerald-600">
                <TrendingUp size={14} />
                {stat.change}
                <span className="font-normal text-slate-400">
                  vs. previous period
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <h2 className="text-lg font-semibold text-slate-900">
            Weekly Task Completion
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Completed vs. newly created tasks over the last 6 weeks
          </p>

          <div className="mt-8 flex h-64 items-end justify-around gap-4 border-b border-slate-200 pb-2">
            {weeklyData.map((item) => (
              <div
                key={item.week}
                className="flex h-full flex-1 items-end justify-center gap-1"
              >
                <div
                  title={`Completed: ${item.completed}`}
                  className="w-5 rounded-t-md bg-indigo-500"
                  style={{ height: `${item.completed}%` }}
                />
                <div
                  title={`Created: ${item.created}`}
                  className="w-5 rounded-t-md bg-slate-200"
                  style={{ height: `${item.created}%` }}
                />
              </div>
            ))}
          </div>

          <div className="mt-4 flex justify-around text-xs text-slate-500">
            {weeklyData.map((item) => (
              <span key={item.week}>{item.week}</span>
            ))}
          </div>

          <div className="mt-5 flex justify-center gap-6 text-xs">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-indigo-500" />
              Completed
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-slate-200" />
              Created
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Status Distribution
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Current breakdown across 89 active tasks
          </p>

          <div className="mt-8 flex h-5 overflow-hidden rounded-full">
            {statusData.map((status) => (
              <div
                key={status.name}
                className={status.color}
                style={{ width: `${status.percentage}%` }}
              />
            ))}
          </div>

          <div className="mt-6 space-y-4">
            {statusData.map((status) => (
              <div
                key={status.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <span className={`h-3 w-3 rounded-full ${status.color}`} />
                  {status.name}
                </div>
                <span className="text-sm font-semibold text-slate-900">
                  {status.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="p-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Project Performance
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-4">Project</th>
                <th className="px-5 py-4">Tasks Completed</th>
                <th className="px-5 py-4">On-Time Rate</th>
                <th className="px-5 py-4">Hours Logged</th>
                <th className="px-5 py-4">Health</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {projects.map((project) => (
                <tr key={project.name} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {project.name}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {project.completed}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{project.rate}</td>
                  <td className="px-5 py-4 text-slate-600">{project.hours}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${project.color}`}
                    >
                      {project.health}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
