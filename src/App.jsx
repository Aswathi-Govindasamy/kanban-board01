import React, { useState } from "react";
import Board from "./components/Board";

export default function App() {
  const [query, setQuery] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  // Filters
  const [priorityFilter, setPriorityFilter] = useState("All"); // All / High / Medium / Low
  const [tagQuery, setTagQuery] = useState("");
  const [showTagInput, setShowTagInput] = useState(false);

  // Cycle priority: All -> High -> Medium -> Low -> All
  function cyclePriority() {
    setPriorityFilter(prev => {
      if (prev === "All") return "High";
      if (prev === "High") return "Medium";
      if (prev === "Medium") return "Low";
      return "All";
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white p-6">
      <header className="max-w-7xl mx-auto mb-6 px-2">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900">Kanban Board</h1>
            <p className="text-sm text-slate-500 mt-1">
              Organize work, drag tasks between columns, and stay productive.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto md:justify-end">
            <div className="flex items-center bg-white border rounded-lg px-3 py-1 shadow-sm w-full md:w-96">
              <svg className="w-5 h-5 text-slate-400 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"/>
              </svg>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tasks, tags, priorities..."
                className="w-full text-sm outline-none"
              />
            </div>

            <button
              onClick={() => setShowAdd(true)}
              className="px-4 py-2 bg-sky-600 text-white text-sm font-medium rounded-lg shadow hover:brightness-95 transition"
            >
              + New Task
            </button>
          </div>
        </div>

        {/* FILTERS (single row with active state) */}
        <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <button
            onClick={() => { setPriorityFilter("All"); setTagQuery(""); setShowTagInput(false); }}
            className={`px-3 py-1.5 rounded-lg border bg-white shadow-sm hover:bg-slate-50 transition ${priorityFilter === "All" && !tagQuery ? "ring-2 ring-sky-200" : ""}`}
          >
            All
          </button>

          <button
            onClick={() => { cyclePriority(); setShowTagInput(false); setTagQuery(""); }}
            className={`px-3 py-1.5 rounded-lg border bg-white shadow-sm hover:bg-slate-50 transition ${priorityFilter !== "All" ? "ring-2 ring-sky-200" : ""}`}
            title="Click to cycle priority filter"
          >
            Priority: <span className="font-medium ml-2">{priorityFilter}</span>
          </button>

          <div className="relative">
            <button
              onClick={() => { setShowTagInput(s => !s); setPriorityFilter("All"); }}
              className={`px-3 py-1.5 rounded-lg border bg-white shadow-sm hover:bg-slate-50 transition ${showTagInput ? "ring-2 ring-sky-200" : ""}`}
            >
              Tags
            </button>

            {showTagInput && (
              <div className="absolute left-0 mt-2">
                <input
                  value={tagQuery}
                  onChange={(e) => setTagQuery(e.target.value)}
                  placeholder="Filter by tag (single)"
                  className="p-2 border rounded-md w-48 text-sm"
                />
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-2">
        <Board
          searchQuery={query}
          priorityFilter={priorityFilter}
          tagQuery={tagQuery}
          showAdd={showAdd}
          onCloseAdd={() => setShowAdd(false)}
          onOpenAdd={() => setShowAdd(true)}
        />
      </main>
    </div>
  );
}
