import Link from "next/link";
import Photo from "@/components/Photo";
import RecipeView from "@/components/RecipeView";
import { getRecipe, getRecipes } from "@/lib/recipes";

export const dynamicParams = false;

export function generateStaticParams() {
  return getRecipes().map(({ slug }) => ({ slug }));
}

export default async function RecipePage({ params }: { params: Promise<{ slug: string }> }) {
  const recipe = getRecipe((await params).slug);
  return (
    <article>
      <Link href="/">← All recipes</Link>
      <h1>{recipe.title}</h1>
      <Photo src={recipe.photo} alt={recipe.title} />
      <p>{recipe.description}</p>
      {recipe.source && (
        <p className="muted">
          Source: {recipe.sourceUrl ? <a href={recipe.sourceUrl}>{recipe.source}</a> : recipe.source}
        </p>
      )}
      <RecipeView recipe={recipe} />
    </article>
  );
}
