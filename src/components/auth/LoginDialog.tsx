'use client';

import { useState } from 'react';
import { X, Eye, EyeOff, Loader2 } from 'lucide-react';

interface LoginDialogProps {
  open: boolean;
  onClose: () => void;
  onLoginSuccess: (user: { username: string; displayName: string }) => void;
}

export default function LoginDialog({ open, onClose, onLoginSuccess }: LoginDialogProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!username.trim()) {
      setError('请输入用户名');
      return;
    }
    if (!password.trim()) {
      setError('请输入密码');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();

      if (data.success && data.user) {
        onLoginSuccess(data.user);
        setUsername('');
        setPassword('');
        setError('');
        onClose();
      } else {
        setError(data.error || '登录失败');
      }
    } catch {
      setError('网络错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setUsername('');
    setPassword('');
    setError('');
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.45)' }}
      onClick={handleBackdropClick}
    >
      <div
        className="bg-white rounded-lg shadow-lg w-[400px]"
        style={{ boxShadow: '0 4px 16px rgba(30, 35, 43, 0.14)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-2">
          <h2 className="text-[18px] font-semibold text-[#2F3540]">
            登录SASE Design Hub
          </h2>
          <button
            onClick={handleCancel}
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-[#EDF1F7] text-[#6F7785] transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Description */}
        <div className="px-6 pb-4">
          <p className="text-[13px] text-[#8B93A1] leading-5">
            用于上传资源、查看评价等管理功能，有需要请联系杨友皓24305
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 pb-6">
          {/* Username */}
          <div className="mb-4">
            <label className="block text-[13px] text-[#2F3540] mb-1.5 font-medium">
              用户名
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError(''); }}
              placeholder="请输入用户名"
              className="w-full h-[32px] px-3 text-[13px] text-[#2F3540] bg-white border border-[#D3D7DE] rounded-[2px] outline-none focus:border-[#1C6EFF] transition-colors placeholder:text-[#A1A7B3]"
              autoFocus
              disabled={loading}
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-[13px] text-[#2F3540] mb-1.5 font-medium">
              密码
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="请输入密码"
                className="w-full h-[32px] px-3 pr-9 text-[13px] text-[#2F3540] bg-white border border-[#D3D7DE] rounded-[2px] outline-none focus:border-[#1C6EFF] transition-colors placeholder:text-[#A1A7B3]"
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center text-[#6F7785] hover:text-[#2F3540] transition-colors"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-4 text-[12px] text-[#CF171D] leading-5">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="flex items-center justify-end gap-2 mt-6">
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="h-[32px] px-4 text-[13px] text-[#2F3540] bg-white border border-[#D3D7DE] rounded-[2px] hover:bg-[#F7F9FC] transition-colors disabled:opacity-50"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={loading}
              className="h-[32px] px-4 text-[13px] text-white bg-[#1C6EFF] rounded-[2px] hover:bg-[#4FA1FF] active:bg-[#1458CC] transition-colors disabled:opacity-50 flex items-center gap-1.5"
            >
              {loading && <Loader2 size={14} className="animate-spin" />}
              确定
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
