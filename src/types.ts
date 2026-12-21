// src/types.ts

// Status is now just a string since columns are dynamic
export type Status = string;

export type Priority = "Low" | "Medium" | "High";

export interface Label {
  id: string;
  name: string;
  color: string;
}

export interface ColumnType {
  id: string;
  title: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: Status; // Matches ColumnType.id
  priority: Priority;
  labels: string[]; // Stores Label IDs
  createdAt: number;
}

// Default columns for first-time load
export const DEFAULT_COLUMNS: ColumnType[] = [
  { id: "todo", title: "To Do" },
  { id: "inprogress", title: "In Progress" },
  { id: "done", title: "Done" },
];
