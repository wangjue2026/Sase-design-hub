'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Shield, Home, Compass, BookOpen, Component, Wrench, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TOP_NAV_ITEMS } from '@/config/menu/menu-config';
import LoginDialog from '@/components/auth/LoginDialog';
import ConfirmDialog from '@/components/auth/ConfirmDialog';
import FeedbackPopover from '@/components/feedback/FeedbackPopover';

// 一级导航图标映射
const NAV_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  'experience-guide': Compass,
  'business-rule': BookOpen,
  'ui-component': Component,
  'tools-resource': Wrench,
};

// 禁用的导航项
const DISABLED_NAV_KEYS = ['business-rule', 'tools-resource'];

interface UserInfo {
  username: string;
  displayName?: string;
}

interface HeaderProps {
  activeNav: string;
  onNavChange: (key: string) => void;
  pageName?: string;
}

export default function Header({ activeNav, onNavChange, pageName = '' }: HeaderProps) {
  const [searchValue, setSearchValue] = useState('');
  const [user, setUser] = useState<UserInfo | null>(null);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const isHome = activeNav === 'home';

  // 检查登录状态
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch('/api/auth/session');
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            setUser({ username: data.user.username, displayName: data.user.displayName });
          }
        }
      } catch {
        // 忽略错误
      }
    };
    checkSession();
  }, []);

  // 点击外部关闭下拉框
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowUserDropdown(false);
      }
      if (feedbackRef.current && !feedbackRef.current.contains(e.target as Node)) {
        setShowFeedback(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = useCallback(
    (key: string) => {
      if (DISABLED_NAV_KEYS.includes(key)) return;
      onNavChange(key);
    },
    [onNavChange]
  );

  const handleLoginSuccess = (username: string) => {
    setUser({ username });
    setShowLoginDialog(false);
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // 忽略错误
    }
    setUser(null);
    setShowLogoutConfirm(false);
    setShowUserDropdown(false);
  };

  // 导航项排序：首页 → 体验指南 → UI组件 → 其他禁用项
  const navOrder = ['home', 'experience-guide', 'ui-component', 'business-rule', 'tools-resource'];
  const sortedNavItems = [...TOP_NAV_ITEMS].sort(
    (a, b) => navOrder.indexOf(a.key) - navOrder.indexOf(b.key)
  );

  // 获取用户名首字母作为头像文字
  const avatarText = user ? user.username.charAt(0).toUpperCase() : 'U';

  return (
    <>
      <header
        className={cn(
          'h-14 flex items-center px-5 shrink-0 z-50 transition-all duration-300',
          isHome
            ? 'bg-gradient-to-br from-[#EEF2FF]/95 via-[#F0F4FF]/95 to-[#F8FAFF]/95 border-b border-[#1C6EFF]/8 backdrop-blur-sm'
            : 'bg-white border-b border-[#E1E5EB]'
        )}
      >
        {/* Brand */}
        <div className="flex items-center gap-2.5 mr-10">
          <div className="w-8 h-8 bg-[#4F46E5] rounded-lg flex items-center justify-center">
            <Shield className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="text-[15px] font-semibold whitespace-nowrap text-[#1F2937]">
            SASE Design Hub
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-stretch h-full">
          {sortedNavItems.map((item) => {
            const Icon = NAV_ICONS[item.key];
            const isActive = activeNav === item.key;
            const isDisabled = DISABLED_NAV_KEYS.includes(item.key);
            return (
              <div
                key={item.key}
                className="relative group flex items-center"
              >
                <button
                  onClick={() => handleNavClick(item.key)}
                  className={cn(
                    'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors',
                    isDisabled
                      ? isHome
                        ? 'text-[#B0B5BD]/60 cursor-not-allowed'
                        : 'text-[#B0B5BD] cursor-not-allowed'
                      : isActive
                        ? isHome
                          ? 'text-[#1C6EFF]'
                          : 'text-[#1C6EFF]'
                        : isHome
                          ? 'text-[#4B5563] hover:text-[#1F2937]'
                          : 'text-[#6B7280] hover:text-[#374151]'
                  )}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {item.label}
                </button>
                {/* Active underline - flush to header bottom */}
                {isActive && !isDisabled && (
                  <div className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#1C6EFF] rounded-full" />
                )}
                {/* Tooltip for disabled items */}
                {isDisabled && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#1F2937] text-white text-[11px] rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    敬请期待
                    <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-[#1F2937]" />
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search */}
        <div className="relative mr-3">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="搜索规范、组件或资源..."
            className={cn(
              'w-64 h-8 pl-8 pr-3 rounded-lg text-[12px] text-[#374151] placeholder:text-[#9CA3AF] border border-transparent focus:outline-none transition-colors',
              isHome
                ? 'bg-white/50 focus:bg-white/80 focus:border-[#1C6EFF]/30'
                : 'bg-[#F3F4F6] focus:border-[#4F46E5]'
            )}
          />
          <svg
            className={cn(
              'absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5',
              isHome ? 'text-[#1C6EFF]/50' : 'text-[#9CA3AF]'
            )}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Feedback Button */}
        <div className="relative" ref={feedbackRef}>
          <button
            onClick={() => setShowFeedback(!showFeedback)}
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded text-[13px] font-medium transition-colors',
              isHome ? 'text-[#4FA1FF] hover:bg-white/10' : 'text-[#1C6EFF] hover:bg-[#EDF1F7]'
            )}
          >
            <img src="/feedback-icon.svg" alt="反馈" width={16} height={16} className="inline-block" />
            <span>建议反馈</span>
          </button>

          {showFeedback && (
            <FeedbackPopover
              pageName={pageName}
              onClose={() => setShowFeedback(false)}
            />
          )}
        </div>

        {/* User Area */}
        {user ? (
          /* 已登录：头像 + hover下拉框 */
          <div className="relative" ref={dropdownRef}>
            <div
              className="flex items-center gap-1.5 cursor-pointer group"
              onClick={() => setShowUserDropdown(!showUserDropdown)}
            >
              <div className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold transition-colors',
                isHome ? 'bg-[#1C6EFF] text-white' : 'bg-[#1C6EFF] text-white'
              )}>
                {avatarText}
              </div>
              <ChevronDown className={cn(
                'w-3 h-3 text-[#6F7785] transition-transform',
                showUserDropdown && 'rotate-180'
              )} />
            </div>

            {/* 用户下拉框 */}
            {showUserDropdown && (
              <div
                className="absolute right-0 top-full mt-1 w-[180px] bg-white rounded-[2px] py-1 z-[100]"
                style={{ boxShadow: '0 4px 16px rgba(30, 35, 43, 0.14)' }}
              >
                <div className="px-4 py-2.5 border-b border-[#EDF1F7]">
                  <div className="text-[12px] text-[#6F7785]">当前用户</div>
                  <div className="text-[13px] font-semibold text-[#2F3540] mt-0.5">{user.username}</div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowUserDropdown(false);
                    setShowLogoutConfirm(true);
                  }}
                  className="w-full px-4 py-2.5 text-[13px] text-[#CF171D] text-left hover:bg-[#F7F9FC] transition-colors"
                >
                  退出登录
                </button>
              </div>
            )}
          </div>
        ) : (
          /* 未登录：登录按钮 */
          <button
            onClick={() => setShowLoginDialog(true)}
            className={cn(
              'h-8 px-4 text-[13px] font-medium rounded-[2px] transition-colors',
              isHome
                ? 'bg-white/15 text-white hover:bg-white/25 active:bg-white/10'
                : 'bg-[#EDF1F7] text-[#2F3540] hover:bg-[#D3D7DE] active:bg-[#B8BCC4]'
            )}
          >
            登录
          </button>
        )}
      </header>

      {/* 登录弹窗 */}
      <LoginDialog
        open={showLoginDialog}
        onClose={() => setShowLoginDialog(false)}
        onSuccess={handleLoginSuccess}
      />

      {/* 退出确认弹窗 */}
      <ConfirmDialog
        open={showLogoutConfirm}
        title="退出登录"
        content="确定要退出当前账号吗？"
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </>
  );
}
