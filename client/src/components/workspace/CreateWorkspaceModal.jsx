import { useState } from "react";
import Modal from "../common/Modal";
import axios from "axios";
import Cookies from "js-cookie";

const baseURL = import.meta.env.VITE_API_URL

const initial = {
  name: "",
  slug: "",
  description: "",
  workspaceStatus: "public",
  teammates: "",
};
export default function CreateWorkspaceModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState(initial);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async(e) => {
    e.preventDefault();
    try {
      const token = Cookies.get("accessToken")
      const { data } = await axios.post(`${baseURL}workspace/create-workspace`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      onCreate(data.data ?? form);
      setForm(initial);
    } catch (error) {
      console.error("Failed to create Workspace:", error.response?.data ?? error);
    }
  };
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Create New workspace"
      description="Organize tasks, milestones, and team members in one place."
    >
      <form onSubmit={submit} className="space-y-4 p-6">
        <label className="block text-sm font-medium text-slate-700">
          Workspace name
          <input
            required
            name="name"
            value={form.name}
            onChange={update}
            placeholder="e.g. Q1 Analytics Dashboard"
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Workspace slug
          <input
            required
            name="slug"
            value={form.slug}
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
            Status
            <select
            required
            name="workspaceStatus"
              value={form.workspaceStatus}
              onChange={update}
              className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
            >
              <option value="public">public</option>
              <option value="private">private</option>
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
            Create Workspace
          </button>
        </div>
      </form>
    </Modal>
  );
}
