'use client';

import { useProducts, useStockMovements } from '@/lib/hooks';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Spin } from 'antd';

export default function Analytics() {
  const { data: products = [], isLoading: productsLoading } = useProducts();
  const { data: movements = [], isLoading: movementsLoading } = useStockMovements();

  const isLoading = productsLoading || movementsLoading;

  // Category distribution data
  const categoryData = Object.entries(
    products.reduce(
      (acc, p) => {
        acc[p.category] = (acc[p.category] || 0) + p.quantity;
        return acc;
      },
      {} as Record<string, number>
    )
  ).map(([category, quantity]) => ({
    name: category,
    quantity,
  }));

  // Status distribution
  const statusData = [
    { name: 'En stock', value: products.filter((p) => p.status === 'in-stock').length },
    { name: 'Stock faible', value: products.filter((p) => p.status === 'low-stock').length },
    { name: 'Rupture', value: products.filter((p) => p.status === 'out-of-stock').length },
  ];

  // Movement trend (last 7 days)
  const movementData = [
    { date: 'Lun', entree: 12, sortie: 8 },
    { date: 'Mar', entree: 15, sortie: 10 },
    { date: 'Mer', entree: 8, sortie: 12 },
    { date: 'Jeu', entree: 20, sortie: 14 },
    { date: 'Ven', entree: 18, sortie: 16 },
    { date: 'Sam', entree: 10, sortie: 9 },
    { date: 'Dim', entree: 5, sortie: 7 },
  ];

  // Top products by value
  const topProducts = [...products]
    .sort((a, b) => b.quantity * b.price - a.quantity * a.price)
    .slice(0, 5)
    .map((p) => ({
      name: p.name.substring(0, 15),
      value: Math.round(p.quantity * p.price),
    }));

  const COLORS = [
    'var(--primary)',
    'var(--secondary)',
    'var(--accent)',
    'var(--error)',
    'var(--warning)',
  ];

  const STATUS_COLORS = {
    'En stock': 'var(--success)',
    'Stock faible': 'var(--warning)',
    Rupture: 'var(--error)',
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spin />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Movement Trend */}
        <div
          className="p-6 rounded-lg border"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <h3 className="text-lg font-bold mb-4">Tendance des mouvements</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={movementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="entree"
                stroke="var(--success)"
                strokeWidth={2}
                name="Entrées"
              />
              <Line
                type="monotone"
                dataKey="sortie"
                stroke="var(--error)"
                strokeWidth={2}
                name="Sorties"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div
          className="p-6 rounded-lg border"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <h3 className="text-lg font-bold mb-4">Distribution par statut</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={STATUS_COLORS[entry.name as keyof typeof STATUS_COLORS]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div
          className="p-6 rounded-lg border"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <h3 className="text-lg font-bold mb-4">Quantités par catégorie</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="quantity" fill="var(--primary)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products by Value */}
        <div
          className="p-6 rounded-lg border"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <h3 className="text-lg font-bold mb-4">Top 5 produits (valeur)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProducts} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="value" fill="var(--primary)" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
