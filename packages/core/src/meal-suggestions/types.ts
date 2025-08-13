export interface DietaryPreferences {
  vegetarian: boolean;
  vegan: boolean;
  glutenFree: boolean;
  dislikedIngredients: string[];
  budgetPerMeal: number;
  maxTimeMinutes: number;
}

export interface PantryItem {
  name: string;
  quantity: number;
  unit: string;
  expiresOn?: Date;
  tags: string[];
}

export interface Recipe {
  id: string;
  name: string;
  description?: string;
  ingredients: RecipeIngredient[];
  instructions: string;
  tags: string[];
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
  timeMinutes?: number;
}

export interface RecipeIngredient {
  name: string;
  amount: number;
  unit: string;
}

export interface MealSuggestion {
  recipe: Recipe;
  score: number;
  missingIngredients: RecipeIngredient[];
  totalMissingCost: number;
  pantryCoverage: number;
}
