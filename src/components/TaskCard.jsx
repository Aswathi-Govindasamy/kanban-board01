import React, { useState } from "react";
import { useDraggable } from "@dnd-kit/core";
import TaskModal from "./TaskModal";

function PriorityPill({ level }) {
  const map = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-green-100 text-green-700",
  };
  return <span className={`text-xs px-2 py-0.5 rounded-full ${map[level] ?? "bg-gray-100 text-gray-700"}`}>{level}</span>;
}

export default function TaskCard({ task, index, columnId }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    data: { type: "task", fromColumn: columnId, index }
  });

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    zIndex: isDragging ? 999 : undefined,
  };

  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...listeners}
        {...attributes}
        onClick={() => setOpen(true)}
        className={`task-transition bg-white border border-gray-100 rounded-lg p-3 shadow-sm cursor-pointer hover:shadow-md ${isDragging ? "opacity-95 scale-105" : ""}`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-medium text-slate-900 truncate">{task.title}</h3>
            <p className="text-xs text-slate-500 mt-1 line-clamp-3">{task.description || "No description"}</p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <PriorityPill level={task.priority} />
            <div className="text-xs text-slate-400">{new Date(task.createdAt).toLocaleDateString()}</div>
          </div>
        </div>

        {task.tags && task.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {task.tags.map((t, i) => (
              <span key={i} className="text-xs px-2 py-0.5 bg-slate-100 rounded">{t}</span>
            ))}
          </div>
        )}
      </div>

      {open && <TaskModal task={task} onClose={() => setOpen(false)} />}
    </>
  );
}
