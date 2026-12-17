
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  CalendarDays,
} from "lucide-react";

const events = [
  { day: 3, title: "Sprint Kickoff", color: "bg-indigo-100 text-indigo-700" },
  { day: 8, title: "iOS Beta Build", color: "bg-blue-100 text-blue-700" },
  { day: 10, title: "Design System v2", color: "bg-purple-100 text-purple-700" },
  { day: 15, title: "Hero Specs Done", color: "bg-emerald-100 text-emerald-700" },
  { day: 17, title: "Design Review", color: "bg-indigo-100 text-indigo-700" },
  { day: 18, title: "Pricing Tiers Due", color: "bg-amber-100 text-amber-700" },
  { day: 19, title: "Campaign Launch", color: "bg-rose-100 text-rose-700" },
  { day: 21, title: "Sync Resolver", color: "bg-blue-100 text-blue-700" },
  { day: 22, title: "Website Ship", color: "bg-emerald-100 text-emerald-700" },
  { day: 28, title: "API v3 Cutoff", color: "bg-purple-100 text-purple-700" },
];

const upcoming = [
  {
    date: "Today · 2:00 PM",
    title: "Website Redesign QA Sync",
    people: "Maya Lin, Alex Morgan",
    label: "Review",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    date: "Dec 18 · Due",
    title: "Finalize pricing table tiers",
    people: "Website Redesign",
    label: "High",
    color: "bg-amber-100 text-amber-700",
  },
  {
    date: "Dec 19 · Launch",
    title: "Q1 Marketing Campaign",
    people: "Sofia Rossi",
    label: "On Track",
    color: "bg-emerald-100 text-emerald-700",
  },
];

export default function Calendar() {
  const [month, setMonth] = useState(11);
  const [year, setYear] = useState(2026);
  const [view, setView] = useState("Month");

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const changeMonth = (direction) => {
    const date = new Date(year, month + direction, 1);
    setMonth(date.getMonth());
    setYear(date.getFullYear());
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Calendar</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your tasks, events, and project deadlines.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700">
          <Plus size={18} />
          Schedule Event
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                onClick={() => changeMonth(-1)}
                className="rounded-lg border p-2 hover:bg-slate-50"
              >
                <ChevronLeft size={18} />
              </button>

              <h2 className="text-lg font-semibold">
                {new Date(year, month).toLocaleString("en-US", {
                  month: "long",
                  year: "numeric",
                })}
              </h2>

              <button
                onClick={() => changeMonth(1)}
                className="rounded-lg border p-2 hover:bg-slate-50"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
              {["Month", "Week", "Agenda"].map((item) => (
                <button
                  key={item}
                  onClick={() => setView(item)}
                  className={`rounded-md px-3 py-1.5 text-sm ${
                    view === item
                      ? "bg-white text-indigo-600 shadow-sm"
                      : "text-slate-500"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-slate-200 pb-3 text-center text-xs font-semibold text-slate-500">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7">
            {Array.from({ length: firstDay }).map((_, index) => (
              <div
                key={`empty-${index}`}
                className="min-h-24 border-b border-r border-slate-100"
              />
            ))}

            {Array.from({ length: daysInMonth }, (_, index) => {
              const day = index + 1;
              const dayEvents = events.filter((event) => event.day === day);

              return (
                <div
                  key={day}
                  className="min-h-24 border-b border-r border-slate-100 p-2"
                >
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${
                      day === 17
                        ? "bg-indigo-600 font-semibold text-white"
                        : "text-slate-700"
                    }`}
                  >
                    {day}
                  </span>

                  {dayEvents.map((event) => (
                    <div
                      key={event.title}
                      className={`mt-1 truncate rounded px-1.5 py-1 text-[10px] font-medium ${event.color}`}
                    >
                      {event.title}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Upcoming</h2>
            <span className="text-sm text-slate-400">Next 7 days</span>
          </div>

          <div className="space-y-5">
            {upcoming.map((event) => (
              <div key={event.title} className="border-b pb-5 last:border-0">
                <p className="mb-2 text-xs font-medium text-slate-400">
                  {event.date}
                </p>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {event.title}
                  </h3>
                  <span
                    className={`rounded-full px-2 py-1 text-xs ${event.color}`}
                  >
                    {event.label}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">{event.people}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-indigo-600">
            <Clock size={16} />
            View all events
          </div>
        </div>
      </div>
    </div>
  );
}
