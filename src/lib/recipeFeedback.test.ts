import { describe, expect, it } from 'vitest';
import {
  editRecipeUrl,
  recipeSourcePath,
  reportMistakeUrl,
} from './recipeFeedback';

describe('recipeSourcePath', () => {
  it('points at the recipe Markdown file', () => {
    expect(recipeSourcePath('tom-yum-kung')).toBe(
      'src/content/recipes/tom-yum-kung.md'
    );
  });
});

describe('reportMistakeUrl', () => {
  const url = new URL(
    reportMistakeUrl({
      id: 'pasta-with-pesto',
      title: 'Pasta with pesto & sun-dried tomato',
    })
  );

  it('opens a new issue on the project repository', () => {
    expect(url.origin + url.pathname).toBe(
      'https://github.com/mearashadowfax/OpenStove/issues/new'
    );
  });

  it('selects the recipe-fix issue form', () => {
    expect(url.searchParams.get('template')).toBe('recipe-fix.yml');
  });

  it('pre-fills the title and the recipe file, escaping special characters', () => {
    expect(url.searchParams.get('title')).toBe(
      'Fix: Pasta with pesto & sun-dried tomato'
    );
    expect(url.searchParams.get('recipe')).toBe(
      'src/content/recipes/pasta-with-pesto.md'
    );
  });
});

describe('editRecipeUrl', () => {
  it('opens the GitHub editor for the recipe file on main', () => {
    expect(editRecipeUrl('dolma')).toBe(
      'https://github.com/mearashadowfax/OpenStove/edit/main/src/content/recipes/dolma.md'
    );
  });
});
