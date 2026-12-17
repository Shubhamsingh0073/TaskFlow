import { useState } from "react";
import Modal from "../common/Modal";

const initial = { name: "", description: "", dueDate: "", status: "In Progress", icon: "layout" };
export default function CreateProjectModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState(initial);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); onCreate(form); setForm(initial); };
  return <Modal open={open} onClose={onClose} title="Create New Project" description="Organize tasks, milestones, and team members in one place.">
    <form onSubmit={submit} className="space-y-4 p-6">
      <label className="block text-sm font-medium text-slate-700">Project name<input required name="name" value={form.name} onChange={update} placeholder="e.g. Q1 Analytics Dashboard" className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"/></label>
      <label className="block text-sm font-medium text-slate-700">Description<textarea name="description" value={form.description} onChange={update} rows="3" placeholder="Brief summary of project goals..." className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"/></label>
      <div className="grid grid-cols-2 gap-4"><label className="block text-sm font-medium text-slate-700">Due date<input type="date" name="dueDate" value={form.dueDate} onChange={update} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"/></label><label className="block text-sm font-medium text-slate-700">Status<select name="status" value={form.status} onChange={update} className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm"><option>In Progress</option><option>On Track</option><option>Planning</option></select></label></div>
      <div className="flex justify-end gap-2 border-t border-slate-100 pt-4"><button type="button" onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button><button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Create Project</button></div>
    </form>
  </Modal>;
}
