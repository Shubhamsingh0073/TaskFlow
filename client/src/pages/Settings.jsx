
import { useState } from "react";
import {
  User,
  Bell,
  Shield,
  Building2,
  Camera,
  Save,
  Trash2,
} from "lucide-react";

const tabs = [
  { name: "Profile", icon: User },
  { name: "Workspace", icon: Building2 },
  { name: "Notifications", icon: Bell },
  { name: "Security", icon: Shield },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState("Profile");

  const [profile, setProfile] = useState({
    fullName: "Alex Morgan",
    jobTitle: "Product Lead",
    email: "alex@taskflow.io",
    timezone: "Pacific Time (UTC-08:00)",
  });

  const [notifications, setNotifications] = useState({
    assignments: true,
    reminders: true,
    weeklySummary: false,
  });

  const updateProfile = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const toggleNotification = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    alert("Settings saved locally. Backend integration is not connected yet.");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Workspace Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your profile, workspace preferences, notifications, and security.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="h-fit rounded-2xl border border-slate-200 bg-white p-3">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                    activeTab === tab.name
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={18} />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="space-y-6 lg:col-span-3">
          {activeTab === "Profile" && (
            <form
              onSubmit={handleSave}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  Profile Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update your personal details and how teammates see you.
                </p>
              </div>

              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-600">
                  AM
                </div>

                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  <Camera size={16} />
                  Change Photo
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Full Name
                  </label>
                  <input
                    name="fullName"
                    value={profile.fullName}
                    onChange={updateProfile}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Job Title
                  </label>
                  <input
                    name="jobTitle"
                    value={profile.jobTitle}
                    onChange={updateProfile}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={updateProfile}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Timezone
                  </label>
                  <select
                    name="timezone"
                    value={profile.timezone}
                    onChange={updateProfile}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                  >
                    <option>Pacific Time (UTC-08:00)</option>
                    <option>Eastern Time (UTC-05:00)</option>
                    <option>UTC (GMT+00:00)</option>
                    <option>India Standard Time (UTC+05:30)</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  <Save size={16} />
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {activeTab === "Workspace" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Workspace Preferences
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Configure your TaskFlow workspace.
              </p>

              <div className="mt-6">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Workspace Name
                </label>
                <input
                  defaultValue="TaskFlow Workspace"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
                />
              </div>

              <button
                onClick={() => alert("Workspace settings are not connected to the backend.")}
                className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white"
              >
                Save Workspace
              </button>
            </div>
          )}

          {activeTab === "Notifications" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Notification Preferences
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Choose which updates trigger email or in-app alerts.
              </p>

              <div className="mt-6 divide-y divide-slate-100">
                {[
                  {
                    key: "assignments",
                    title: "Task Assignments",
                    description: "Notify me when a teammate assigns a task to me.",
                  },
                  {
                    key: "reminders",
                    title: "Due Date Reminders",
                    description: "Send a digest 24 hours before a task deadline.",
                  },
                  {
                    key: "weeklySummary",
                    title: "Weekly Sprint Summary",
                    description: "Receive automated Monday morning progress reports.",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 py-5"
                  >
                    <div>
                      <h3 className="text-sm font-semibold text-slate-800">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleNotification(item.key)}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                        notifications[item.key]
                          ? "bg-indigo-600"
                          : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                          notifications[item.key]
                            ? "left-6"
                            : "left-1"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "Security" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-900">
                Security Settings
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage your password and account security.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Current Password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter current password"
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    New Password
                  </label>
                  <input
                    type="password"
                    placeholder="Enter new password"
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm"
                  />
                </div>

                <button
                  onClick={() => alert("Password change API is not connected yet.")}
                  className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white"
                >
                  Update Password
                </button>
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-red-200 bg-white p-6">
            <div className="flex items-start gap-3">
              <Trash2 className="mt-1 text-red-500" size={20} />
              <div>
                <h2 className="font-semibold text-red-600">Delete Workspace</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Permanently remove this workspace and all projects. This cannot
                  be undone.
                </p>
              </div>
            </div>

            <button
              onClick={() =>
                alert("Workspace deletion is not connected to the backend.")
              }
              className="mt-5 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
            >
              Delete Workspace
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
