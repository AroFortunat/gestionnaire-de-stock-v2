'use client';

import { BarChart3, Package, TrendingUp, History, Settings } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: BarChart3 },
    { id: 'products', label: 'Produits', icon: Package },
    { id: 'movements', label: 'Mouvements', icon: History },
    { id: 'analytics', label: 'Analyses', icon: TrendingUp },
  ];

  return (
    <aside
      className="w-64 border-r min-h-screen flex flex-col"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
    >
      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={clsx(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
                isActive
                  ? 'text-white font-semibold'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-white dark:hover:bg-gray-800'
              )}
              style={{
                backgroundColor: isActive ? 'var(--primary)' : 'transparent',
                color: isActive ? 'white' : 'inherit',
              }}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all hover:bg-white dark:hover:bg-gray-800">
          <Settings size={20} />
          <span>Paramètres</span>
        </button>
      </div>
    </aside>
  );
}
