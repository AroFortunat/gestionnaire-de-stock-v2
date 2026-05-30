'use client';

import { useStats, useProducts } from '@/lib/hooks';
import { Package, AlertCircle, TrendingUp, Zap } from 'lucide-react';
import { Skeleton } from 'antd';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  color: string;
  trend?: string;
}

function StatCard({ icon, label, value, color, trend }: StatCardProps) {
  return (
    <div
      className="p-6 rounded-lg border flex flex-col gap-3"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
    >
      <div className="flex items-center justify-between">
        <div
          className="p-3 rounded-lg flex items-center justify-center text-white"
          style={{ backgroundColor: color }}
        >
          {icon}
        </div>
        {trend && (
          <span style={{ color: 'var(--success)' }} className="text-sm font-semibold">
            {trend}
          </span>
        )}
      </div>
      <div>
        <p style={{ color: 'var(--foreground)' }} className="text-sm opacity-70">
          {label}
        </p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data: stats, isLoading } = useStats();
  const { data: products } = useProducts();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} active className="p-6 rounded-lg" />
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const totalValueFormatted = `$${(stats.totalValue / 1000).toFixed(1)}k`;
  const inStockCount = (products || []).filter((p) => p.status === 'in-stock').length;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6">Vue d&apos;ensemble</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={<Package size={24} />}
            label="Total des produits"
            value={stats.totalProducts}
            color="var(--primary)"
            trend="+12%"
          />
          <StatCard
            icon={<TrendingUp size={24} />}
            label="Valeur du stock"
            value={totalValueFormatted}
            color="var(--secondary)"
          />
          <StatCard
            icon={<AlertCircle size={24} />}
            label="Stock faible"
            value={stats.lowStockItems}
            color="var(--warning)"
          />
          <StatCard
            icon={<Zap size={24} />}
            label="Rupture de stock"
            value={stats.outOfStockItems}
            color="var(--error)"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Stats */}
        <div
          className="lg:col-span-2 p-6 rounded-lg border"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <h3 className="text-lg font-bold mb-4">Résumé du stock</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm opacity-70">Produits en stock</span>
              <span className="font-semibold" style={{ color: 'var(--success)' }}>
                {inStockCount}/{stats.totalProducts}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="h-2 rounded-full"
                style={{
                  width: `${(inStockCount / stats.totalProducts) * 100}%`,
                  backgroundColor: 'var(--success)',
                }}
              />
            </div>
            <p className="text-xs opacity-60">
              {stats.lowStockItems} produit(s) à reconstituer
            </p>
          </div>
        </div>

        {/* Recent Activity */}
        <div
          className="p-6 rounded-lg border"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <h3 className="text-lg font-bold mb-4">Activité récente</h3>
          <div className="space-y-3">
            <div className="text-sm border-b pb-2" style={{ borderColor: 'var(--border)' }}>
              <p className="font-semibold">Restockage terminé</p>
              <p className="text-xs opacity-60">Il y a 2 heures</p>
            </div>
            <div className="text-sm border-b pb-2" style={{ borderColor: 'var(--border)' }}>
              <p className="font-semibold">Stock faible détecté</p>
              <p className="text-xs opacity-60">Il y a 4 heures</p>
            </div>
            <div className="text-sm">
              <p className="font-semibold">5 produits vendus</p>
              <p className="text-xs opacity-60">Aujourd&apos;hui</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
