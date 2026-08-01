import { AuthResponse, LoginPayload, RegisterPayload } from '../types/auth.types';
import { API_BASE_URL } from '../../../config/api';

const AUTH_API_BASE_URL = `${API_BASE_URL}/api/auth`;

async function postAuthRequest<T>(endpoint: string, payload: unknown): Promise<T> {
  const response = await fetch(`${AUTH_API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const json = await response.json();
  if (!response.ok) {
    throw new Error(json.message || 'Authentication request failed');
  }

  return json.data;
}

export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  return postAuthRequest<AuthResponse>('/login', payload);
}

export async function registerUser(payload: RegisterPayload): Promise<AuthResponse> {
  return postAuthRequest<AuthResponse>('/register', payload);
}
