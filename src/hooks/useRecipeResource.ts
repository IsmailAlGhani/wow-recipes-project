import { use } from 'react';
import { recipeApi } from '../api/recipeService';
import { Recipe, RecipeResponse } from '../types/recipe';

// A simple cache to avoid recreating promises on every render
const cache = new Map<string, Promise<any>>();

function getResource<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
  if (!cache.has(key)) {
    cache.set(key, fetcher());
  }
  return cache.get(key)!;
}

export const useRecipes = () => {
  const promise = getResource<RecipeResponse>('recipes', recipeApi.getRecipes);
  return use(promise);
};

export const useRecipeDetail = (id: number) => {
  const promise = getResource<Recipe>(`recipe-${id}`, () => recipeApi.getRecipeDetail(id));
  return use(promise);
};

export const refreshRecipes = () => {
  cache.delete('recipes');
};
