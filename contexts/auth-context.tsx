'use client';

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react';
import { api } from '@/lib/api';
import { User, MenuItem } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  menu: MenuItem[];
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  can: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !!localStorage.getItem('token');
  });

  useEffect(() => {
    if (!isLoading) return;

    Promise.all([api.getMe(), api.getMenu()])
      .then(([userRes, menuRes]) => {
        setUser(userRes.data);
        setMenu(menuRes.data);
      })
      .catch(() => {
        setUser(null);
        setMenu([]);
      })
      .finally(() => setIsLoading(false));
  }, [isLoading]);

  const login = useCallback(async (email: string, password: string) => {
    const response = await api.login(email, password);
    setUser(response.data.user);
    const menuResponse = await api.getMenu();
    setMenu(menuResponse.data);
  }, []);

  const logout = useCallback(async () => {
    await api.logout();
    setUser(null);
    setMenu([]);
  }, []);

  const can = useCallback((permission: string): boolean => {
    return user?.permissions.includes(permission) ?? false;
  }, [user]);

  const hasRole = useCallback((role: string): boolean => {
    return user?.roles.includes(role) ?? false;
  }, [user]);

  return (
    <AuthContext.Provider value={{
      user,
      menu,
      isLoading,
      isAuthenticated: !!user,
      login,
      logout,
      can,
      hasRole,
    }}>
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
