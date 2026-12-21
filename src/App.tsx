import React, { useState, useEffect } from "react";
import { useKanban } from "./hooks/useKanban";
import { Column } from "./components/Column";
import { TaskModal } from "./components/TaskModal";
import { ConfirmModal } from "./components/ConfirmModal";
import { LabelManager } from "./components/LabelManager";

// Fix: Use 'import type' for type-only imports
import type { Task, Status } from "./types";

const App: React.FC = () => {
  const {
    tasks,
    columns,
    labels,
    addTask,
    updateTask,
    deleteTask,
    addColumn,
    deleteColumn,
    addLabel,
    deleteLabel,
  } = useKanban();

  // --- UI State ---
  const [darkMode, setDarkMode] = useState<boolean>(
    () => localStorage.getItem("dark-mode") === "true",
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [filterPriority, setFilterPriority] = useState<string>("All");
  const [filterLabel, setFilterLabel] = useState<string>("All");

  // Define the sort type specifically to avoid 'any'
  type SortOption = "Date" | "Priority";
  const [sortBy, setSortBy] = useState<SortOption>("Date");

  // Modal State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
  const [newColName, setNewColName] = useState("");

  useEffect(() => {
    document.body.className = darkMode ? "dark-mode" : "";
    localStorage.setItem("dark-mode", String(darkMode));
  }, [darkMode]);

  // --- Filter & Sort Logic ---
  const filteredTasks = tasks
    .filter((t) => t.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((t) => filterPriority === "All" || t.priority === filterPriority)
    .filter((t) => filterLabel === "All" || t.labels.includes(filterLabel));

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "Date") return b.createdAt - a.createdAt;
    if (sortBy === "Priority") {
      const pMap: Record<string, number> = { High: 3, Medium: 2, Low: 1 };
      return pMap[b.priority] - pMap[a.priority];
    }
    return 0;
  });

  const handleEdit = (task: Task) => {
    setCurrentTask(task);
    setIsFormOpen(true);
  };

  const handleAddColumn = (e: React.FormEvent) => {
    e.preventDefault();
    if (newColName.trim()) {
      addColumn(newColName);
      setNewColName("");
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Kanban Board</h1>
        <button className="btn-primary" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      <div className="controls-area">
        <div className="controls">
          <input
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select onChange={(e) => setFilterPriority(e.target.value)}>
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select onChange={(e) => setFilterLabel(e.target.value)}>
            <option value="All">All Labels</option>
            {labels.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>

          {/* Fix: Cast value to SortOption instead of any */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
          >
            <option value="Date">Sort: Newest</option>
            <option value="Priority">Sort: Priority</option>
          </select>

          <button
            className="btn-primary"
            onClick={() => {
              setCurrentTask(null);
              setIsFormOpen(true);
            }}
          >
            + New Task
          </button>
        </div>

        <div className="sub-controls">
          <LabelManager
            labels={labels}
            onAdd={addLabel}
            onDelete={deleteLabel}
          />

          <form onSubmit={handleAddColumn} className="add-col-form">
            <input
              placeholder="New Column Name"
              value={newColName}
              onChange={(e) => setNewColName(e.target.value)}
              className="input-sm"
            />
            <button type="submit" className="btn-secondary">
              +
            </button>
          </form>
        </div>
      </div>

      <div className="board">
        {columns.map((col) => (
          <Column
            key={col.id}
            column={col}
            tasks={sortedTasks.filter((t) => t.status === col.id)}
            allLabels={labels}
            allColumns={columns}
            onEdit={handleEdit}
            onDeleteTask={(id) => {
              setTaskToDelete(id);
              setIsDeleteOpen(true);
            }}
            onMove={(task, newStatus) =>
              updateTask({ ...task, status: newStatus as Status })
            }
            onDeleteColumn={deleteColumn}
          />
        ))}
      </div>

      <TaskModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSave={(t) => {
          if (currentTask) updateTask(t);
          else addTask(t);
          setIsFormOpen(false);
        }}
        editingTask={currentTask}
        columns={columns}
        labels={labels}
      />

      <ConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={() => {
          if (taskToDelete) deleteTask(taskToDelete);
          setIsDeleteOpen(false);
        }}
      />
    </div>
  );
};

export default App;
