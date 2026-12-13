import React, { useEffect, useState } from "react";
import { NotesListAPI } from "../api/NotesListAPI";
import NotesCard from "../components/NotesCard";
import { useParams } from "react-router";

export default function Notes() {
  const {id} = useParams();

  const [selected, setSelected] = useState(null);
  const [notes, setNotes] = useState([]);

  // loading all notes
  useEffect(() => {
    async function load() {
      try {
        const data = await NotesListAPI();
        setNotes(data);
      } catch (err) {
        throw new Error(err);
      }
    }
    load();
  }, []);


  return (
    <main className="flex min-h-screen flex-wrap content-start gap-4 bg-stone-100 p-6">
      {notes.map((note) => (
        <NotesCard key={note.id} note={note} />
      ))}
    </main>
  );
}
