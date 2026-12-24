import RecipeList from "@/components/RecipeList";
import { getRecipes } from "@/lib/recipes";

export default function Home() {
  return (
    <>
      <h1>Cookbook</h1>
      <RecipeList recipes={getRecipes()} />
    </>
  );
}
