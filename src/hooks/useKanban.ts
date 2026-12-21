// src/hooks/useKanban.ts
import { useState, useEffect } from "react";
import {
  type Task,
  type Label,
  type ColumnType,
  DEFAULT_COLUMNS,
} from "../types";
export const useKanban = () => {
  // --- Tasks State ---
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("kanban-tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // --- Columns State (New Feature) ---
  const [columns, setColumns] = useState<ColumnType[]>(() => {
    const saved = localStorage.getItem("kanban-columns");
    return saved ? JSON.parse(saved) : DEFAULT_COLUMNS;
  });

  // --- Labels State (New Feature) ---
  const [labels, setLabels] = useState<Label[]>(() => {
    const saved = localStorage.getItem("kanban-labels");
    return saved
      ? JSON.parse(saved)
      : [
          { id: "1", name: "Bug", color: "#ffcccc" },
          { id: "2", name: "Feature", color: "#ccffcc" },
          { id: "3", name: "Urgent", color: "#ffebcc" },
        ];
  });

  // --- Persistence ---
  useEffect(() => {
    localStorage.setItem("kanban-tasks", JSON.stringify(tasks));
    localStorage.setItem("kanban-columns", JSON.stringify(columns));
    localStorage.setItem("kanban-labels", JSON.stringify(labels));
  }, [tasks, columns, labels]);

  // --- Task Actions ---
  const addTask = (task: Task) => setTasks([...tasks, task]);

  const updateTask = (updatedTask: Task) => {
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  // --- Column Actions (New Feature) ---
  const addColumn = (title: string) => {
    const newCol: ColumnType = {
      id: title.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now(),
      title,
    };
    setColumns([...columns, newCol]);
  };

  const deleteColumn = (columnId: string) => {
    // Optional: Delete tasks in this column OR move them to the first available column?
    // For this requirement, we will just delete the tasks in that column to keep it clean.
    setTasks(tasks.filter((t) => t.status !== columnId));
    setColumns(columns.filter((c) => c.id !== columnId));
  };

  // --- Label Actions (New Feature) ---
  const addLabel = (label: Label) => setLabels([...labels, label]);

  const deleteLabel = (id: string) => {
    setLabels(labels.filter((l) => l.id !== id));
    // Remove this label from all tasks
    setTasks(
      tasks.map((t) => ({
        ...t,
        labels: t.labels.filter((lId) => lId !== id),
      })),
    );
  };

  return {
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
  };
};
