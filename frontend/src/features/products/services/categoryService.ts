import { API_PREFIX } from '../../../config/api';
import { Category, CategoryPayload } from '../types/category.types';

const CATEGORY_API_BASE_URL = `${API_PREFIX}/categories`;

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${CATEGORY_API_BASE_URL}${path}`, init);
  const json = await response.json();

  if (!response.ok) {
    throw new Error(json.message || 'Request failed');
  }

  return json.data;
}

export async function fetchCategories(): Promise<Category[]> {
  return request<Category[]>('/');
}

export async function fetchCategory(id: string): Promise<Category> {
  return request<Category>(`/${id}`);
}

export async function createCategory(payload: CategoryPayload): Promise<Category> {
  return request<Category>('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function updateCategory(id: string, payload: CategoryPayload): Promise<Category> {
  return request<Category>(`/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
}

export async function deleteCategory(id: string): Promise<Category> {
  return request<Category>(`/${id}`, {
    method: 'DELETE'
  });
}
