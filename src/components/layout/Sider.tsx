'use client';

import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, User, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MenuItem } from '@/config/menu';
import { useAuth } from '@/components/context/AuthContext';

interface SiderProps {
  title: string;
  menuItems: MenuItem[];
  selectedKey: string;
  openKeys: string[];
  onSelect: (key: string) => void;
  onOpenChange: (keys: string[]) => void;
  onLoginClick?: () => void;
  onLogout?: () => void;
  isGuest?: boolean;
  username?: string;
}

// 分类标题组件 - 灰色展示
function CategoryTitle({ label }: { label: string }) {
  return (
    <div className="category-title">
      <span className="text-[11px] text-[#6F7785] font-normal uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

// 导航项组件
function NavItem({
  item,
  selectedKey,
  onSelect,
}: {
  item: MenuItem;
  selectedKey: string;
  onSelect: (key: string) => void;
}) {
  const isSelected = selectedKey === item.key;

  return (
    <div
      className={cn(
        "nav-item",
        "flex items-center h-9 px-3 cursor-pointer transition-colors relative",
        // 选中态：蓝色渐变底色 + 3px 垂直蓝色激活条
        isSelected && [
          "bg-gradient-to-r from-[rgba(28,110,255,0.2)] to-transparent",
          "before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-[#1C6EFF]",
        ],
        // 非选中态：hover 效果
        !isSelected && "hover:bg-[rgba(255,255,255,0.05)]"
      )}
      onClick={() => onSelect(item.key)}
    >
      <span
        className={cn(
          "text-[13px] transition-colors",
          isSelected ? "text-white font-semibold" : "text-[#EDF1F7] font-normal"
        )}
      >
        {item.label}
      </span>
    </div>
  );
}

export function Sider({
  menuItems,
  selectedKey,
  onSelect,
  onLoginClick,
  onLogout,
  isGuest = true,
  username,
}: SiderProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [hoverExpanded, setHoverExpanded] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  // 实际展开状态
  const effectiveCollapsed = collapsed && !hoverExpanded;
  
  // 按分类分组菜单项
  const groupedMenuItems = useMemo(() => {
    const groups: { category: string; items: MenuItem[] }[] = [];
    const categoryMap = new Map<string, MenuItem[]>();
    
    menuItems.forEach(item => {
      const category = item.category || '';
      if (!categoryMap.has(category)) {
        categoryMap.set(category, []);
      }
      categoryMap.get(category)!.push(item);
    });
    
    categoryMap.forEach((items, category) => {
      groups.push({ category, items });
    });
    
    return groups;
  }, [menuItems]);
  
  return (
    <aside
      className={cn(
        "aTrust-sider h-full bg-[#272E38] flex flex-col transition-all duration-300",
        "border-r border-[#1E2530]"
      )}
      style={{ width: effectiveCollapsed ? 54 : 240 }}
      onMouseEnter={() => collapsed && setHoverExpanded(true)}
      onMouseLeave={() => setHoverExpanded(false)}
    >
      {/* SVG 渐变定义 */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="aTrust-menu-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1C6EFF" />
            <stop offset="100%" stopColor="#6DD405" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* 顶部标题栏 - 48px 高度 */}
      <div className="sider-header h-12 flex items-center justify-between px-4 border-b border-[#1E2530]">
        {!effectiveCollapsed && (
          <span className="text-[14px] font-medium text-white">
            SASE零信任体验规范
          </span>
        )}
        <button
          className={cn(
            "p-1.5 hover:bg-[rgba(255,255,255,0.05)] rounded transition-colors",
            effectiveCollapsed && "mx-auto"
          )}
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-[#A1A7B3]" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-[#A1A7B3]" />
          )}
        </button>
      </div>
      
      {/* 菜单区域 */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-2 scrollbar-thin scrollbar-thumb-[#3A424D] scrollbar-track-transparent">
        {groupedMenuItems.map((group) => (
          <div key={group.category}>
            {/* 分类标题 - 灰色展示 */}
            {!effectiveCollapsed && (
              <div className="px-4 py-2 mt-2 first:mt-0">
                <CategoryTitle label={group.category} />
              </div>
            )}
            
            {/* 该分类下的导航项 */}
            {group.items.map((item) => (
              <NavItem
                key={item.key}
                item={item}
                selectedKey={selectedKey}
                onSelect={onSelect}
              />
            ))}
          </div>
        ))}
      </nav>
      {/* 用户信息区域 */}
      <div className="relative border-t border-[#1E2530]">
        <div
          className={cn(
            "flex items-center gap-3 cursor-pointer hover:bg-[rgba(255,255,255,0.05)] transition-colors",
            effectiveCollapsed ? "justify-center py-3" : "px-4 py-3"
          )}
          onClick={() => {
            if (isGuest) {
              onLoginClick();
            } else {
              setShowUserMenu(!showUserMenu);
            }
          }}
        >
          <div className={cn(
            "w-7 h-7 rounded-full flex items-center justify-center shrink-0",
            isGuest ? "bg-[#3A424D]" : "bg-[#1C6EFF]"
          )}>
            <User className="w-4 h-4 text-white" />
          </div>
          {!effectiveCollapsed && (
            <span className="text-[13px] text-[#A1A7B3] truncate">
              {isGuest ? '游客' : username}
            </span>
          )}
        </div>
        
        {/* 已登录用户下拉菜单 */}
        {showUserMenu && !isGuest && (
          <div className="absolute bottom-full left-0 right-0 mb-1 mx-2 bg-[#2F3540] rounded shadow-lg border border-[#3A424D] z-50">
            <button
              className="flex items-center gap-2 w-full px-4 py-2.5 text-[13px] text-[#A1A7B3] hover:bg-[rgba(255,255,255,0.05)] hover:text-white transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                onLogout();
                setShowUserMenu(false);
              }}
            >
              <LogOut className="w-4 h-4" />
              退出登录
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
