"use client";

import { useState } from "react";
import type { Recipe } from "@/lib/recipes";
import { fillStep, formatIngredient } from "@/lib/scale";

const SCALES = [0.5, 1, 2, 3];

export default function RecipeView({ recipe }: { recipe: Recipe }) {
  const [detailed, setDetailed] = useState(true);
  const [factor, setFactor] = useState(1);
  const steps = detailed
    ? recipe.steps.map((s) => fillStep(s, recipe.ingredients, factor))
    : recipe.originalSteps;

  return (
    <>
      <div className="controls">
        <div role="group" aria-label="Version">
          <button aria-pressed={detailed} onClick={() => setDetailed(true)}>With quantities</button>
          <button aria-pressed={!detailed} onClick={() => setDetailed(false)}>Original</button>
        </div>
        <div role="group" aria-label="Scale">
          {SCALES.map((s) => (
            <button key={s} aria-pressed={factor === s} onClick={() => setFactor(s)}>
              {s === 0.5 ? "½" : s}×
            </button>
          ))}
        </div>
      </div>
      <p className="muted">Serves {+(recipe.servings * factor).toFixed(1)}</p>
      {factor !== 1 && (
        <p className="muted">
          Cooking times and pan sizes are not scaled.
          {!detailed && " Amounts written in the original steps are not scaled either."}
        </p>
      )}
      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((i) => (
          <li key={i.id}>{formatIngredient(i, factor)}</li>
        ))}
      </ul>
      <h2>Method</h2>
      <ol>
        {steps.map((s, n) => (
          <li key={n}>{s}</li>
        ))}
      </ol>
    </>
  );
}
