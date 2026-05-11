'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { UI_COMPONENT_MENU_ITEMS } from '@/config/menu/menu-config';

interface SiderProps {
  activeKey: string;
  onMenuSelect: (key: string) => void;
  title?: string;
}

export default function Sider({ activeKey, onMenuSelect, title = 'UI组件 目录' }: SiderProps) {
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
      className="h-full bg-[#1E2433] flex flex-col shrink-0 transition-all duration-200 overflow-hidden relative"
      style={{ width }}
      onMouseEnter={() => collapsed && setHoverExpanded(true)}
      onMouseLeave={() => collapsed && setHoverExpanded(false)}
    >
      {/* 标题 */}
      <div className="h-12 flex items-center px-4 border-b border-white/10 shrink-0">
        {isExpanded && (
          <span className="text-[13px] font-medium text-white/65 truncate">{title}</span>
        )}
      </div>

      {/* 菜单列表 */}
      <nav className="flex-1 overflow-y-auto py-2">
        {UI_COMPONENT_MENU_ITEMS.map((item) => {
          const isActive = activeKey === item.key;

          return (
            <div
              key={item.key}
              onClick={() => !item.disabled && handleSelect(item.key)}
              className={cn(
                'relative flex items-center mx-2 my-0.5 px-3 py-2 rounded-[4px] cursor-pointer transition-all duration-150',
                isActive
                  ? 'bg-gradient-to-r from-[#1C6EFF]/40 to-[#1C6EFF]/10 text-white'
                  : item.disabled
                    ? 'text-white/25 cursor-not-allowed'
                    : 'text-white/65 hover:text-white/90 hover:bg-white/8',
                !isExpanded && 'justify-center px-0'
              )}
              title={!isExpanded ? item.label : undefined}
            >
              {/* 左侧激活条 */}
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4/5 rounded-r-full bg-[#1C6EFF]" />
              )}
              {/* 图标占位 */}
              <span
                className={cn(
                  'w-4 h-4 flex items-center justify-center shrink-0',
                  isExpanded ? 'mr-2.5' : ''
                )}
              >
                <span
                  className={cn(
                    'w-1.5 h-1.5 rounded-full',
                    isActive ? 'bg-white' : 'bg-white/40'
                  )}
                />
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
      <div className="h-10 flex items-center justify-center border-t border-white/10 shrink-0">
        <button
          onClick={() => {
            setCollapsed(!collapsed);
            setHoverExpanded(false);
          }}
          className="w-6 h-6 flex items-center justify-center rounded hover:bg-white/8 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-3.5 h-3.5 text-white/65" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5 text-white/65" />
          )}
        </button>
      </div>
    </aside>
  );
}
