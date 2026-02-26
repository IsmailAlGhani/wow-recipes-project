import axiosInstance from './axiosInstance';
import { Recipe, RecipeResponse } from '../types/recipe';

export const recipeApi = {
  getRecipes: async (): Promise<RecipeResponse> => {
    const response = await axiosInstance.get<RecipeResponse>('/recipes');
    return response.data;
  },
  getRecipeDetail: async (id: number): Promise<Recipe> => {
    const response = await axiosInstance.get<Recipe>(`/recipes/${id}`);
    return response.data;
  },
};
