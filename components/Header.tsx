'use client';

import { Package } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b" style={{ borderColor: 'var(--border)' }}>
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-10 h-10 rounded-lg text-white"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            <Package size={24} />
          </div>
          <h1 className="text-2xl font-bold">GestStock</h1>
        </div>
        <div className="flex items-center gap-4">
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'var(--surface)' }}
          >
            <span className="text-lg">🔔</span>
          </button>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold"
            style={{ backgroundColor: 'var(--primary)' }}
          >
            A
          </div>
        </div>
      </div>
    </header>
  );
}
