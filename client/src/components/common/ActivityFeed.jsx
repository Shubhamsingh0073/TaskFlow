export default function ActivityFeed({ activities }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between"><div><h2 className="font-bold text-slate-900">Recent Activity</h2><p className="mt-1 text-xs text-slate-500">Latest updates from your workspace.</p></div><span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500">Today</span></div>
      <ol className="mt-6 space-y-5">
        {activities.map((item) => <li key={item.id} className="flex gap-3"><img src={item.avatar} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover"/><div className="min-w-0"><p className="text-xs leading-5 text-slate-600"><span className="font-semibold text-slate-900">{item.name}</span> {item.action} <span className="font-semibold text-indigo-600">{item.target}</span></p><p className="mt-1 text-[10px] text-slate-400">{item.time} · {item.project}</p></div></li>)}
      </ol>
    </section>
  );
}
