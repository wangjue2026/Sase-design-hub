'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MenuItem } from '@/config/menu/types';

// 体验指南菜单图标映射
const EXP_GUIDE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'exp-vision': ({ className }) => (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <path d="M8 2L14 6V14H2V6L8 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M6 14V9H10V14" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  ),
  'exp-delivery': ({ className }) => (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <path d="M2 3H10V7H2V3Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M10 4.5H13V13H6V9" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M4 7V10H7" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M11 7H12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M11 9.5H12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M11 12H12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  'exp-data-stats': ({ className }) => (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <rect x="2" y="9" width="3" height="5" rx="0.5" stroke="currentColor" strokeWidth="1.2" />
      <rect x="6.5" y="5" width="3" height="9" rx="0.5" stroke="currentColor" strokeWidth="1.2" />
      <rect x="11" y="2" width="3" height="12" rx="0.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  ),
  'exp-daily-config': ({ className }) => (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 2V4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M8 11.5V14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M2 8H4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M11.5 8H14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  'exp-analysis': ({ className }) => (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  'exp-ops': ({ className }) => (
    <svg className={className} viewBox="0 0 16 16" fill="none">
      <path d="M6.34 2.57L7.26 5.88L4.37 7.98L1.45 6.59L2.37 3.28L6.34 2.57Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M9.66 13.43L8.74 10.12L11.63 8.02L14.55 9.41L13.63 12.72L9.66 13.43Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M5.88 7.26L2.57 6.34" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M10.12 8.74L13.43 9.66" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="8" cy="8" r="1.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  ),
};

interface SiderProps {
  activeKey: string;
  onMenuSelect: (key: string) => void;
  title?: string;
  items: MenuItem[];
}

export default function Sider({ activeKey, onMenuSelect, title = '目录', items }: SiderProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [hoverExpanded, setHoverExpanded] = useState(false);

  const isExpanded = !collapsed || hoverExpanded;
  const width = isExpanded ? 240 : 54;

  const handleSelect = useCallback(
    (key: string) => {
      onMenuSelect(key);
    },
    [onMenuSelect]
  );

  // ESC 键收起侧边栏
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && collapsed) {
        setHoverExpanded(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [collapsed]);

  return (
    <aside
      className="h-full bg-white flex flex-col shrink-0 transition-all duration-200 overflow-hidden relative border-r border-[#E8ECF1]"
      style={{ width }}
      onMouseEnter={() => collapsed && setHoverExpanded(true)}
      onMouseLeave={() => collapsed && setHoverExpanded(false)}
    >
      {/* 标题 */}
      <div className="h-12 flex items-center px-4 border-b border-[#E8ECF1] shrink-0">
        {isExpanded && (
          <span className="text-[13px] font-medium text-[#2F3540] truncate">{title}</span>
        )}
      </div>

      {/* 菜单列表 */}
      <nav className="flex-1 overflow-y-auto py-2">
        {items.map((item) => {
          // 分类标题：灰色字、不可点击、无选中态
          if (item.isCategory) {
            return isExpanded ? (
              <div
                key={item.key}
                className="px-5 py-2 text-[11px] text-[#8B93A1] font-medium uppercase tracking-wider select-none"
              >
                {item.label}
              </div>
            ) : null;
          }

          const isActive = activeKey === item.key;
          const IconComp = item.icon || EXP_GUIDE_ICONS[item.key];

          return (
            <div
              key={item.key}
              onClick={() => !item.disabled && handleSelect(item.key)}
              className={cn(
                'relative flex items-center mx-2 my-0.5 px-3 py-2 rounded-[2px] transition-all duration-150',
                isActive
                  ? 'bg-[#F0EDFF] text-[#4F46E5] cursor-pointer'
                  : item.disabled
                    ? 'text-[#C0C4CC] cursor-not-allowed'
                    : 'text-[#6F7785] hover:text-[#2F3540] hover:bg-[#F7F9FC] cursor-pointer',
                !isExpanded && 'justify-center px-0'
              )}
              title={!isExpanded ? item.label : undefined}
            >
              {/* 左侧图标或圆点 */}
              <span
                className={cn(
                  'w-4 h-4 flex items-center justify-center shrink-0',
                  isExpanded ? 'mr-2.5' : ''
                )}
              >
                {IconComp ? (
                  <IconComp className={cn('w-4 h-4', isActive ? 'text-[#4F46E5]' : item.disabled ? 'text-[#C0C4CC]' : 'text-[#8B93A1]')} />
                ) : (
                  <span
                    className={cn(
                      'w-1.5 h-1.5 rounded-full',
                      isActive ? 'bg-[#4F46E5]' : 'bg-[#C0C4CC]'
                    )}
                  />
                )}
              </span>
              {/* 文字 */}
              {isExpanded && (
                <span className="text-[13px] truncate">{item.label}</span>
              )}
            </div>
          );
        })}
      </nav>

      {/* 折叠按钮 */}
      <div className="h-10 flex items-center justify-center border-t border-[#E8ECF1] shrink-0">
        <button
          onClick={() => {
            setCollapsed(!collapsed);
            setHoverExpanded(false);
          }}
          className="w-6 h-6 flex items-center justify-center rounded hover:bg-[#F7F9FC] transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-3.5 h-3.5 text-[#6F7785]" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5 text-[#6F7785]" />
          )}
        </button>
      </div>
    </aside>
  );
}
