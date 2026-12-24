"use client";

import Link from "next/link";
import { useState } from "react";
import type { Recipe } from "@/lib/recipes";
import Photo from "./Photo";

export default function RecipeList({ recipes }: { recipes: Recipe[] }) {
  const [query, setQuery] = useState("");
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = recipes.filter((r) => {
    const text = [r.title, r.description, ...r.tags, ...r.ingredients.map((i) => i.name)]
      .join(" ")
      .toLowerCase();
    return words.every((w) => text.includes(w));
  });

  return (
    <>
      <input
        type="search"
        placeholder="Search by name, tag or ingredient"
        aria-label="Search recipes"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul className="grid">
        {matches.map((r) => (
          <li key={r.slug}>
            <Link href={`/recipes/${r.slug}/`} className="card">
              <Photo src={r.photo} alt={r.title} />
              <h2>{r.title}</h2>
              <p>{r.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      {matches.length === 0 && <p>No recipes match.</p>}
    </>
  );
}
