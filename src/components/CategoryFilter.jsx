import React from "react";
import Button from "./Button";

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="flex w-full flex-wrap gap-2">
      <Button variant={selected === "" ? "primary" : "chip"} onClick={() => onSelect("")}>
        All
      </Button>
      {categories.map((c) => (
        <Button
          key={c.id}
          variant={String(c.id) === String(selected) ? "primary" : "chip"}
          onClick={() => onSelect(c.id)}
        >
          {c.name}
        </Button>
      ))}
    </div>
  );
}