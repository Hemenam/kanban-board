// src/components/Column.tsx
import React from "react";
import { TaskCard } from "./TaskCard";
import type { Task, Status, ColumnType, Label } from "../types";

interface ColumnProps {
  column: ColumnType; // Changed from 'title' to full object
  tasks: Task[];
  allLabels: Label[];
  allColumns: ColumnType[];
  onEdit: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onMove: (task: Task, newStatus: Status) => void;
  onDeleteColumn: (id: string) => void; // New prop
}

export const Column: React.FC<ColumnProps> = ({
  column,
  tasks,
  allLabels,
  allColumns,
  onEdit,
  onDeleteTask,
  onMove,
  onDeleteColumn,
}) => {
  return (
    <div className="column">
      <h2 className="column-header">
        <span>
          {column.title} <span className="count-badge">{tasks.length}</span>
        </span>
        {/* Only allow deleting if more than 1 column exists to prevent empty board */}
        {allColumns.length > 1 && (
          <button
            className="icon-btn"
            onClick={() => onDeleteColumn(column.id)}
            title="Delete Column"
          >
            🗑
          </button>
        )}
      </h2>
      <div className="task-list">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            allLabels={allLabels}
            allColumns={allColumns}
            onEdit={onEdit}
            onDelete={onDeleteTask}
            onMove={onMove}
          />
        ))}
      </div>
    </div>
  );
};
