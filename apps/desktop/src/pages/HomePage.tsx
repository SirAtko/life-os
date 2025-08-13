import React from 'react';

export function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Daily Brief</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded border p-4">Today's Events</div>
        <div className="rounded border p-4">Due Tasks</div>
        <div className="rounded border p-4">Habit Checklist</div>
        <div className="rounded border p-4">Suggested Meal</div>
        <div className="rounded border p-4">Workout Reminder</div>
        <div className="rounded border p-4">Bills Due</div>
      </div>
    </div>
  );
}
