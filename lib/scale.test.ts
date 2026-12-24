import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { fillStep, formatQty } from "./scale.ts";

test("formats kitchen fractions", () => {
  assert.equal(formatQty(0.5), "½");
  assert.equal(formatQty(1.5), "1½");
  assert.equal(formatQty(2 / 3), "⅔");
  assert.equal(formatQty(0.99), "1");
  assert.equal(formatQty(0.01), "⅛");
});

test("scales and splits amounts inside steps", () => {
  const butter = [{ id: "butter", qty: 4, unit: "tbsp", name: "butter" }];
  assert.equal(fillStep("Add {butter:0.5}.", butter, 2), "Add 4 tbsp butter.");
});

test("every recipe only references ingredients it lists", () => {
  const dir = new URL("../content/recipes/", import.meta.url);
  for (const file of readdirSync(dir)) {
    const recipe = JSON.parse(readFileSync(new URL(file, dir), "utf8"));
    for (const step of recipe.steps) fillStep(step, recipe.ingredients, 1);
  }
});

test("shows small cup amounts in tablespoons", () => {
  const butter = [{ id: "butter", qty: 1 / 3, unit: "cup", name: "butter" }];
  assert.equal(fillStep("{butter}", butter, 0.5), "2⅔ tbsp butter");
});
