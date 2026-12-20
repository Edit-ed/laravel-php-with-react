import React, { useEffect, useState } from "react";
import { NotesListAPI } from "../api/NotesListAPI";
import NotesCard from "../components/NotesCard";
import { useNavigate, useParams } from "react-router";
import { NotesRetrieveAPI } from "../api/NotesRetrieveAPI";
import NotesItem from "../components/NotesItem";
import { NotesPostAPI } from "../api/NotesPostAPI";
import Button from "../components/Button";
import { NotesPatchAPI } from "../api/NotesPatchAPI";
import { NotesDeleteAPI } from "../api/NotesDeleteAPI";
import { CategoriesListAPI } from "../api/CategoriesListAPI";
import CategoryFilter from "../components/CategoryFilter";
import { CategoriesPostAPI } from "../api/CategoriesPostAPI";

export default function Notes() {
  const { id } = useParams();
  const nav = useNavigate();

  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");

  // helper methods
  async function resolveCategoryIds(data) {
    const name = data.newName.trim();
    if (!name) return data.category_ids;

    const existing = categories.find(
      (c) => c.name.toLowerCase() === name.toLowerCase(),
    );
    if (existing) return [...new Set([...data.category_ids, existing.id])];

    const created = await CategoriesPostAPI({ name, color: data.newColor });
    setCategories(await CategoriesListAPI());
    return [...data.category_ids, created.id];
  }

  // loading categories
  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await CategoriesListAPI();
        setCategories(data);
      } catch (err) {
        throw new Error(err);
      }
    }
    loadCategories();
  }, []);

  // loading all notes
  useEffect(() => {
    async function loadNotes() {
      try {
        const data = await NotesListAPI(categoryFilter);
        setNotes(data);
      } catch (err) {
        throw new Error(err);
      }
    }
    loadNotes();
  }, [categoryFilter]);

  // get a single note
  useEffect(() => {
    if (!id || id === "new") return;
    async function getNote() {
      try {
        const note = await NotesRetrieveAPI(id);
        setSelected(note);
      } catch (err) {
        throw new Error(err);
      }
    }
    getNote();
  }, [id]);

  // post a note
  async function handleCreate(data) {
    try {
      const body = {
        title: data.title,
        content: data.content,
        category_ids: await resolveCategoryIds(data),
      };
      await NotesPostAPI(body);
      setNotes(await NotesListAPI(categoryFilter));
      nav("/");
    } catch (err) {
      throw new Error(err);
    }
  }
  async function handleUpdate(id, data) {
    try {
      const body = {
        title: data.title,
        content: data.content,
        category_ids: await resolveCategoryIds(data),
      };
      await NotesPatchAPI(id, body);
      setNotes(await NotesListAPI(categoryFilter));
      setSelected(null);
      nav("/");
    } catch (err) {
      throw new Error(err);
    }
  }
  async function handleDelete(id) {
    try {
      await NotesDeleteAPI(id);
      setNotes(await NotesListAPI(categoryFilter));
      setSelected(null);
      nav("/");
    } catch (err) {
      throw new Error(err);
    }
  }

  return (
    <main className="flex min-h-screen flex-wrap content-start gap-4 bg-stone-100 p-6 justify-center">
      {!id && (
        <>
          <CategoryFilter
            categories={categories}
            selected={categoryFilter}
            onSelect={setCategoryFilter}
          />
          <div className="grid w-full grid-cols-[repeat(auto-fill,14rem)] content-start justify-center gap-4">
            {notes.map((note) => (
              <NotesCard
                key={note.id}
                note={note}
                setId={() => nav(`/notes/${note.id}/`)}
              />
            ))}
          </div>
        </>
      )}

      {id && selected && String(selected.id) === id && (
        <NotesItem
          key={selected.id}
          note={selected}
          onBack={() => nav("/")}
          onSave={(data) => handleUpdate(id, data)}
          onDelete={() => handleDelete(id)}
          categories={categories}
        />
      )}

      {id === "new" && (
        <NotesItem
          note={{ title: "", content: "" }}
          onBack={() => nav("/")}
          onSave={handleCreate}
          categories={categories}
        />
      )}
      {/* <Button onClick={()=>console.log(notes)}>
        TEST here
      </Button> */}
    </main>
  );
}
