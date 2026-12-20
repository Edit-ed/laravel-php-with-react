import React from "react";
import { Link, useNavigate } from "react-router";
import Button from "./Button";

export default function Header() {
  const nav = useNavigate();

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
        <Link to="/" className="text-2xl font-semibold text-slate-800">
          Notepad
        </Link>
        <Link to="/categories/" className="text-2xl font-semibold text-slate-800">
          Category
        </Link>
      <Button onClick={() => nav("/notes/new")}>Post</Button>
    </header>
  );
}
