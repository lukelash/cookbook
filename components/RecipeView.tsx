"use client";

import { Fragment, useState } from "react";
import type { Recipe } from "@/lib/recipes";
import { fillStep, formatIngredient } from "@/lib/scale";

const SCALES = [0.5, 1, 2, 3];

export default function RecipeView({ recipe }: { recipe: Recipe }) {
  const [detailed, setDetailed] = useState(true);
  const [factor, setFactor] = useState(1);
  const ingredientGroups = detailed
    ? [...new Set(recipe.ingredients.map((i) => i.group))].map((group) => ({
        heading: group,
        lines: recipe.ingredients.filter((i) => i.group === group).map((i) => formatIngredient(i, factor)),
      }))
    : recipe.originalIngredients;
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
        {detailed && (
          <div role="group" aria-label="Scale">
            {SCALES.map((s) => (
              <button key={s} aria-pressed={factor === s} onClick={() => setFactor(s)}>
                {s === 0.5 ? "½" : s}×
              </button>
            ))}
          </div>
        )}
      </div>
      {recipe.servings && (
        <p className="muted">Serves {+(recipe.servings * (detailed ? factor : 1)).toFixed(1)}</p>
      )}
      {detailed && factor !== 1 && <p className="muted">Cooking times and pan sizes are not scaled.</p>}
      {detailed && factor > 1 && recipe.scaleNote && <p className="muted">{recipe.scaleNote}</p>}
      {!detailed && recipe.sourceUrl ? (
        <p>
          <a href={recipe.sourceUrl}>Read the original recipe at {recipe.source}</a>
        </p>
      ) : (
        <>
      <h2>Ingredients</h2>
      {ingredientGroups.map((g) => (
        <Fragment key={g.heading ?? ""}>
          {g.heading && <h3>{g.heading}</h3>}
          <ul>
            {g.lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </Fragment>
      ))}
      <h2>Method</h2>
      <ol>
        {steps.map((s, n) => (
          <li key={n}>{s}</li>
        ))}
      </ol>
        </>
      )}
    </>
  );
}
