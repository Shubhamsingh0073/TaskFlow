
import { useState } from "react";
import { Plus, Search, Users, Activity, Gauge } from "lucide-react";

const members = [
  {
    name: "Alex Morgan",
    initials: "AM",
    role: "Product Lead",
    department: "Product",
    access: "Admin",
    workload: 82,
    tasks: 6,
    email: "alex@taskflow.io",
    color: "bg-indigo-100 text-indigo-700",
  },
  {
    name: "Maya Lin",
    initials: "ML",
    role: "Senior UX Designer",
    department: "Design",
    access: "Editor",
    workload: 75,
    tasks: 5,
    email: "maya@taskflow.io",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Liam Patel",
    initials: "LP",
    role: "Staff Engineer",
    department: "Engineering",
    access: "Admin",
    workload: 92,
    tasks: 8,
    email: "liam@taskflow.io",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Sofia Rossi",
    initials: "SR",
    role: "Growth Lead",
    department: "Growth",
    access: "Editor",
    workload: 64,
    tasks: 4,
    email: "sofia@taskflow.io",
    color: "bg-amber-100 text-amber-700",
  },
  {
    name: "Noah Kim",
    initials: "NK",
    role: "Backend Engineer",
    department: "Engineering",
    access: "Editor",
    workload: 70,
    tasks: 5,
    email: "noah@taskflow.io",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Elena Vance",
    initials: "EV",
    role: "Product Researcher",
    department: "Design",
    access: "Member",
    workload: 55,
    tasks: 3,
    email: "elena@taskflow.io",
    color: "bg-purple-100 text-purple-700",
  },
];

export default function Team() {
  const [department, setDepartment] = useState("All Departments");
  const [search, setSearch] = useState("");

  const filteredMembers = members.filter((member) => {
    const matchesDepartment =
      department === "All Departments" || member.department === department;

    const matchesSearch =
      member.name.toLowerCase().includes(search.toLowerCase()) ||
      member.email.toLowerCase().includes(search.toLowerCase());

    return matchesDepartment && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Team Members</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage workspace roles, workload capacity, and active collaborators.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700">
          <Plus size={18} />
          Invite Member
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          { label: "Total Members", value: "14", icon: Users },
          { label: "Active Today", value: "11", icon: Activity },
          { label: "Avg. Workload", value: "78%", icon: Gauge },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <Icon size={20} className="text-indigo-500" />
              </div>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full max-w-sm">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search team members..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
          >
            {[
              "All Departments",
              "Product",
              "Design",
              "Engineering",
              "Growth",
            ].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {filteredMembers.map((member) => (
            <div
              key={member.email}
              className="rounded-xl border border-slate-200 p-5 transition hover:border-indigo-200 hover:shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full font-semibold ${member.color}`}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {member.role} · {member.department}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{member.email}</p>
                  </div>
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {member.access}
                </span>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex justify-between text-xs">
                  <span className="text-slate-500">Sprint Capacity</span>
                  <span className="font-semibold text-slate-700">
                    {member.workload}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${
                      member.workload > 85 ? "bg-amber-500" : "bg-indigo-500"
                    }`}
                    style={{ width: `${member.workload}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  {member.tasks} active tasks
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
