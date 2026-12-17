import { AlertCircle, CheckCircle2, Clock3, FolderKanban, TrendingDown, TrendingUp } from "lucide-react";

const icons = { folder: FolderKanban, clock: Clock3, check: CheckCircle2, alert: AlertCircle };
const tones = {
  indigo: "bg-indigo-50 text-indigo-600",
  blue: "bg-blue-50 text-blue-600",
  green: "bg-emerald-50 text-emerald-600",
  rose: "bg-rose-50 text-rose-600",
};

export default function StatCard({ title, value, caption, change, icon, tone }) {
  const Icon = icons[icon] || FolderKanban;
  const positive = !String(change).startsWith("-");
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div><p className="text-sm font-medium text-slate-500">{title}</p><p className="mt-1 text-xs text-slate-400">{caption}</p></div>
        <div className={`grid h-10 w-10 place-items-center rounded-xl ${tones[tone]}`}><Icon size={20}/></div>
      </div>
      <div className="mt-5 flex items-end justify-between"><p className="text-3xl font-bold tracking-tight text-slate-900">{value}</p><span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold ${positive ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>{positive ? <TrendingUp size={13}/> : <TrendingDown size={13}/>} {change}</span></div>
    </article>
  );
}
