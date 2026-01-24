'use client';

import { createContext, useContext, useEffect, useState, useCallback, useRef, useMemo, ReactNode } from 'react';
import { api } from '@/lib/api';
import { User, MenuItem } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  menu: MenuItem[];
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  can: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchAttempted = useRef(false);

  const fetchUser = useCallback(async () => {
    // Prevent multiple fetch attempts
    if (fetchAttempted.current) return;
    fetchAttempted.current = true;

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setIsLoading(false);
        return;
      }

      const [userResponse, menuResponse] = await Promise.all([
        api.getMe(),
        api.getMenu(),
      ]);

      setUser(userResponse.data);
      setMenu(menuResponse.data);
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to authenticate';
      setError(errorMessage);
      // Clear invalid token
      localStorage.removeItem('token');
      document.cookie = 'token=; path=/; max-age=0; SameSite=Lax';
      setUser(null);
      setMenu([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const login = async (email: string, password: string) => {
    setError(null);
    const response = await api.login(email, password);
    setUser(response.data.user);
    const menuResponse = await api.getMenu();
    setMenu(menuResponse.data);
    // Reset fetch attempted to allow re-fetching if needed
    fetchAttempted.current = false;
  };

  const logout = async () => {
    await api.logout();
    setUser(null);
    setMenu([]);
  };

  const can = (permission: string): boolean => {
    return user?.permissions.includes(permission) ?? false;
  };

  const hasRole = (role: string): boolean => {
    return user?.roles.includes(role) ?? false;
  };

  const value = useMemo(() => ({
    user,
    menu,
    isLoading,
    isAuthenticated: !!user,
    error,
    login,
    logout,
    can,
    hasRole,
  }), [user, menu, isLoading, error, login, logout, can, hasRole]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
