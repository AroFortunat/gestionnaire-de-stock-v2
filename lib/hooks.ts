import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  mockProducts,
  mockCategories,
  mockStockMovements,
  mockStats,
  Product,
  Category,
  StockMovement,
} from './mockData';

// Simulated API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Products hooks
export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      await delay(500);
      return mockProducts;
    },
  });
};

export const useProductById = (id: string) => {
  return useQuery({
    queryKey: ['products', id],
    queryFn: async () => {
      await delay(300);
      return mockProducts.find((p) => p.id === id);
    },
    enabled: !!id,
  });
};

export const useAddProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newProduct: Omit<Product, 'id'>) => {
      await delay(800);
      const newId = String(Math.max(...mockProducts.map((p) => parseInt(p.id))) + 1);
      const product = { id: newId, ...newProduct };
      mockProducts.push(product);
      return product;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (updatedProduct: Product) => {
      await delay(800);
      const index = mockProducts.findIndex((p) => p.id === updatedProduct.id);
      if (index !== -1) {
        mockProducts[index] = updatedProduct;
      }
      return updatedProduct;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
};

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await delay(600);
      const index = mockProducts.findIndex((p) => p.id === id);
      if (index !== -1) {
        mockProducts.splice(index, 1);
      }
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
};

// Categories hooks
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      await delay(400);
      return mockCategories;
    },
  });
};

// Stock movements hooks
export const useStockMovements = () => {
  return useQuery({
    queryKey: ['stock-movements'],
    queryFn: async () => {
      await delay(500);
      return mockStockMovements;
    },
  });
};

export const useAddStockMovement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newMovement: Omit<StockMovement, 'id'>) => {
      await delay(700);
      const newId = String(mockStockMovements.length + 1);
      const movement = { id: newId, ...newMovement };
      mockStockMovements.unshift(movement);

      // Update product quantity
      const product = mockProducts.find((p) => p.id === newMovement.productId);
      if (product) {
        product.quantity += newMovement.type === 'in' ? newMovement.quantity : -newMovement.quantity;
        
        // Update status
        if (product.quantity === 0) {
          product.status = 'out-of-stock';
        } else if (product.quantity <= product.reorderLevel) {
          product.status = 'low-stock';
        } else {
          product.status = 'in-stock';
        }
      }

      return movement;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stock-movements'] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['stats'] });
    },
  });
};

// Stats hook
export const useStats = () => {
  return useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      await delay(400);
      return {
        totalProducts: mockProducts.length,
        totalValue: mockProducts.reduce((sum, p) => sum + p.quantity * p.price, 0),
        lowStockItems: mockProducts.filter((p) => p.status === 'low-stock').length,
        outOfStockItems: mockProducts.filter((p) => p.status === 'out-of-stock').length,
      };
    },
  });
};
