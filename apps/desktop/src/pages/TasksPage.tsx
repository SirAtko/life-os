import React from 'react';

export function TasksPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Tasks & Habits</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded border p-4">Tasks</div>
        <div className="rounded border p-4">Habits</div>
      </div>
    </div>
  );
}
