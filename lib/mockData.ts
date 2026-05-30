export interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  quantity: number;
  reorderLevel: number;
  price: number;
  lastRestocked: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

export interface Category {
  id: string;
  name: string;
  description: string;
  productCount: number;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  type: 'in' | 'out';
  quantity: number;
  reason: string;
  date: string;
  user: string;
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Laptop Dell XPS 13',
    sku: 'DELL-XPS-001',
    category: 'Électronique',
    quantity: 45,
    reorderLevel: 20,
    price: 999.99,
    lastRestocked: '2024-05-15',
    status: 'in-stock',
  },
  {
    id: '2',
    name: 'Souris Logitech MX Master',
    sku: 'LOG-MX-002',
    category: 'Accessoires',
    quantity: 8,
    reorderLevel: 15,
    price: 99.99,
    lastRestocked: '2024-05-10',
    status: 'low-stock',
  },
  {
    id: '3',
    name: 'Clavier mécanique RGB',
    sku: 'KEY-RGB-003',
    category: 'Accessoires',
    quantity: 0,
    reorderLevel: 10,
    price: 149.99,
    lastRestocked: '2024-04-20',
    status: 'out-of-stock',
  },
  {
    id: '4',
    name: 'Moniteur LG 4K 27"',
    sku: 'LG-4K-004',
    category: 'Affichage',
    quantity: 12,
    reorderLevel: 5,
    price: 399.99,
    lastRestocked: '2024-05-12',
    status: 'in-stock',
  },
  {
    id: '5',
    name: 'Adaptateur USB-C Hub',
    sku: 'USB-HUB-005',
    category: 'Accessoires',
    quantity: 150,
    reorderLevel: 30,
    price: 49.99,
    lastRestocked: '2024-05-18',
    status: 'in-stock',
  },
  {
    id: '6',
    name: 'Câble HDMI 2.1',
    sku: 'CAB-HDMI-006',
    category: 'Câbles',
    quantity: 250,
    reorderLevel: 50,
    price: 15.99,
    lastRestocked: '2024-05-20',
    status: 'in-stock',
  },
  {
    id: '7',
    name: 'Webcam Logitech 4K',
    sku: 'LOG-CAM-007',
    category: 'Électronique',
    quantity: 5,
    reorderLevel: 10,
    price: 199.99,
    lastRestocked: '2024-05-05',
    status: 'low-stock',
  },
  {
    id: '8',
    name: 'Support pour Laptop',
    sku: 'SUP-LAP-008',
    category: 'Accessoires',
    quantity: 32,
    reorderLevel: 15,
    price: 79.99,
    lastRestocked: '2024-05-14',
    status: 'in-stock',
  },
];

export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Électronique',
    description: 'Appareils électroniques',
    productCount: 2,
  },
  {
    id: '2',
    name: 'Accessoires',
    description: 'Accessoires informatiques',
    productCount: 4,
  },
  {
    id: '3',
    name: 'Affichage',
    description: 'Écrans et moniteurs',
    productCount: 1,
  },
  {
    id: '4',
    name: 'Câbles',
    description: 'Câbles et connecteurs',
    productCount: 1,
  },
];

export const mockStockMovements: StockMovement[] = [
  {
    id: '1',
    productId: '1',
    productName: 'Laptop Dell XPS 13',
    type: 'in',
    quantity: 20,
    reason: 'Restockage',
    date: '2024-05-20',
    user: 'Admin',
  },
  {
    id: '2',
    productId: '2',
    productName: 'Souris Logitech MX Master',
    type: 'out',
    quantity: 5,
    reason: 'Vente',
    date: '2024-05-19',
    user: 'Vendeur 1',
  },
  {
    id: '3',
    productId: '4',
    productName: 'Moniteur LG 4K 27"',
    type: 'out',
    quantity: 2,
    reason: 'Vente',
    date: '2024-05-19',
    user: 'Vendeur 2',
  },
  {
    id: '4',
    productId: '5',
    productName: 'Adaptateur USB-C Hub',
    type: 'in',
    quantity: 100,
    reason: 'Restockage',
    date: '2024-05-18',
    user: 'Admin',
  },
  {
    id: '5',
    productId: '6',
    productName: 'Câble HDMI 2.1',
    type: 'out',
    quantity: 25,
    reason: 'Vente',
    date: '2024-05-17',
    user: 'Vendeur 1',
  },
];

export const mockStats = {
  totalProducts: mockProducts.length,
  totalValue: mockProducts.reduce((sum, p) => sum + p.quantity * p.price, 0),
  lowStockItems: mockProducts.filter((p) => p.status === 'low-stock').length,
  outOfStockItems: mockProducts.filter((p) => p.status === 'out-of-stock').length,
};
