import React from 'react';

export function FinancesPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Finances</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded border p-4">Transactions</div>
        <div className="rounded border p-4">Budgets</div>
        <div className="rounded border p-4">Bills</div>
        <div className="rounded border p-4">Reports</div>
      </div>
    </div>
  );
}
