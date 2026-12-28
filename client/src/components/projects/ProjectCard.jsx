import {
  CalendarDays,
  CheckCircle2,
  Layout,
  Megaphone,
  Server,
  Smartphone,
} from "lucide-react";

const icons = {
  layout: Layout,
  smartphone: Smartphone,
  megaphone: Megaphone,
  server: Server,
};
const colors = [
  "bg-indigo-50 text-indigo-600",
  "bg-sky-50 text-sky-600",
  "bg-emerald-50 text-emerald-600",
  "bg-amber-50 text-amber-600",
];

export default function ProjectCard({ project }) {
  const Icon = icons[project.icon] || Layout;
  return (
    <a
      href={`/projects/${project.id}`}
      className="group flex min-h-[230px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/50"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          <div
            className={`grid h-10 w-10 place-items-center rounded-xl ${colors[project.id % colors.length]}`}
          >
            <Icon size={20} />
          </div>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${project.status === "On Track" ? "bg-emerald-50 text-emerald-700" : "bg-indigo-50 text-indigo-700"}`}
          >
            {project.status}
          </span>
        </div>
        <h3 className="mt-4 font-bold text-slate-900 group-hover:text-indigo-700">
          {project.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">
          {project.description}
        </p>
      </div>
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-500">Progress</span>
          <span className="font-semibold text-slate-800">
            {project.progress}%
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all"
            style={{ width: `${project.progress}%` }}
          />
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 size={13} />
            {project.completed}/{project.total} tasks
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays size={13} />
            {project.dueDate}
          </span>
        </div>
      </div>
    </a>
  );
}
