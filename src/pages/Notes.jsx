import React, { useEffect, useState } from "react";
import { NotesListAPI } from "../api/NotesListAPI";
import NotesCard from "../components/NotesCard";
import { useNavigate, useParams } from "react-router";
import { NotesRetrieveAPI } from "../api/NotesRetrieveAPI";
import NotesItem from "../components/NotesItem";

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

  useEffect(() => {
    if (!id) return;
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

  return (
    <main className="flex min-h-screen flex-wrap content-start gap-4 bg-stone-100 p-6">
      {!id &&
        notes.map((note) => (
          <NotesCard
            key={note.id}
            note={note}
            setId={() => nav(`/notes/${note.id}/`)}
          />
        ))}

      {id && selected && (
        <NotesItem
          key={selected.id}
          note={selected}
          onBack={() => nav("/")}
          onSave={(data) => console.log("save", data)}
          onDelete={() => console.log("delete", id)}
        />
      )}
    </main>
  );
}
