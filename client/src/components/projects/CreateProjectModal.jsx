import { useState } from "react";
import Modal from "../common/Modal";
import axios from "axios";
import Cookies from "js-cookie";

const baseURL = import.meta.env.VITE_API_URL

const initial = {
  title: "",
  description: "",
  deadline: "",
  status: "draft",
  teammates:[]
};
export default function CreateProjectModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState(initial);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async(e) => {
    e.preventDefault();
    try {
      const token = Cookies.get("accessToken")
      const { data } = await axios.post(`${baseURL}projects/create-project`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      onCreate(data.data ?? form);
      setForm(initial);
    } catch (error) {
      console.error("Failed to create project:", error.response?.data ?? error);
    }
  };
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create New Project"
      description="Organize tasks, milestones, and team members in one place."
    >
      <form onSubmit={submit} className="space-y-4 p-6">
        <label className="block text-sm font-medium text-slate-700">
          Project name
          <input
            required
            name="title"
            value={form.title}
            onChange={update}
            placeholder="e.g. Q1 Analytics Dashboard"
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Description
          <textarea
            required
            name="description"
            value={form.description}
            onChange={update}
            rows="3"
            placeholder="Brief summary of project goals..."
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
          />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block text-sm font-medium text-slate-700">
            Deadline
            <input
            required
              type="date"
              name="deadline"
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
              <option value="draft">Draft</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="in-preview">In-preview</option>
              <option value="completed">Completed</option>
              <option value="closed">Closed</option>
            </select>
          </label>
        </div>
          <label className="block text-sm font-medium text-slate-700">
          Teammates
          <input
            name="teammates"
            value={form.teammates}
            onChange={update}
            placeholder="Search for teammates by email || e.g. user@gmail.com"
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
          />
        </label>
        <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            Create Project
          </button>
        </div>
      </form>
    </Modal>
  );
}



