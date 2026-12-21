// src/components/LabelManager.tsx
import React, { useState } from "react";
import type { Label } from "../types";

interface Props {
  labels: Label[];
  onAdd: (label: Label) => void;
  onDelete: (id: string) => void;
}

export const LabelManager: React.FC<Props> = ({ labels, onAdd, onDelete }) => {
  const [name, setName] = useState("");
  const [color, setColor] = useState("#cccccc");
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    onAdd({ id: Date.now().toString(), name, color });
    setName("");
    setColor("#cccccc");
  };

  if (!isOpen)
    return (
      <button className="btn-secondary" onClick={() => setIsOpen(true)}>
        Manage Labels
      </button>
    );

  return (
    <div className="label-manager-panel">
      <h4>
        Manage Labels{" "}
        <button className="close-x" onClick={() => setIsOpen(false)}>
          ×
        </button>
      </h4>

      <div className="existing-labels">
        {labels.map((l) => (
          <div key={l.id} className="label-item">
            <span className="dot" style={{ background: l.color }}></span>
            {l.name}
            <button onClick={() => onDelete(l.id)} className="tiny-del">
              ×
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="add-label-form">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New Label Name"
          className="input-sm"
        />
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          className="color-sm"
        />
        <button type="submit" className="btn-sm">
          Add
        </button>
      </form>
    </div>
  );
};
