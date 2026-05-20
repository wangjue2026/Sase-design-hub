'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

interface AuthContextType {
  isLoggedIn: boolean;
  userInfo: { username: string; displayName?: string } | null;
  checkSession: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  userInfo: null,
  checkSession: () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState<{ username: string; displayName?: string } | null>(null);

  const checkSession = useCallback(() => {
    fetch('/api/auth/session')
      .then(res => res.json())
      .then(data => {
        setIsLoggedIn(!!data.authenticated);
        setUserInfo(data.user || null);
      })
      .catch(() => {});
  }, []);

  // mount 时检查一次
  useEffect(() => {
    checkSession();
  }, [checkSession]);

  // 监听登录/登出事件
  useEffect(() => {
    const handleAuthChange = () => {
      checkSession();
    };
    window.addEventListener('auth-state-changed', handleAuthChange);
    return () => window.removeEventListener('auth-state-changed', handleAuthChange);
  }, [checkSession]);

  return (
    <AuthContext.Provider value={{ isLoggedIn, userInfo, checkSession }}>
      {children}
    </AuthContext.Provider>
  );
}
