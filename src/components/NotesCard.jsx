import React from "react";
import Button from "./Button";

export default function NotesCard({ note, setId }) {
  return (
    <Button variant="card" onClick={setId}>
      <h2 className="truncate border-b border-red-300 px-3 py-2 text-lg font-semibold">
        {note.title}
      </h2>
      <div className="flex-1 bg-[repeating-linear-gradient(transparent,transparent_23px,#cbd5e1_23px,#cbd5e1_24px)] px-3">
        <p className="line-clamp-6 whitespace-pre-line break-words text-sm leading-6">
          {note.content}
        </p>
      </div>
      <div className="flex flex-wrap gap-1 px-3 pb-2">
        {note.categories?.map((c) => (
          <span
            key={c.id}
            style={{ backgroundColor: c.color }}
            className="rounded-full px-2 py-0.5 text-xs text-white"
          >
            {c.name}
          </span>
        ))}
      </div>
    </Button>
  );
}
