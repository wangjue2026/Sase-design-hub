'use client';

import { useState, useCallback } from 'react';
import { Shield, Home, Compass, BookOpen, Component, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TOP_NAV_ITEMS } from '@/config/menu/menu-config';

// 一级导航图标映射
const NAV_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  'experience-guide': Compass,
  'business-rule': BookOpen,
  'ui-component': Component,
  'tools-resource': Wrench,
};

// 禁用的导航项
const DISABLED_NAV_KEYS = ['experience-guide', 'business-rule', 'tools-resource'];

interface HeaderProps {
  activeNav: string;
  onNavChange: (key: string) => void;
}

export default function Header({ activeNav, onNavChange }: HeaderProps) {
  const [searchValue, setSearchValue] = useState('');

  const handleNavClick = useCallback(
    (key: string) => {
      if (DISABLED_NAV_KEYS.includes(key)) return;
      onNavChange(key);
    },
    [onNavChange]
  );

  // 分离导航项：首页和禁用项在左侧，UI组件在右侧
  const leftNavItems = TOP_NAV_ITEMS.filter((item) => item.key !== 'ui-component');
  const rightNavItem = TOP_NAV_ITEMS.find((item) => item.key === 'ui-component');

  return (
    <header className="h-14 bg-white border-b border-[#E1E5EB] flex items-center px-5 shrink-0 z-50">
      {/* Brand */}
      <div className="flex items-center gap-2.5 mr-10">
        <div className="w-8 h-8 bg-[#4F46E5] rounded-lg flex items-center justify-center">
          <Shield className="w-4.5 h-4.5 text-white" />
        </div>
        <span className="text-[15px] font-semibold text-[#1F2937] whitespace-nowrap">
          SASE Design Hub
        </span>
      </div>

      {/* Left Navigation (首页 + 禁用项) */}
      <nav className="flex items-center gap-1">
        {leftNavItems.map((item) => {
          const Icon = NAV_ICONS[item.key];
          const isActive = activeNav === item.key;
          const isDisabled = DISABLED_NAV_KEYS.includes(item.key);
          return (
            <div
              key={item.key}
              className="relative group"
            >
              <button
                onClick={() => handleNavClick(item.key)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors',
                  isDisabled
                    ? 'text-[#B0B5BD] cursor-not-allowed'
                    : isActive
                      ? 'text-[#4F46E5] bg-[#EEF2FF]'
                      : 'text-[#6B7280] hover:text-[#374151] hover:bg-[#F9FAFB]'
                )}
              >
                {Icon && <Icon className="w-4 h-4" />}
                {item.label}
              </button>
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

      {/* Right Navigation (UI组件) */}
      {rightNavItem && (() => {
        const Icon = NAV_ICONS[rightNavItem.key];
        const isActive = activeNav === rightNavItem.key;
        return (
          <button
            onClick={() => handleNavClick(rightNavItem.key)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors mr-3',
              isActive
                ? 'text-[#4F46E5] bg-[#EEF2FF]'
                : 'text-[#6B7280] hover:text-[#374151] hover:bg-[#F9FAFB]'
            )}
          >
            {Icon && <Icon className="w-4 h-4" />}
            {rightNavItem.label}
          </button>
        );
      })()}

      {/* Search */}
      <div className="relative mr-3">
        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="搜索规范、组件或资源..."
          className="w-64 h-8 pl-8 pr-3 bg-[#F3F4F6] rounded-lg text-[12px] text-[#374151] placeholder:text-[#9CA3AF] border border-transparent focus:border-[#4F46E5] focus:outline-none transition-colors"
        />
        <svg
          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF]"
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

      {/* User Avatar */}
      <div className="w-8 h-8 rounded-full bg-[#22C55E] flex items-center justify-center text-white text-[12px] font-semibold cursor-pointer">
        U
      </div>
    </header>
  );
}
