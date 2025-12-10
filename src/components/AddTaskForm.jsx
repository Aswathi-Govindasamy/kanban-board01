import React, { useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function AddTaskForm({ onClose }) {
  const { addTask } = useTasks();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("Low");
  const [tags, setTags] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      tags: tags.split(",").map(t => t.trim()).filter(Boolean)
    });
    setTitle(""); setDescription(""); setTags("");
    if (onClose) onClose();
  };

  return (
    <form onSubmit={submit} className="mb-4 bg-white p-4 rounded shadow">
      <div className="grid gap-2 md:grid-cols-2">
        <input required value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" className="p-2 border rounded" />
        <select value={status} onChange={e=>setStatus(e.target.value)} className="p-2 border rounded">
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" className="p-2 border rounded md:col-span-2"></textarea>
        <input value={tags} onChange={e=>setTags(e.target.value)} placeholder="tags (comma separated)" className="p-2 border rounded" />
        <select value={priority} onChange={e=>setPriority(e.target.value)} className="p-2 border rounded">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      <div className="mt-3 flex gap-2">
        <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Add</button>
        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded">Cancel</button>
      </div>
    </form>
  );
}
