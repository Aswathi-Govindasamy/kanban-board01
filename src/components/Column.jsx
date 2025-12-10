import React from "react";
import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

export default function Column({ column }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div className="bg-gradient-to-b from-white to-slate-50 rounded-xl shadow-sm p-4 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-lg text-slate-800">{column.title}</h2>
        <span className="text-xs text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">{column.tasks.length}</span>
      </div>

      <div
        ref={setNodeRef}
        className={`flex-1 p-3 space-y-3 overflow-y-auto column-scroll min-h-[260px] rounded ${isOver ? "ring-2 ring-sky-200" : ""}`}
      >
        {column.tasks.map((task, index) => (
          <TaskCard key={task.id} task={task} index={index} columnId={column.id} />
        ))}
      </div>
    </div>
  );
}
