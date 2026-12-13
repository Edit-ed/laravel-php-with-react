import React from "react";

export default function NotesCard({ note }) {
  return (
    <div className="flex h-64 w-56 flex-col overflow-hidden rounded-md border-t-8 border-t-red-400 bg-yellow-50 text-slate-800 shadow-md">
      <h2 className="truncate border-b border-red-300 px-3 py-2 text-lg font-semibold">
        {note.title}
      </h2>
      <div className="flex-1 bg-[repeating-linear-gradient(transparent,transparent_23px,#cbd5e1_23px,#cbd5e1_24px)] px-3">
        <p className="line-clamp-6 whitespace-pre-line break-words text-sm leading-6">
          {note.content}
        </p>
      </div>
    </div>
  );
}
