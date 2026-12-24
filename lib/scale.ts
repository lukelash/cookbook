export type Ingredient = {
  id: string;
  qty?: number; // leave out for "to taste" items
  unit?: string;
  units?: string; // plural unit, e.g. "cups"
  name: string;
  group?: string; // heading, e.g. "Crust"
  names?: string; // plural name, e.g. "eggs"
};

const FRACTIONS: [number, string][] = [
  [0, ""], [1 / 8, "⅛"], [1 / 4, "¼"], [1 / 3, "⅓"], [3 / 8, "⅜"], [1 / 2, "½"],
  [5 / 8, "⅝"], [2 / 3, "⅔"], [3 / 4, "¾"], [7 / 8, "⅞"], [1, ""],
];

export function formatQty(n: number): string {
  if (n >= 20) return String(Math.round(n));
  let whole = Math.floor(n);
  const rest = n - whole;
  const [value, glyph] = FRACTIONS.reduce((best, f) =>
    Math.abs(f[0] - rest) < Math.abs(best[0] - rest) ? f : best,
  );
  if (value === 1) whole += 1;
  if (whole === 0 && !glyph) return "⅛"; // never show a real amount as zero
  return `${whole || ""}${glyph}`;
}

export function formatIngredient(i: Ingredient, factor: number): string {
  if (i.qty === undefined) return i.name;
  const n = i.qty * factor;
  // there is no measuring cup under ¼, so switch to tablespoons
  if (i.unit === "cup" && n < 0.24) return `${formatQty(n * 16)} tbsp ${i.name}`;
  const plural = n > 1;
  const unit = plural ? (i.units ?? i.unit) : i.unit;
  const name = plural ? (i.names ?? i.name) : i.name;
  return [formatQty(n), unit, name].filter(Boolean).join(" ");
}

// "{butter}" is the whole amount; "{butter:0.5}" is half of it.
export const TOKEN = /\{([\w-]+)(?::([\d.]+))?\}/g;

export function fillStep(step: string, ingredients: Ingredient[], factor: number): string {
  return step.replace(TOKEN, (_, id: string, share?: string) => {
    const ingredient = ingredients.find((i) => i.id === id);
    if (!ingredient) throw new Error(`Unknown ingredient "${id}" in step: ${step}`);
    return formatIngredient(ingredient, factor * (share ? Number(share) : 1));
  });
}
