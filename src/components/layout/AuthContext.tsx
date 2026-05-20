'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface AuthContextType {
  isLoggedIn: boolean;
  userInfo: { username: string; displayName?: string } | null;
  login: (user: { username: string; displayName?: string }) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  userInfo: null,
  login: () => {},
  logout: () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

// localStorage key
const AUTH_KEY = 'sase_auth_user';

function readAuthFromStorage(): { username: string; displayName?: string } | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userInfo, setUserInfo] = useState<{ username: string; displayName?: string } | null>(null);

  // mount 时从 localStorage 读取
  useEffect(() => {
    const stored = readAuthFromStorage();
    if (stored) {
      setUserInfo(stored);
    }
  }, []);

  const login = useCallback((user: { username: string; displayName?: string }) => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    setUserInfo(user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY);
    setUserInfo(null);
  }, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn: !!userInfo, userInfo, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
