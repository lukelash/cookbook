import fs from "node:fs";
import path from "node:path";
import type { Ingredient } from "./scale";

export type Recipe = {
  slug: string;
  title: string;
  description: string;
  servings?: number;
  source?: string;
  sourceUrl?: string; // for web recipes: link instead of copying their text
  scaleNote?: string;
  tags: string[];
  ingredients: Ingredient[];
  originalIngredients: { heading?: string; lines: string[] }[]; // exactly as given
  originalSteps: string[];
  steps: string[]; // same steps with {ingredient} tokens
  photo: string | null;
};

const dir = path.join(process.cwd(), "content", "recipes");
const photos = path.join(process.cwd(), "public", "photos");

function findPhoto(slug: string): string | null {
  const ext = ["jpg", "jpeg", "png", "webp"].find((e) => fs.existsSync(path.join(photos, `${slug}.${e}`)));
  return ext ? `${process.env.NEXT_PUBLIC_BASE_PATH}/photos/${slug}.${ext}` : null;
}

export function getRecipe(slug: string): Recipe {
  const data = JSON.parse(fs.readFileSync(path.join(dir, `${slug}.json`), "utf8"));
  return { ...data, slug, photo: findPhoto(slug) };
}

export function getRecipes(): Recipe[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => getRecipe(f.replace(/\.json$/, "")))
    .sort((a, b) => a.title.localeCompare(b.title));
}
