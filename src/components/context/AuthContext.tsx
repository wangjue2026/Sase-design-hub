'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
  token: string | null;
}

interface AuthContextType extends AuthState {
  isGuest: boolean;
  login: (token: string, username: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    username: null,
    token: null,
  });

  // 页面初始化时从 localStorage 恢复登录态
  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    const username = localStorage.getItem('auth_username');
    if (token && username) {
      setAuthState({
        isAuthenticated: true,
        username,
        token,
      });
    }
  }, []);

  const login = useCallback((token: string, username: string) => {
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_username', username);
    setAuthState({
      isAuthenticated: true,
      username,
      token,
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_username');
    setAuthState({
      isAuthenticated: false,
      username: null,
      token: null,
    });
  }, []);

  return (
    <AuthContext.Provider value={{ ...authState, isGuest: !authState.isAuthenticated, login, logout }}>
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
