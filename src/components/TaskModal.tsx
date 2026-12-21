// src/components/TaskModal.tsx
import React from "react";
import type { Task, Status, Priority, ColumnType, Label } from "../types";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  editingTask: Task | null;
  columns: ColumnType[];
  labels: Label[];
}

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingTask,
  columns,
  labels,
}) => {
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    // Get all checked labels
    const selectedLabels = labels
      .filter((l) => formData.get(`label-${l.id}`) === "on")
      .map((l) => l.id);

    const newTask: Task = {
      id: editingTask ? editingTask.id : Date.now().toString(),
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      priority: formData.get("priority") as Priority,
      status: formData.get("status") as Status,
      labels: selectedLabels,
      createdAt: editingTask ? editingTask.createdAt : Date.now(),
    };
    onSave(newTask);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{editingTask ? "Edit Task" : "New Task"}</h2>
        <form onSubmit={handleSubmit}>
          {/* Title & Desc (Same as before) */}
          <div className="form-group">
            <label>Title</label>
            <input
              name="title"
              required
              defaultValue={editingTask?.title}
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              rows={3}
              defaultValue={editingTask?.description}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <select
                name="priority"
                defaultValue={editingTask?.priority || "Medium"}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            {/* Dynamic Status Selection */}
            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                defaultValue={editingTask?.status || columns[0]?.id}
              >
                {columns.map((col) => (
                  <option key={col.id} value={col.id}>
                    {col.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Label Selection Section */}
          <div className="form-group">
            <label>Labels</label>
            <div className="labels-grid">
              {labels.map((l) => (
                <label
                  key={l.id}
                  className="label-checkbox"
                  style={{ backgroundColor: l.color + "40" }}
                >
                  <input
                    type="checkbox"
                    name={`label-${l.id}`}
                    defaultChecked={editingTask?.labels.includes(l.id)}
                  />
                  <span style={{ color: "#000" }}>{l.name}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-save">
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
