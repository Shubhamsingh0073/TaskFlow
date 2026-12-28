import { useState } from "react";
import Modal from "../common/Modal";

const initial = {
  title: "",
  project: "",
  priority: "Medium",
  status: "To Do",
  deadline: "",
  assignee: "Alex Morgan",
  avatar: "https://i.pravatar.cc/100?img=12",
};
export default function CreateTaskModal({ open, onClose, onCreate, projects }) {
  const [form, setForm] = useState(initial);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    onCreate(form);
    setForm(initial);
  };
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create New Task"
      description="Assign work and set priority for your team."
    >
      <form onSubmit={submit} className="space-y-4 p-6">
        <label className="block text-sm font-medium text-slate-700">
          Task title
          <input
            required
            name="title"
            value={form.title}
            onChange={update}
            placeholder="e.g. Audit mobile navigation contrast"
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
          />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block text-sm font-medium text-slate-700">
            Project
            <select
              name="project"
              value={form.project || projects[0]?.name || ""}
              onChange={update}
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
            >
              {projects.map((p) => (
                <option key={p.id}>{p.name}</option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Priority
            <select
              name="priority"
              value={form.priority}
              onChange={update}
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </label>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <label className="block text-sm font-medium text-slate-700">
            Due date
            <input
              type="date"
              name="dueDate"
              value={form.deadline}
              onChange={update}
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Status
            <select
              name="status"
              value={form.status}
              onChange={update}
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
            >
              <option>Draft</option>
              <option>Active</option>
              <option>Paused</option>
              <option>In-preview</option>
              <option>Completed</option>
              <option>Closed</option>
            </select>
          </label>
        </div>
        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            Create Task
          </button>
        </div>
      </form>
    </Modal>
  );
}
