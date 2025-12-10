import React from "react";
import { DndContext, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import Column from "./Column";
import AddTaskForm from "./AddTaskForm";
import { useTasks } from "../context/TaskContext";

export default function Board({ searchQuery = "", priorityFilter = "All", tagQuery = "", showAdd, onCloseAdd }) {
  const { state, moveTask } = useTasks();
  const sensors = useSensors(useSensor(PointerSensor));

  // helper: case-insensitive match against title, description, tags, priority
  function matchesQuery(task, q) {
    if (!q) return true;
    const s = q.toLowerCase();
    if ((task.title || "").toLowerCase().includes(s)) return true;
    if ((task.description || "").toLowerCase().includes(s)) return true;
    if ((task.priority || "").toLowerCase().includes(s)) return true;
    if ((task.tags || []).some(t => t.toLowerCase().includes(s))) return true;
    return false;
  }

  // helper: priority filter
  function matchesPriority(task, pf) {
    if (!pf || pf === "All") return true;
    return (task.priority || "").toLowerCase() === pf.toLowerCase();
  }

  // helper: tag filter (single tag string)
  function matchesTag(task, tag) {
    if (!tag) return true;
    return (task.tags || []).some(t => t.toLowerCase() === tag.toLowerCase());
  }

  // filtered columns (do not mutate original state)
  const filteredColumns = Object.fromEntries(
    Object.entries(state.columns).map(([colId, col]) => [
      colId,
      {
        ...col,
        tasks: col.tasks.filter(task =>
          matchesQuery(task, searchQuery) &&
          matchesPriority(task, priorityFilter) &&
          matchesTag(task, tagQuery)
        )
      }
    ])
  );

  function onDragEnd(event) {
    const { active, over } = event;
    if (!over) return;
    const activeId = active.id;
    const overId = over.id;

    // find source column & index (from real state)
    let sourceCol = null, sourceIndex = -1;
    for (const col of Object.values(state.columns)) {
      const idx = col.tasks.findIndex(t => t.id === activeId);
      if (idx !== -1) { sourceCol = col.id; sourceIndex = idx; break; }
    }
    if (sourceCol === null) return;

    // find dest column & index (based on real state, not filtered)
    let destCol = null, destIndex = 0;
    if (state.columns[overId]) {
      destCol = overId;
      destIndex = state.columns[destCol].tasks.length;
    } else {
      for (const col of Object.values(state.columns)) {
        const idx = col.tasks.findIndex(t => t.id === overId);
        if (idx !== -1) { destCol = col.id; destIndex = idx; break; }
      }
    }
    if (!destCol) return;

    if (sourceCol === destCol && sourceIndex < destIndex) destIndex -= 1;
    moveTask({ sourceCol, destCol, sourceIndex, destIndex });
  }

  return (
    <>
      {/* Add form (shown as inline block at top when opened) */}
      {showAdd && <div className="mb-4"><AddTaskForm onClose={onCloseAdd} /></div>}

      <DndContext sensors={sensors} onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.values(filteredColumns).map(col => (
            <Column key={col.id} column={col} />
          ))}
        </div>
      </DndContext>
    </>
  );
}
