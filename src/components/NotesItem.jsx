import React, { useState } from "react";
import Button from "./Button";

export default function NotesItem({ note, categories, onSave, onDelete, onBack }) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content ?? "");
  const [categoryIds, setCategoryIds] = useState(
    note.categories?.map((c) => c.id) ?? [],
  );
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState("#94a3b8");

  function toggle(id) {
    setCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ title, content, category_ids: categoryIds, newName, newColor });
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
      <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 px-4 py-3">
        {categories.map((c) => (
          <Button
            key={c.id}
            variant={categoryIds.includes(c.id) ? "primary" : "chip"}
            onClick={() => toggle(c.id)}
          >
            {c.name}
          </Button>
        ))}
        <input
          type="color"
          value={newColor}
          onChange={(e) => setNewColor(e.target.value)}
          className="h-8 w-8 cursor-pointer"
        />
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New category"
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm outline-none"
        />
      </div>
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
