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
  const isHome = activeNav === 'home';

  const handleNavClick = useCallback(
    (key: string) => {
      if (DISABLED_NAV_KEYS.includes(key)) return;
      onNavChange(key);
    },
    [onNavChange]
  );

  // 导航项排序：首页 → UI组件 → 其他禁用项
  const navOrder = ['home', 'ui-component', 'experience-guide', 'business-rule', 'tools-resource'];
  const sortedNavItems = [...TOP_NAV_ITEMS].sort(
    (a, b) => navOrder.indexOf(a.key) - navOrder.indexOf(b.key)
  );

  return (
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
        <div className={cn(
          'w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300',
          isHome ? 'bg-[#1C6EFF]' : 'bg-[#4F46E5]'
        )}>
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              'text-[15px] font-semibold whitespace-nowrap transition-colors duration-300',
              isHome ? 'text-[#1C6EFF]' : 'text-[#1F2937]'
            )}
          >
            SASE Design Hub
          </span>
          <span
            className={cn(
              'text-[10px] font-normal whitespace-nowrap mt-[3px] tracking-[0.5px] transition-colors duration-300',
              isHome ? 'text-[#1C6EFF]/50' : 'text-[#9CA3AF]'
            )}
          >
            用户体验设计规范平台
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex items-center gap-1">
        {sortedNavItems.map((item) => {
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
                    ? isHome
                      ? 'text-[#B0B5BD]/60 cursor-not-allowed'
                      : 'text-[#B0B5BD] cursor-not-allowed'
                    : isActive
                      ? isHome
                        ? 'text-[#1C6EFF] bg-white/60 shadow-sm'
                        : 'text-[#4F46E5] bg-[#EEF2FF]'
                      : isHome
                        ? 'text-[#4B5563] hover:text-[#1F2937] hover:bg-white/40'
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

      {/* User Avatar */}
      <div className={cn(
        'w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-semibold cursor-pointer transition-colors',
        isHome ? 'bg-[#1C6EFF] text-white' : 'bg-[#22C55E] text-white'
      )}>
        U
      </div>
    </header>
  );
}
