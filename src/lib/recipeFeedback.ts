/**
 * Links from a recipe page back to its source on GitHub: one to report a
 * mistake as a pre-filled issue, one to edit the Markdown file directly.
 */

const REPO_URL = 'https://github.com/mearashadowfax/OpenStove';
const RECIPES_DIR = 'src/content/recipes';

/** Matches `.github/ISSUE_TEMPLATE/recipe-fix.yml` and its field ids. */
const ISSUE_TEMPLATE = 'recipe-fix.yml';

export interface RecipeRef {
  id: string;
  title: string;
}

export function recipeSourcePath(id: string): string {
  return `${RECIPES_DIR}/${id}.md`;
}

/** New-issue URL with the recipe already filled in. */
export function reportMistakeUrl(recipe: RecipeRef): string {
  const params = new URLSearchParams({
    template: ISSUE_TEMPLATE,
    title: `Fix: ${recipe.title}`,
    recipe: recipeSourcePath(recipe.id),
  });
  return `${REPO_URL}/issues/new?${params}`;
}

/** GitHub's in-browser editor for the recipe file (forks if needed). */
export function editRecipeUrl(id: string): string {
  return `${REPO_URL}/edit/main/${recipeSourcePath(id)}`;
}
