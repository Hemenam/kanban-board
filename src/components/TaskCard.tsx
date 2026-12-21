// src/components/TaskCard.tsx
import React from "react";
import type { Task, Status, Label, ColumnType } from "../types";

interface TaskCardProps {
  task: Task;
  allLabels: Label[];
  allColumns: ColumnType[]; // Needed for dynamic move
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onMove: (task: Task, newStatus: Status) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  allLabels,
  allColumns,
  onEdit,
  onDelete,
  onMove,
}) => {
  // Get label objects for this task
  const taskLabels = allLabels.filter((l) => task.labels.includes(l.id));

  return (
    <div className="task-card">
      <div className="card-header">
        <span className={`priority-badge ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
        <div className="card-actions">
          <button className="icon-btn" onClick={() => onEdit(task)}>
            ✎
          </button>
          <button className="icon-btn" onClick={() => onDelete(task.id)}>
            ×
          </button>
        </div>
      </div>

      {/* Render Labels */}
      <div className="label-container">
        {taskLabels.map((label) => (
          <span
            key={label.id}
            className="task-label"
            style={{ backgroundColor: label.color }}
          >
            {label.name}
          </span>
        ))}
      </div>

      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="card-footer">
        <span className="date">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>

        {/* Dynamic Move Dropdown */}
        <div className="move-controls">
          <select
            className="move-select"
            value=""
            onChange={(e) => onMove(task, e.target.value)}
          >
            <option value="" disabled>
              Move...
            </option>
            {allColumns
              .filter((col) => col.id !== task.status)
              .map((col) => (
                <option key={col.id} value={col.id}>
                  {col.title}
                </option>
              ))}
          </select>
        </div>
      </div>
    </div>
  );
};
