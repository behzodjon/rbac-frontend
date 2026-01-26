import axios, { AxiosError } from 'axios';
import {
  AuthResponse,
  MenuResponse,
  User,
  UserWithRoles,
  Role,
  Permission,
  PaginatedResponse,
  ApiResponse,
  CreateUserRequest,
  UpdateUserRequest,
  CreateRoleRequest,
  UpdateRoleRequest,
} from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true,
});

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

function setToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('token', token);
  document.cookie = `token=${token}; path=/; max-age=86400; SameSite=Lax`;
}

function removeToken(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('token');
  document.cookie = 'token=; path=/; max-age=0; SameSite=Lax';
}

axiosInstance.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      removeToken();
      error.message = 'Session expired. Please log in again.';
    } else if (!error.response) {
      error.message = 'Unable to connect to the server. Please check if the backend is running.';
    } else {
      const data = error.response.data as { message?: string };
      error.message = data?.message || `Request failed with status ${error.response.status}`;
    }
    return Promise.reject(error);
  }
);

export const api = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const { data } = await axiosInstance.post<AuthResponse>('/login', { email, password });

    if (data.success && data.data.token) {
      setToken(data.data.token);
    }

    return data;
  },

  async logout(): Promise<void> {
    try {
      await axiosInstance.post('/logout');
    } finally {
      removeToken();
    }
  },

  async getMe(): Promise<{ success: boolean; data: User }> {
    const { data } = await axiosInstance.get('/me');
    return data;
  },

  async getMenu(): Promise<MenuResponse> {
    const { data } = await axiosInstance.get('/menu');
    return data;
  },

  async getUsers(page: number = 1): Promise<PaginatedResponse<UserWithRoles>> {
    const { data } = await axiosInstance.get(`/users?page=${page}`);
    return data;
  },

  async getUser(id: number): Promise<ApiResponse<UserWithRoles>> {
    const { data } = await axiosInstance.get(`/users/${id}`);
    return data;
  },

  async createUser(userData: CreateUserRequest): Promise<ApiResponse<UserWithRoles>> {
    const { data } = await axiosInstance.post('/users', userData);
    return data;
  },

  async updateUser(id: number, userData: UpdateUserRequest): Promise<ApiResponse<UserWithRoles>> {
    const { data } = await axiosInstance.put(`/users/${id}`, userData);
    return data;
  },

  async deleteUser(id: number): Promise<ApiResponse<null>> {
    const { data } = await axiosInstance.delete(`/users/${id}`);
    return data;
  },

  async assignUserRoles(userId: number, roles: string[]): Promise<ApiResponse<UserWithRoles>> {
    const { data } = await axiosInstance.post(`/users/${userId}/roles`, { roles });
    return data;
  },

  // ==================== Roles ====================
  async getRoles(): Promise<ApiResponse<Role[]>> {
    const { data } = await axiosInstance.get('/roles');
    return data;
  },

  async getRole(id: number): Promise<ApiResponse<Role>> {
    const { data } = await axiosInstance.get(`/roles/${id}`);
    return data;
  },

  async createRole(roleData: CreateRoleRequest): Promise<ApiResponse<Role>> {
    const { data } = await axiosInstance.post('/roles', roleData);
    return data;
  },

  async updateRole(id: number, roleData: UpdateRoleRequest): Promise<ApiResponse<Role>> {
    const { data } = await axiosInstance.put(`/roles/${id}`, roleData);
    return data;
  },

  async deleteRole(id: number): Promise<ApiResponse<null>> {
    const { data } = await axiosInstance.delete(`/roles/${id}`);
    return data;
  },

  async getPermissions(): Promise<ApiResponse<Permission[]>> {
    const { data } = await axiosInstance.get('/permissions');
    return data;
  },
};
