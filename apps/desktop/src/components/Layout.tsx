import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/calendar', label: 'Calendar' },
  { to: '/food', label: 'Food' },
  { to: '/exercise', label: 'Exercise' },
  { to: '/finances', label: 'Finances' },
  { to: '/tasks', label: 'Tasks & Habits' },
  { to: '/notes', label: 'Notes' },
  { to: '/settings', label: 'Settings' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div className="h-screen w-screen grid grid-cols-[240px_1fr] grid-rows-[56px_1fr]">
      <aside className="row-span-2 bg-card border-r p-4">
        <div className="font-bold text-lg mb-4">Life OS</div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`block rounded px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground ${
                pathname === item.to ? 'bg-accent text-accent-foreground font-medium' : ''
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <header className="col-start-2 bg-background border-b flex items-center justify-between px-4">
        <div className="text-sm text-muted-foreground">Privacy-first · Offline-first</div>
      </header>
      <main className="col-start-2 overflow-auto p-4">{children}</main>
    </div>
  );
}
