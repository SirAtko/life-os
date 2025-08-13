import type { DietaryPreferences, PantryItem, Recipe, MealSuggestion } from './types';

export class MealSuggester {
  private static readonly INGREDIENT_COSTS: Record<string, number> = {
    'chicken breast': 8.99,
    'ground beef': 6.99,
    'salmon': 12.99,
    'eggs': 3.99,
    'milk': 4.99,
    'cheese': 5.99,
    'bread': 3.49,
    'rice': 2.99,
    'pasta': 2.49,
    'tomatoes': 3.99,
    'onions': 2.99,
    'garlic': 1.99,
    'olive oil': 8.99,
    'soy sauce': 3.99,
    'honey': 4.99,
    'oats': 3.99,
    'berries': 5.99,
    'broccoli': 2.99,
    'spinach': 3.99,
    'bell peppers': 4.99,
  };

  static suggestMeal(
    recipes: Recipe[],
    pantry: PantryItem[],
    preferences: DietaryPreferences,
    timeAvailable?: number
  ): MealSuggestion[] {
    const suggestions: MealSuggestion[] = [];

    for (const recipe of recipes) {
      // Check dietary restrictions
      if (!this.meetsDietaryRestrictions(recipe, preferences)) {
        continue;
      }

      // Check time constraint
      if (timeAvailable && recipe.timeMinutes && recipe.timeMinutes > timeAvailable) {
        continue;
      }

      // Check disliked ingredients
      if (this.containsDislikedIngredients(recipe, preferences.dislikedIngredients)) {
        continue;
      }

      // Calculate pantry coverage and missing ingredients
      const { missingIngredients, pantryCoverage } = this.calculatePantryCoverage(recipe, pantry);
      const totalMissingCost = this.calculateMissingCost(missingIngredients);

      // Check budget constraint
      if (totalMissingCost > preferences.budgetPerMeal) {
        continue;
      }

      // Calculate score
      const score = this.calculateScore(recipe, pantryCoverage, totalMissingCost, preferences);

      suggestions.push({
        recipe,
        score,
        missingIngredients,
        totalMissingCost,
        pantryCoverage,
      });
    }

    // Sort by score (highest first)
    return suggestions.sort((a, b) => b.score - a.score);
  }

  private static meetsDietaryRestrictions(recipe: Recipe, preferences: DietaryPreferences): boolean {
    if (preferences.vegetarian && this.containsMeat(recipe)) {
      return false;
    }

    if (preferences.vegan && this.containsAnimalProducts(recipe)) {
      return false;
    }

    if (preferences.glutenFree && this.containsGluten(recipe)) {
      return false;
    }

    return true;
  }

  private static containsMeat(recipe: Recipe): boolean {
    const meatKeywords = ['chicken', 'beef', 'pork', 'lamb', 'turkey', 'fish', 'salmon', 'tuna', 'meat'];
    return recipe.ingredients.some(ingredient =>
      meatKeywords.some(keyword => ingredient.name.toLowerCase().includes(keyword))
    );
  }

  private static containsAnimalProducts(recipe: Recipe): boolean {
    const animalKeywords = ['milk', 'cheese', 'eggs', 'butter', 'yogurt', 'cream', 'honey'];
    return recipe.ingredients.some(ingredient =>
      animalKeywords.some(keyword => ingredient.name.toLowerCase().includes(keyword))
    );
  }

  private static containsGluten(recipe: Recipe): boolean {
    const glutenKeywords = ['wheat', 'flour', 'bread', 'pasta', 'noodles', 'gluten'];
    return recipe.ingredients.some(ingredient =>
      glutenKeywords.some(keyword => ingredient.name.toLowerCase().includes(keyword))
    );
  }

  private static containsDislikedIngredients(recipe: Recipe, dislikedIngredients: string[]): boolean {
    return recipe.ingredients.some(ingredient =>
      dislikedIngredients.some(disliked =>
        ingredient.name.toLowerCase().includes(disliked.toLowerCase())
      )
    );
  }

  private static calculatePantryCoverage(
    recipe: Recipe,
    pantry: PantryItem[]
  ): { missingIngredients: Recipe['ingredients']; pantryCoverage: number } {
    const missingIngredients: Recipe['ingredients'] = [];
    let coveredIngredients = 0;

    for (const recipeIngredient of recipe.ingredients) {
      const pantryItem = pantry.find(item =>
        item.name.toLowerCase().includes(recipeIngredient.name.toLowerCase()) ||
        recipeIngredient.name.toLowerCase().includes(item.name.toLowerCase())
      );

      if (pantryItem && pantryItem.quantity >= recipeIngredient.amount) {
        coveredIngredients++;
      } else {
        missingIngredients.push(recipeIngredient);
      }
    }

    const pantryCoverage = recipe.ingredients.length > 0 ? coveredIngredients / recipe.ingredients.length : 0;

    return { missingIngredients, pantryCoverage };
  }

  private static calculateMissingCost(missingIngredients: Recipe['ingredients']): number {
    return missingIngredients.reduce((total, ingredient) => {
      const cost = this.INGREDIENT_COSTS[ingredient.name.toLowerCase()] || 3.99; // Default cost
      return total + cost;
    }, 0);
  }

  private static calculateScore(
    recipe: Recipe,
    pantryCoverage: number,
    totalMissingCost: number,
    preferences: DietaryPreferences
  ): number {
    let score = 0;

    // Base score from pantry coverage (0-40 points)
    score += pantryCoverage * 40;

    // Cost efficiency (0-30 points)
    const costEfficiency = Math.max(0, 1 - totalMissingCost / preferences.budgetPerMeal);
    score += costEfficiency * 30;

    // Time efficiency (0-20 points)
    if (recipe.timeMinutes) {
      const timeEfficiency = Math.max(0, 1 - recipe.timeMinutes / preferences.maxTimeMinutes);
      score += timeEfficiency * 20;
    } else {
      score += 10; // Default score for recipes without time
    }

    // Nutrition balance bonus (0-10 points)
    if (recipe.protein && recipe.carbs && recipe.fat) {
      const proteinRatio = recipe.protein / (recipe.protein + recipe.carbs + recipe.fat);
      if (proteinRatio >= 0.2 && proteinRatio <= 0.4) {
        score += 10; // Good protein balance
      } else {
        score += 5; // Acceptable balance
      }
    }

    return Math.round(score);
  }
}
