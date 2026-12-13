import React, { useState } from "react";
import Button from "./Button";

export default function NotesItem({ note, onSave, onDelete, onBack }) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content ?? "");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ title, content });
      }}
      className="mx-auto flex h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-md border-t-8 border-t-red-400 bg-yellow-50 text-slate-800 shadow-md"
    >
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        required
        className="border-b border-red-300 bg-transparent px-4 py-3 text-2xl font-semibold outline-none"
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write something..."
        className="flex-1 resize-none bg-[repeating-linear-gradient(transparent,transparent_31px,#cbd5e1_31px,#cbd5e1_32px)] bg-local px-4 leading-8 outline-none"
      />
      <div className="flex gap-2 border-t border-slate-200 p-3">
        <Button onClick={onBack}>Back</Button>
        <div className="ml-auto flex gap-2">
          {onDelete && (
            <Button variant="danger" onClick={onDelete}>
              Delete
            </Button>
          )}
          <Button type="submit">Save</Button>
        </div>
      </div>
    </form>
  );
}
