import api from "./api";
import type { Product, Category, Supplier } from "@/types/product";

export const productService = {
  getAll: async (params?: Record<string, unknown>) => {
    const response = await api.get<Product[]>("/products", { params });
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },

  create: async (data: Partial<Product>) => {
    const response = await api.post<Product>("/products", data);
    return response.data;
  },

  update: async (id: string, data: Partial<Product>) => {
    const response = await api.put<Product>(`/products/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/products/${id}`);
  },
};

export const categoryService = {
  getAll: async () => {
    const response = await api.get<Category[]>("/categories");
    return response.data;
  },

  create: async (data: Partial<Category>) => {
    const response = await api.post<Category>("/categories", data);
    return response.data;
  },

  update: async (id: string, data: Partial<Category>) => {
    const response = await api.put<Category>(`/categories/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/categories/${id}`);
  },
};

export const supplierService = {
  getAll: async () => {
    const response = await api.get<Supplier[]>("/suppliers");
    return response.data;
  },

  create: async (data: Partial<Supplier>) => {
    const response = await api.post<Supplier>("/suppliers", data);
    return response.data;
  },

  update: async (id: string, data: Partial<Supplier>) => {
    const response = await api.put<Supplier>(`/suppliers/${id}`, data);
    return response.data;
  },

  delete: async (id: string) => {
    await api.delete(`/suppliers/${id}`);
  },
};