import React, { useEffect, useState } from "react";
import { CategoriesListAPI } from "../api/CategoriesListAPI";
import { CategoriesPostAPI } from "../api/CategoriesPostAPI";
import { CategoriesPatchAPI } from "../api/CategoriesPatchAPI";
import { CategoriesDeleteAPI } from "../api/CategoriesDeleteAPI";
import CategoryRow from "../components/CategoryRow";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [newKey, setNewKey] = useState(0); // changing it resets the blank row

  useEffect(() => {
    async function loadCategories() {
      try {
        setCategories(await CategoriesListAPI());
      } catch (err) {
        throw new Error(err);
      }
    }
    loadCategories();
  }, []);

  async function handleCreate(data) {
    if (!data.name.trim()) return;
    try {
      await CategoriesPostAPI({ name: data.name.trim(), color: data.color });
      setCategories(await CategoriesListAPI());
      setNewKey((k) => k + 1);
    } catch (err) {
      throw new Error(err);
    }
  }

  async function handleUpdate(id, data) {
    try {
      await CategoriesPatchAPI(id, data);
      setCategories(await CategoriesListAPI());
    } catch (err) {
      throw new Error(err);
    }
  }

  async function handleDelete(id) {
    try {
      await CategoriesDeleteAPI(id);
      setCategories(await CategoriesListAPI());
    } catch (err) {
      throw new Error(err);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col gap-2 bg-stone-100 p-6">
      <CategoryRow
        key={newKey}
        category={{ name: "", color: "#94a3b8" }}
        saveLabel="Add"
        onSave={handleCreate}
      />
      {categories.map((category) => (
        <CategoryRow
          key={category.id}
          category={category}
          onSave={(data) => handleUpdate(category.id, data)}
          onDelete={() => handleDelete(category.id)}
        />
      ))}
    </main>
  );
}