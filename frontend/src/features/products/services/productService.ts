import { Product, ProductPayload } from '../types/product.types';
import { API_BASE_URL } from '../../../config/api';

const PRODUCTS_API_BASE_URL = `${API_BASE_URL}/api/products`;

export interface ProductsResponse {
  products: Product[];
  total: number;
  limit: number;
  skip: number;
  hasMore: boolean;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${PRODUCTS_API_BASE_URL}${path}`, init);
  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.message || 'Request failed');
  }

  return json.data;
}

export async function fetchProducts(params?: Record<string, string | number | undefined>): Promise<ProductsResponse> {
  const query = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      query.append(key, String(value));
    }
  });

  return request<ProductsResponse>(query.toString() ? `/?${query.toString()}` : '/');
}

export async function fetchProduct(id: string): Promise<Product> {
  return request<Product>(`/${id}`);
}

export async function fetchProductFromQr(productId: string): Promise<Product> {
  return request<Product>(`/qr/${productId}`);
}

export async function createProduct(payload: ProductPayload): Promise<Product> {
  return request<Product>('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function updateProduct(id: string, payload: ProductPayload): Promise<Product> {
  return request<Product>(`/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function deleteProduct(id: string): Promise<Product> {
  return request<Product>(`/${id}`, {
    method: 'DELETE'
  });
}
