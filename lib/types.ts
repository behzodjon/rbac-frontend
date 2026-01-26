export interface Permission {
  id: number;
  name: string;
  guard_name?: string;
}

export interface Role {
  id: number;
  name: string;
  guard_name?: string;
  permissions: Permission[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  roles: string[];
  permissions: string[];
}

export interface UserWithRoles {
  id: number;
  name: string;
  email: string;
  email_verified_at?: string | null;
  created_at?: string;
  updated_at?: string;
  roles: Role[];
}

export interface PaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: {
    data: T[];
    current_page: number;
    from: number | null;
    last_page: number;
    per_page: number;
    to: number | null;
    total: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
  roles?: string[];
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  password?: string;
  roles?: string[];
}

export interface CreateRoleRequest {
  name: string;
  permissions?: string[];
}

export interface UpdateRoleRequest {
  name?: string;
  permissions?: string[];
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: User;
    token: string;
  };
  message: string;
}

export interface MenuItem {
  name: string;
  path: string;
  icon: string;
  children?: MenuItem[];
}

export interface MenuResponse {
  success: boolean;
  data: MenuItem[];
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
}
