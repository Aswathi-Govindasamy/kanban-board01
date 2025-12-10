import React, { createContext, useContext } from "react";
import { nanoid } from "nanoid";
import useLocalStorage from "../hooks/useLocalStorage";

const TaskContext = createContext();

const initial = {
  columns: {
    todo: { id: "todo", title: "To Do", tasks: [] },
    inprogress: { id: "inprogress", title: "In Progress", tasks: [] },
    done: { id: "done", title: "Done", tasks: [] },
  },
};

export function TaskProvider({ children }) {
  const [state, setState] = useLocalStorage("kanban-state", initial);

  const addTask = ({ title, description, status = "todo", tags = [], priority = "Low" }) => {
    const newTask = { id: nanoid(), title, description, tags, priority, status, createdAt: Date.now() };
    setState(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      next.columns[status].tasks.unshift(newTask);
      return next;
    });
  };

  const editTask = (taskId, updates) => {
    setState(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      for (const col of Object.values(next.columns)) {
        const idx = col.tasks.findIndex(t => t.id === taskId);
        if (idx !== -1) {
          next.columns[col.id].tasks[idx] = { ...col.tasks[idx], ...updates };
          // Move if status changed
          if (updates.status && updates.status !== col.id) {
            const task = next.columns[col.id].tasks.splice(idx, 1)[0];
            next.columns[updates.status].tasks.unshift(task);
            task.status = updates.status;
          }
          break;
        }
      }
      return next;
    });
  };

  const deleteTask = (taskId) => {
    setState(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      for (const col of Object.values(next.columns)) {
        const idx = col.tasks.findIndex(t => t.id === taskId);
        if (idx !== -1) {
          next.columns[col.id].tasks.splice(idx, 1);
          break;
        }
      }
      return next;
    });
  };

  const moveTask = ({ sourceCol, destCol, sourceIndex, destIndex }) => {
    setState(prev => {
      const next = JSON.parse(JSON.stringify(prev));
      const [moved] = next.columns[sourceCol].tasks.splice(sourceIndex, 1);
      next.columns[destCol].tasks.splice(destIndex, 0, moved);
      return next;
    });
  };

  return (
    <TaskContext.Provider value={{ state, addTask, editTask, deleteTask, moveTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  return useContext(TaskContext);
}
