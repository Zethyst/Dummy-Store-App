import axios from 'axios';
import { Product, ProductsResponse } from '../types';

const API_BASE_URL = 'https://dummyjson.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchProducts = async (limit = 30): Promise<ProductsResponse> => {
  const response = await api.get<ProductsResponse>(`/products?limit=${limit}`);
  return response.data;
};

export const fetchProductById = async (id: number): Promise<Product> => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};

export default api;