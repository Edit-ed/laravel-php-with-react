import React, { useState } from "react";
import Button from "./Button";

export default function CategoryRow({
  category,
  onSave,
  onDelete,
  saveLabel = "Save",
}) {
  const [name, setName] = useState(category.name);
  const [color, setColor] = useState(category.color);

  return (
    <div className="flex items-center gap-2 rounded-md bg-white p-2 shadow-sm">
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
        className="h-8 w-8 cursor-pointer"
      />
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1 rounded-md border border-slate-300 px-2 py-1 outline-none"
      />
      <Button onClick={() => onSave({ name, color })}>{saveLabel}</Button>
      {onDelete && (
        <Button variant="danger" onClick={onDelete}>
          Delete
        </Button>
      )}
    </div>
  );
}
