import React from 'react';

export function SettingsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded border p-4">Profile</div>
        <div className="rounded border p-4">Data & Backups</div>
        <div className="rounded border p-4">Integrations</div>
        <div className="rounded border p-4">Plugins</div>
      </div>
    </div>
  );
}
