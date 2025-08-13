import React from 'react';

export function FoodPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Food</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded border p-4">Pantry</div>
        <div className="rounded border p-4">Recipes</div>
        <div className="rounded border p-4">Meal Plan</div>
        <div className="rounded border p-4">Grocery List</div>
      </div>
    </div>
  );
}
