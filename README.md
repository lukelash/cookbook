# Cookbook

Static recipe site: https://lukelash.github.io/cookbook/

## Add a recipe

Add `content/recipes/<name>.json` (copy `sample-pancakes.json`).

- `originalSteps` holds the recipe as written.
- `steps` uses `{id}` for an ingredient's full amount, or `{id:0.5}` for half of it.

## Add a photo

Save it as `public/photos/<name>.jpg` (also `.jpeg`, `.png`, `.webp`), lowercase extension, same name as the recipe file.

## Develop

    npm install
    npm run dev    # http://localhost:3000/cookbook/
    npm test

Pushing to `main` deploys the site.
