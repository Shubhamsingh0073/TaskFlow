import { useState } from "react";
import { CalendarDays, MoreHorizontal } from "lucide-react";

const tabs = ["All Tasks", "To Do", "In Progress", "Completed"];
const priorityStyle = { High: "bg-rose-50 text-rose-700", Medium: "bg-amber-50 text-amber-700", Low: "bg-sky-50 text-sky-700" };
const statusStyle = { "To Do": "bg-slate-100 text-slate-600", "In Progress": "bg-indigo-50 text-indigo-700", Done: "bg-emerald-50 text-emerald-700" };

export default function DashboardTasks({ tasks, activeTab, onTabChange }) {
  const [query, setQuery] = useState("");
  const visible = tasks.filter((task) => task.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="font-bold text-slate-900">Task Overview</h2><p className="mt-1 text-xs text-slate-500">Keep track of your team's latest work.</p></div>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tasks..." className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-indigo-300 focus:ring-4 focus:ring-indigo-50 sm:w-44"/>
      </div>
      <div className="flex gap-1 overflow-x-auto border-b border-slate-100 px-4 pt-2">{tabs.map((tab) => <button key={tab} onClick={() => onTabChange(tab)} className={`whitespace-nowrap border-b-2 px-3 py-2.5 text-xs font-semibold transition ${activeTab === tab ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-400 hover:text-slate-700"}`}>{tab}</button>)}</div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left">
          <thead className="bg-slate-50/80 text-[10px] font-bold uppercase tracking-wider text-slate-400"><tr><th className="px-5 py-3">Task</th><th className="px-4 py-3">Priority</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Due date</th><th className="px-4 py-3">Assignee</th><th className="px-3 py-3"></th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((task) => <tr key={task.id} className="transition hover:bg-slate-50/70"><td className="px-5 py-3.5"><p className="text-sm font-semibold text-slate-800">{task.title}</p><p className="mt-0.5 text-xs text-slate-400">{task.project}</p></td><td className="px-4 py-3.5"><span className={`rounded-md px-2 py-1 text-[11px] font-semibold ${priorityStyle[task.priority]}`}>{task.priority}</span></td><td className="px-4 py-3.5"><span className={`rounded-md px-2 py-1 text-[11px] font-semibold ${statusStyle[task.status]}`}>{task.status}</span></td><td className="px-4 py-3.5 text-xs text-slate-500"><span className="inline-flex items-center gap-1"><CalendarDays size={13}/>{task.dueDate}</span></td><td className="px-4 py-3.5"><div className="flex items-center gap-2"><img src={task.avatar} alt="" className="h-7 w-7 rounded-full object-cover"/><span className="text-xs text-slate-600">{task.assignee}</span></div></td><td className="px-3 py-3.5"><button aria-label={`More actions for ${task.title}`} className="rounded p-1 text-slate-400 hover:bg-slate-100"><MoreHorizontal size={17}/></button></td></tr>)}
            {visible.length === 0 && <tr><td colSpan="6" className="px-5 py-10 text-center text-sm text-slate-400">No tasks match your search.</td></tr>}
          </tbody>
        </table>
      </div>
      <div className="border-t border-slate-100 px-5 py-3"><a href="/tasks" className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">View all tasks →</a></div>
    </section>
  );
}
