import { AuthResponse, MenuResponse, User } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

function setToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('token', token);
  // Set cookie with SameSite attribute for security
  document.cookie = `token=${token}; path=/; max-age=86400; SameSite=Lax`;
}

function removeToken(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('token');
  document.cookie = 'token=; path=/; max-age=0; SameSite=Lax';
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...options.headers,
  };

  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      credentials: 'include', // Include cookies for cross-origin requests
    });
  } catch {
    // Network error - backend is not reachable
    throw new ApiError(
      'Unable to connect to the server. Please check if the backend is running.',
      0
    );
  }

  // Handle 401 - clear token and let the app handle re-authentication
  if (response.status === 401) {
    removeToken();
    throw new ApiError('Session expired. Please log in again.', 401);
  }

  let data: T;
  try {
    data = await response.json();
  } catch {
    throw new ApiError('Invalid response from server', response.status);
  }

  if (!response.ok) {
    const errorData = data as { message?: string };
    throw new ApiError(
      errorData.message || `Request failed with status ${response.status}`,
      response.status,
      data
    );
  }

  return data;
}

export const api = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await request<AuthResponse>('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (response.success && response.data.token) {
      setToken(response.data.token);
    }

    return response;
  },

  async logout(): Promise<void> {
    try {
      await request('/logout', { method: 'POST' });
    } finally {
      removeToken();
    }
  },

  async getMe(): Promise<{ success: boolean; data: User }> {
    return request('/me');
  },

  async getMenu(): Promise<MenuResponse> {
    return request('/menu');
  },
};
