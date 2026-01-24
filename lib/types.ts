export interface User {
  id: number;
  name: string;
  email: string;
  roles: string[];
  permissions: string[];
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
