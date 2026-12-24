# Cookbook

Static recipe site: https://lukelash.github.io/cookbook/

## Add a recipe

Add `content/recipes/<name>.json` (copy `lemon-cheesecake.json`).

- `originalIngredients` and `originalSteps` hold the recipe as written.
- `ingredients` holds the amounts used for scaling; `group` adds a heading.
- For a recipe from a website, set `sourceUrl`, leave the two `original` lists empty and write `steps` in your own words.
- `steps` uses `{id}` for an ingredient's full amount, or `{id:0.5}` for half of it.

## Add a photo

Save it as `public/photos/<name>.jpg` (also `.jpeg`, `.png`, `.webp`), lowercase extension, same name as the recipe file.

## Develop

    npm install
    npm run dev    # http://localhost:3000/cookbook/
    npm test

Pushing to `main` deploys the site.
