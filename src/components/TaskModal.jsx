import React, { useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function TaskModal({ task, onClose }) {
  const { editTask, deleteTask } = useTasks();
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [status, setStatus] = useState(task.status || "todo");
  const [priority, setPriority] = useState(task.priority || "Low");
  const [tagsText, setTagsText] = useState((task.tags || []).join(", "));

  const save = () => {
    editTask(task.id, {
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      tags: tagsText.split(",").map(t => t.trim()).filter(Boolean)
    });
    onClose();
  };

  const remove = () => {
    if (confirm("Delete this task?")) {
      deleteTask(task.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="modal-bg absolute inset-0" onClick={onClose}></div>

      <div className="relative z-10 bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold text-slate-900">Task details</h3>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-800">✕</button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-600">Title</label>
            <input value={title} onChange={e=>setTitle(e.target.value)} className="w-full p-2 border rounded mt-1" />

            <label className="text-xs text-slate-600 mt-3 block">Description</label>
            <textarea value={description} onChange={e=>setDescription(e.target.value)} rows={6} className="w-full p-2 border rounded mt-1"></textarea>

            <label className="text-xs text-slate-600 mt-3 block">Tags (comma separated)</label>
            <input value={tagsText} onChange={e=>setTagsText(e.target.value)} className="w-full p-2 border rounded mt-1" />
          </div>

          <div>
            <label className="text-xs text-slate-600">Status</label>
            <select value={status} onChange={e=>setStatus(e.target.value)} className="w-full p-2 border rounded mt-1">
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="done">Done</option>
            </select>

            <label className="text-xs text-slate-600 mt-3 block">Priority</label>
            <select value={priority} onChange={e=>setPriority(e.target.value)} className="w-full p-2 border rounded mt-1">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <div className="mt-6 flex gap-2">
              <button onClick={save} className="flex-1 px-4 py-2 bg-sky-600 text-white rounded-lg shadow hover:brightness-95">Save</button>
              <button onClick={remove} className="px-4 py-2 bg-red-600 text-white rounded-lg shadow">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
