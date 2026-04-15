'use client';

import { useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { MenuItem, MenuCategory } from '@/config/menu';

interface SiderProps {
  title: string;
  menuItems: MenuItem[];
  selectedKey: string;
  openKeys: string[];
  onSelect: (key: string) => void;
  onOpenChange: (keys: string[]) => void;
  categories?: MenuCategory[]; // 分类菜单数据
}

// 分类组件 - 渲染分类标题和其下的导航项
function CategorySection({
  category,
  selectedKey,
  collapsed,
  onSelect,
}: {
  category: MenuCategory;
  selectedKey: string;
  collapsed: boolean;
  onSelect: (key: string) => void;
}) {
  return (
    <div className="category-section mb-4">
      {/* 分类标题 - 灰色字展示 */}
      {!collapsed && (
        <div className="category-label px-6 py-2 text-[11px] text-[#6F7785] font-normal uppercase tracking-wide">
          {category.label}
        </div>
      )}
      
      {/* 分类下的导航项 */}
      <div className="category-items">
        {category.children.map((item) => (
          <NavItemComponent
            key={item.key}
            item={item}
            selectedKey={selectedKey}
            collapsed={collapsed}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}

// 导航项组件 - 用于分类下的简单导航
function NavItemComponent({
  item,
  selectedKey,
  collapsed,
  onSelect,
}: {
  item: MenuItem;
  selectedKey: string;
  collapsed: boolean;
  onSelect: (key: string) => void;
}) {
  const isSelected = selectedKey === item.key;
  const Icon = item.icon;

  return (
    <div
      className={cn(
        "flex items-center h-10 cursor-pointer transition-colors relative",
        // hover 效果
        "hover:bg-[rgba(255,255,255,0.05)]",
        // 选中态：蓝色渐变底色 + 3px 垂直蓝色激活条
        isSelected && [
          "bg-gradient-to-r from-[rgba(28,110,255,0.2)] to-transparent",
          "before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-[#1C6EFF]",
        ]
      )}
      style={{ paddingLeft: collapsed ? 12 : 24 }}
      onClick={() => onSelect(item.key)}
    >
      {/* 图标 */}
      {Icon && !collapsed && (
        <span className="w-4 h-4 shrink-0 flex items-center justify-center mr-3">
          <Icon
            className={cn(
              "w-4 h-4",
              isSelected ? "text-[#1C6EFF]" : "text-[#EDF1F7]"
            )}
          />
        </span>
      )}
      
      {/* 文字 */}
      {!collapsed && (
        <span
          className={cn(
            "text-[13px] transition-colors",
            isSelected ? "text-white font-semibold" : "text-[#EDF1F7] font-normal"
          )}
        >
          {item.label}
        </span>
      )}
      
      {/* 折叠状态下的图标 */}
      {collapsed && Icon && (
        <span className="w-4 h-4 shrink-0 flex items-center justify-center mx-auto">
          <Icon
            className={cn(
              "w-4 h-4",
              isSelected ? "text-[#1C6EFF]" : "text-[#EDF1F7]"
            )}
          />
        </span>
      )}
    </div>
  );
}

// 菜单层级类型
type MenuLevel = 2 | 3 | 4;

// 检查子菜单是否被选中
function isChildSelected(children: MenuItem[], selectedKey: string): boolean {
  for (const child of children) {
    if (child.key === selectedKey) return true;
    if (child.children && isChildSelected(child.children, selectedKey)) return true;
  }
  return false;
}

// 菜单项组件
function MenuItemComponent({
  item,
  level,
  selectedKey,
  openKeys,
  collapsed,
  onSelect,
  onToggle,
}: {
  item: MenuItem;
  level: MenuLevel;
  selectedKey: string;
  openKeys: string[];
  collapsed: boolean;
  onSelect: (key: string) => void;
  onToggle: (key: string) => void;
}) {
  const hasChildren = item.children && item.children.length > 0;
  const isOpen = openKeys.includes(item.key);
  const isSelected = selectedKey === item.key;
  const isParentSelected = hasChildren && isChildSelected(item.children!, selectedKey);
  // 二级菜单的选中状态：自身选中 或 子菜单选中
  const isActive = level === 2 ? (isSelected || isParentSelected) : isSelected;
  const Icon = item.icon;

  // 四级菜单的圆点标识
  const isLevel4 = level === 4;

  // 计算左边距
  const getPaddingLeft = (): number => {
    if (collapsed) return 12;
    switch (level) {
      case 2:
        return 24; // 图标左边距
      case 3:
        return 48; // 与二级文字对齐
      case 4:
        return 60; // 48 + 12 缩进
      default:
        return 24;
    }
  };

  // 点击处理
  const handleClick = () => {
    if (hasChildren) {
      onToggle(item.key);
    } else {
      onSelect(item.key);
    }
  };

  // 二级菜单样式
  if (level === 2) {
    // 根据 aTrust 规范区分两种选中态：
    // 1. 自身选中态（叶子节点）：蓝色渐变底色 + 3px 垂直蓝色激活条
    // 2. 子菜单选中态（父节点）：仅图标和文字变色，无背景
    const isSelfSelected = isSelected && !hasChildren;
    const isChildActive = isParentSelected;

    return (
      <div className="menu-item-level-2">
        <div
          className={cn(
            "flex items-center h-10 cursor-pointer transition-colors relative",
            // hover 效果
            "hover:bg-[rgba(255,255,255,0.05)]",
            // 自身选中态：蓝色渐变底色 + 3px 垂直蓝色激活条
            isSelfSelected && [
              "bg-gradient-to-r from-[rgba(28,110,255,0.2)] to-transparent",
              "before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-[#1C6EFF]",
            ],
            // 子菜单选中态：无背景，保持透明
            isChildActive && "bg-transparent"
          )}
          style={{ paddingLeft: collapsed ? 12 : 0 }}
          onClick={handleClick}
        >
          {/* 图标 */}
          {Icon && !collapsed && (
            <span className="w-4 h-4 shrink-0 flex items-center justify-center ml-6 mr-2">
              <Icon
                className={cn(
                  "w-4 h-4",
                  // 选中态（自身或子菜单）：蓝绿渐变
                  isActive ? "menu-icon-gradient" : "text-[#EDF1F7]"
                )}
              />
            </span>
          )}
          
          {/* 文字 */}
          {!collapsed && (
            <span
              className={cn(
                "text-[13px] transition-colors",
                // 根据 aTrust 规范：选中态字重 600，颜色白色
                isActive ? "text-white font-semibold" : "text-[#EDF1F7] font-normal"
              )}
            >
              {item.label}
            </span>
          )}
          
          {/* 展开/收起图标 */}
          {hasChildren && !collapsed && (
            <ChevronRight
              className={cn(
                "w-4 h-4 ml-auto mr-4 text-[#A1A7B3] transition-transform",
                isOpen && "rotate-90"
              )}
            />
          )}
        </div>
        
        {/* 子菜单 */}
        {hasChildren && isOpen && !collapsed && (
          <div className="menu-children">
            {item.children!.map((child) => (
              <MenuItemComponent
                key={child.key}
                item={child}
                level={3}
                selectedKey={selectedKey}
                openKeys={openKeys}
                collapsed={collapsed}
                onSelect={onSelect}
                onToggle={onToggle}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  // 三级和四级菜单样式
  return (
    <div className="menu-item-level-3-4">
      <div
        className={cn(
          "flex items-center h-8 cursor-pointer transition-colors relative",
          "hover:bg-[rgba(255,255,255,0.05)]",
          // 三级菜单选中态：蓝色渐变背景 + 3px 垂直激活条
          isSelected && [
            "bg-gradient-to-r from-[rgba(28,110,255,0.2)] to-transparent",
            "before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-[#1C6EFF]",
          ]
        )}
        style={{ paddingLeft: getPaddingLeft() }}
        onClick={handleClick}
      >
        {/* 四级菜单圆点 */}
        {isLevel4 && (
          <span className="w-1 h-1 rounded-full bg-[rgba(255,255,255,0.6)] mr-2" />
        )}
        
        {/* 文字 */}
        <span
          className={cn(
            "text-[12px] transition-colors",
            isSelected ? "text-white font-semibold" : "text-[#BEC3CC] font-normal"
          )}
        >
          {item.label}
        </span>
      </div>
      
      {/* 子菜单（四级） */}
      {hasChildren && isOpen && !collapsed && (
        <div className="menu-children">
          {item.children!.map((child) => (
            <MenuItemComponent
              key={child.key}
              item={child}
              level={4}
              selectedKey={selectedKey}
              openKeys={openKeys}
              collapsed={collapsed}
              onSelect={onSelect}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function Sider({
  title,
  menuItems,
  selectedKey,
  openKeys,
  onSelect,
  onOpenChange,
  categories,
}: SiderProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [hoverExpanded, setHoverExpanded] = useState(false);
  
  // 实际展开状态
  const effectiveCollapsed = collapsed && !hoverExpanded;
  
  // 切换展开/收起
  const handleToggle = useCallback((key: string) => {
    const newOpenKeys = openKeys.includes(key)
      ? openKeys.filter((k) => k !== key)
      : [...openKeys, key];
    onOpenChange(newOpenKeys);
  }, [openKeys, onOpenChange]);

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
      {/* SVG 渐变定义 - 用于二级菜单选中态图标 */}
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
          <span className="text-[16px] font-normal text-[#A1A7B3]">
            {title}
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
        {/* 优先渲染分类菜单 */}
        {categories && categories.length > 0 ? (
          <>
            {categories.map((category) => (
              <CategorySection
                key={category.key}
                category={category}
                selectedKey={selectedKey}
                collapsed={effectiveCollapsed}
                onSelect={onSelect}
              />
            ))}
          </>
        ) : (
          // 降级渲染传统菜单
          menuItems.map((item) => (
            <MenuItemComponent
              key={item.key}
              item={item}
              level={2}
              selectedKey={selectedKey}
              openKeys={openKeys}
              collapsed={effectiveCollapsed}
              onSelect={onSelect}
              onToggle={handleToggle}
            />
          ))
        )}
      </nav>
    </aside>
  );
}
