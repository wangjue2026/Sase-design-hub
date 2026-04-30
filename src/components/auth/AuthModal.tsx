'use client';

import { useState, useCallback } from 'react';
import { useAuth } from '@/components/context/AuthContext';
import { X, Eye, EyeOff, Loader2, User, Lock } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'login' | 'register';

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { login } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>('login');

  // 登录表单
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginErrors, setLoginErrors] = useState<Record<string, string>>({});
  const [loginLoading, setLoginLoading] = useState(false);

  // 注册表单
  const [registerForm, setRegisterForm] = useState({
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [registerErrors, setRegisterErrors] = useState<Record<string, string>>({});
  const [registerLoading, setRegisterLoading] = useState(false);
  const [usernameChecking, setUsernameChecking] = useState(false);
  const [usernameExists, setUsernameExists] = useState(false);

  // 密码可见性
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const switchTab = useCallback((tab: TabType) => {
    setActiveTab(tab);
    // 切换时清空表单
    if (tab === 'login') {
      setLoginForm({ username: '', password: '' });
      setLoginErrors({});
      setShowLoginPassword(false);
    } else {
      setRegisterForm({ username: '', password: '', confirmPassword: '' });
      setRegisterErrors({});
      setUsernameExists(false);
      setShowRegisterPassword(false);
      setShowConfirmPassword(false);
    }
  }, []);

  // 登录提交
  const handleLogin = useCallback(async () => {
    const errors: Record<string, string> = {};
    if (!loginForm.username.trim()) errors.username = '请输入账号';
    if (!loginForm.password) errors.password = '请输入密码';

    if (Object.keys(errors).length > 0) {
      setLoginErrors(errors);
      return;
    }

    setLoginLoading(true);
    setLoginErrors({});

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginForm.username.trim(),
          password: loginForm.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setLoginErrors({ general: data.error || '登录失败' });
        return;
      }

      login(data.token, data.username);
      onClose();
    } catch {
      setLoginErrors({ general: '网络错误，请稍后重试' });
    } finally {
      setLoginLoading(false);
    }
  }, [loginForm, login, onClose]);

  // 账号唯一性校验
  const checkUsername = useCallback(async (username: string) => {
    if (!username.trim()) return;

    setUsernameChecking(true);
    try {
      const res = await fetch(`/api/auth/check?username=${encodeURIComponent(username.trim())}`);
      const data = await res.json();

      if (data.exists) {
        setUsernameExists(true);
        setRegisterErrors((prev) => ({ ...prev, username: '该账号已被注册' }));
      } else {
        setUsernameExists(false);
        setRegisterErrors((prev) => {
          const next = { ...prev };
          delete next.username;
          return next;
        });
      }
    } catch {
      setRegisterErrors((prev) => ({ ...prev, username: '校验失败，请稍后重试' }));
    } finally {
      setUsernameChecking(false);
    }
  }, []);

  // 注册提交
  const handleRegister = useCallback(async () => {
    const errors: Record<string, string> = {};
    const { username, password, confirmPassword } = registerForm;

    if (!username.trim()) {
      errors.username = '请输入账号';
    } else if (username.trim().length < 4 || username.trim().length > 20) {
      errors.username = '账号长度应为4~20个字符';
    } else if (!/^[a-zA-Z0-9_]+$/.test(username.trim())) {
      errors.username = '账号仅支持字母、数字和下划线';
    }

    if (!password) {
      errors.password = '请输入密码';
    } else if (password.length < 6) {
      errors.password = '密码长度不能少于6位';
    } else if (!password.trim()) {
      errors.password = '密码不能为纯空格';
    }

    if (!confirmPassword) {
      errors.confirmPassword = '请再次输入密码';
    } else if (password !== confirmPassword) {
      errors.confirmPassword = '两次输入的密码不一致';
    }

    if (usernameExists) {
      errors.username = '该账号已被注册';
    }

    if (Object.keys(errors).length > 0) {
      setRegisterErrors(errors);
      return;
    }

    setRegisterLoading(true);
    setRegisterErrors({});

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setRegisterErrors({ general: data.error || '注册失败' });
        return;
      }

      // 注册成功自动登录
      login(data.token, data.username);
      onClose();
    } catch {
      setRegisterErrors({ general: '网络错误，请稍后重试' });
    } finally {
      setRegisterLoading(false);
    }
  }, [registerForm, usernameExists, login, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-[400px] rounded bg-white shadow-lg">
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 text-[#6F7785] hover:text-[#2F3540] transition-colors"
        >
          <X size={18} />
        </button>

        {/* 标签页 */}
        <div className="flex border-b border-[#D3D7DE]">
          <button
            onClick={() => switchTab('login')}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              activeTab === 'login'
                ? 'text-[#1C6EFF] border-b-2 border-[#1C6EFF]'
                : 'text-[#6F7785] hover:text-[#2F3540]'
            }`}
          >
            登录
          </button>
          <button
            onClick={() => switchTab('register')}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              activeTab === 'register'
                ? 'text-[#1C6EFF] border-b-2 border-[#1C6EFF]'
                : 'text-[#6F7785] hover:text-[#2F3540]'
            }`}
          >
            注册
          </button>
        </div>

        <div className="p-6">
          {/* 登录表单 */}
          {activeTab === 'login' && (
            <div className="space-y-4">
              {loginErrors.general && (
                <div className="rounded bg-[#FFF1F0] px-3 py-2 text-sm text-[#CF171D]">
                  {loginErrors.general}
                </div>
              )}

              <div>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6F7785]" />
                  <input
                    type="text"
                    placeholder="请输入账号"
                    value={loginForm.username}
                    onChange={(e) => {
                      setLoginForm((prev) => ({ ...prev, username: e.target.value }));
                      if (loginErrors.username) setLoginErrors((prev) => { const n = {...prev}; delete n.username; return n; });
                    }}
                    className={`w-full h-9 pl-9 pr-3 text-sm rounded border ${
                      loginErrors.username ? 'border-[#CF171D]' : 'border-[#D3D7DE]'
                    } focus:border-[#1C6EFF] focus:outline-none transition-colors`}
                  />
                </div>
                {loginErrors.username && (
                  <p className="mt-1 text-xs text-[#CF171D]">{loginErrors.username}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6F7785]" />
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    placeholder="请输入密码"
                    value={loginForm.password}
                    onChange={(e) => {
                      setLoginForm((prev) => ({ ...prev, password: e.target.value }));
                      if (loginErrors.password) setLoginErrors((prev) => { const n = {...prev}; delete n.password; return n; });
                    }}
                    className={`w-full h-9 pl-9 pr-9 text-sm rounded border ${
                      loginErrors.password ? 'border-[#CF171D]' : 'border-[#D3D7DE]'
                    } focus:border-[#1C6EFF] focus:outline-none transition-colors`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F7785] hover:text-[#2F3540]"
                  >
                    {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {loginErrors.password && (
                  <p className="mt-1 text-xs text-[#CF171D]">{loginErrors.password}</p>
                )}
              </div>

              <button
                onClick={handleLogin}
                disabled={loginLoading}
                className="w-full h-9 rounded bg-[#1C6EFF] text-white text-sm font-medium hover:bg-[#4FA1FF] active:bg-[#1458CC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                {loginLoading ? <Loader2 size={16} className="animate-spin" /> : '登录'}
              </button>
            </div>
          )}

          {/* 注册表单 */}
          {activeTab === 'register' && (
            <div className="space-y-4">
              {registerErrors.general && (
                <div className="rounded bg-[#FFF1F0] px-3 py-2 text-sm text-[#CF171D]">
                  {registerErrors.general}
                </div>
              )}

              <div>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6F7785]" />
                  <input
                    type="text"
                    placeholder="请输入账号"
                    value={registerForm.username}
                    onChange={(e) => {
                      setRegisterForm((prev) => ({ ...prev, username: e.target.value }));
                      setUsernameExists(false);
                      if (registerErrors.username) setRegisterErrors((prev) => { const n = {...prev}; delete n.username; return n; });
                    }}
                    onBlur={() => checkUsername(registerForm.username)}
                    className={`w-full h-9 pl-9 pr-9 text-sm rounded border ${
                      registerErrors.username ? 'border-[#CF171D]' : 'border-[#D3D7DE]'
                    } focus:border-[#1C6EFF] focus:outline-none transition-colors`}
                  />
                  {usernameChecking && (
                    <Loader2 size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F7785] animate-spin" />
                  )}
                </div>
                {registerErrors.username && (
                  <p className="mt-1 text-xs text-[#CF171D]">{registerErrors.username}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6F7785]" />
                  <input
                    type={showRegisterPassword ? 'text' : 'password'}
                    placeholder="请输入密码"
                    value={registerForm.password}
                    onChange={(e) => {
                      setRegisterForm((prev) => ({ ...prev, password: e.target.value }));
                      if (registerErrors.password) setRegisterErrors((prev) => { const n = {...prev}; delete n.password; return n; });
                    }}
                    className={`w-full h-9 pl-9 pr-9 text-sm rounded border ${
                      registerErrors.password ? 'border-[#CF171D]' : 'border-[#D3D7DE]'
                    } focus:border-[#1C6EFF] focus:outline-none transition-colors`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F7785] hover:text-[#2F3540]"
                  >
                    {showRegisterPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {registerErrors.password && (
                  <p className="mt-1 text-xs text-[#CF171D]">{registerErrors.password}</p>
                )}
              </div>

              <div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6F7785]" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="请再次输入密码"
                    value={registerForm.confirmPassword}
                    onChange={(e) => {
                      setRegisterForm((prev) => ({ ...prev, confirmPassword: e.target.value }));
                      if (registerErrors.confirmPassword) setRegisterErrors((prev) => { const n = {...prev}; delete n.confirmPassword; return n; });
                    }}
                    className={`w-full h-9 pl-9 pr-9 text-sm rounded border ${
                      registerErrors.confirmPassword ? 'border-[#CF171D]' : 'border-[#D3D7DE]'
                    } focus:border-[#1C6EFF] focus:outline-none transition-colors`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6F7785] hover:text-[#2F3540]"
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {registerErrors.confirmPassword && (
                  <p className="mt-1 text-xs text-[#CF171D]">{registerErrors.confirmPassword}</p>
                )}
              </div>

              <button
                onClick={handleRegister}
                disabled={registerLoading}
                className="w-full h-9 rounded bg-[#1C6EFF] text-white text-sm font-medium hover:bg-[#4FA1FF] active:bg-[#1458CC] disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                {registerLoading ? <Loader2 size={16} className="animate-spin" /> : '注册'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
