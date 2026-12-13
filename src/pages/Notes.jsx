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

export default function Notes() {
  const { id } = useParams();
  const nav = useNavigate();

  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState([]);

  // loading all notes
  useEffect(() => {
    async function loadNotes() {
      try {
        const data = await NotesListAPI();
        setNotes(data);
      } catch (err) {
        throw new Error(err);
      }
    }
    loadNotes();
  }, []);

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
      await NotesPostAPI(data);
      setNotes(await NotesListAPI());
      nav("/");
    } catch (err) {
      throw new Error(err);
    }
  }
  async function handleUpdate(id, data) {
    try {
      await NotesPatchAPI(id, data);
      setNotes(await NotesListAPI());
      setSelected(null);
      nav("/");
    } catch (err) {
      throw new Error(err);
    }
  }
  async function handleDelete(id) {
    try {
      await NotesDeleteAPI(id);
      setNotes(await NotesListAPI());
      setSelected(null);
      nav("/");
    } catch (err) {
      throw new Error(err);
    }
  }

  return (
    <main className="flex min-h-screen flex-wrap content-start gap-4 bg-stone-100 p-6 justify-center">
      {!id && (
        <div className="grid w-full grid-cols-[repeat(auto-fill,14rem)] content-start justify-center gap-4">
          {notes.map((note) => (
            <NotesCard
              key={note.id}
              note={note}
              setId={() => nav(`/notes/${note.id}/`)}
            />
          ))}
        </div>
      )}

      {id && selected && String(selected.id) === id && (
        <NotesItem
          key={selected.id}
          note={selected}
          onBack={() => nav("/")}
          onSave={(data) => handleUpdate(id, data)}
          onDelete={() => handleDelete(id)}
        />
      )}

      {id === "new" && (
        <NotesItem
          note={{ title: "", content: "" }}
          onBack={() => nav("/")}
          onSave={handleCreate}
        />
      )}
    </main>
  );
}
