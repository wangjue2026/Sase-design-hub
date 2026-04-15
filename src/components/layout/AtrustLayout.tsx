'use client';

import { useState, useCallback, useEffect, useMemo } from 'react';
import { Header } from './Header';
import { Sider } from './Sider';
import { ZeroTrustLogPage } from '@/components/pages/ZeroTrustLogPage';
import { DlpLogPage } from '@/components/pages/DlpLogPage';
import {
  menuConfig,
  filterTopMenusBySubscription,
  filterMenuItemsBySubscription,
  findFirstLeafNode,
  getAllParentKeys,
  type SubscriptionMode,
  type MenuHistory,
} from '@/config/menu';

interface AtrustLayoutProps {
  children?: React.ReactNode;
}

export function AtrustLayout({ children }: AtrustLayoutProps) {
  // 订阅模式
  const [subscriptionMode, setSubscriptionMode] = useState<SubscriptionMode>('full');
  
  // 当前一级菜单 - 默认选中"审计中心"
  const [currentTopKey, setCurrentTopKey] = useState<string>('audit-center');
  
  // 选中的叶子节点 - 默认选中"零信任安全接入日志"
  const [selectedKey, setSelectedKey] = useState<string>('zero-trust-log');
  
  // 展开的菜单 keys
  const [openKeys, setOpenKeys] = useState<string[]>(['zero-trust-log']);
  
  // 菜单历史状态（记忆每个一级菜单下最后选中的叶子节点）
  const [menuHistory, setMenuHistory] = useState<MenuHistory>({});
  
  // 根据订阅模式过滤一级菜单
  const filteredTopMenus = useMemo(() => {
    return filterTopMenusBySubscription(menuConfig, subscriptionMode);
  }, [subscriptionMode]);
  
  // 获取当前一级菜单的子菜单
  const currentTopMenu = useMemo(() => {
    return filteredTopMenus.find((menu) => menu.key === currentTopKey);
  }, [filteredTopMenus, currentTopKey]);
  
  // 根据订阅模式过滤子菜单
  const filteredMenuItems = useMemo(() => {
    if (!currentTopMenu) return [];
    return filterMenuItemsBySubscription(currentTopMenu.children, subscriptionMode, currentTopMenu);
  }, [currentTopMenu, subscriptionMode]);
  
  // 初始化：激活第一个叶子节点
  useEffect(() => {
    if (filteredMenuItems.length > 0 && !selectedKey) {
      const firstLeaf = findFirstLeafNode(filteredMenuItems);
      if (firstLeaf) {
        setSelectedKey(firstLeaf);
        setOpenKeys(getAllParentKeys(firstLeaf, filteredMenuItems));
      }
    }
  }, [filteredMenuItems, selectedKey]);
  
  // 处理订阅模式切换
  const handleSubscriptionChange = useCallback((mode: SubscriptionMode) => {
    // 保存当前菜单状态
    setMenuHistory((prev) => ({
      ...prev,
      [currentTopKey]: selectedKey,
    }));
    
    setSubscriptionMode(mode);
    
    // 切换后需要重新计算可见菜单
    const newFilteredMenus = filterTopMenusBySubscription(menuConfig, mode);
    if (newFilteredMenus.length > 0) {
      // 检查当前一级菜单是否在新列表中
      const isCurrentMenuVisible = newFilteredMenus.some((m) => m.key === currentTopKey);
      
      if (!isCurrentMenuVisible) {
        // 如果当前菜单不可见，切换到第一个可见菜单
        const firstMenu = newFilteredMenus[0];
        setCurrentTopKey(firstMenu.key);
        const newMenuItems = filterMenuItemsBySubscription(firstMenu.children, mode, firstMenu);
        const firstLeaf = findFirstLeafNode(newMenuItems);
        if (firstLeaf) {
          setSelectedKey(firstLeaf);
          setOpenKeys(getAllParentKeys(firstLeaf, newMenuItems));
        }
      } else {
        // 当前菜单仍可见，过滤子菜单
        const currentMenu = newFilteredMenus.find((m) => m.key === currentTopKey);
        if (currentMenu) {
          const newMenuItems = filterMenuItemsBySubscription(currentMenu.children, mode, currentMenu);
          // 检查当前选中项是否仍可见
          const isCurrentSelectionVisible = isKeyInMenuItems(selectedKey, newMenuItems);
          
          if (!isCurrentSelectionVisible) {
            const firstLeaf = findFirstLeafNode(newMenuItems);
            if (firstLeaf) {
              setSelectedKey(firstLeaf);
              setOpenKeys(getAllParentKeys(firstLeaf, newMenuItems));
            }
          }
        }
      }
    }
  }, [currentTopKey, selectedKey]);
  
  // 处理一级菜单切换
  const handleTopMenuChange = useCallback((newTopKey: string) => {
    // 保存当前菜单状态
    setMenuHistory((prev) => ({
      ...prev,
      [currentTopKey]: selectedKey,
    }));
    
    setCurrentTopKey(newTopKey);
    
    // 查找历史记录
    const historyKey = menuHistory[newTopKey];
    
    // 获取新菜单的子菜单
    const newTopMenu = filteredTopMenus.find((m) => m.key === newTopKey);
    if (!newTopMenu) return;
    
    const newMenuItems = filterMenuItemsBySubscription(newTopMenu.children, subscriptionMode, newTopMenu);
    
    if (historyKey && isKeyInMenuItems(historyKey, newMenuItems)) {
      // 有历史记录且有效：恢复历史选中项
      setSelectedKey(historyKey);
      setOpenKeys(getAllParentKeys(historyKey, newMenuItems));
    } else {
      // 无记录或无效：激活第一个叶子节点
      const firstLeaf = findFirstLeafNode(newMenuItems);
      if (firstLeaf) {
        setSelectedKey(firstLeaf);
        setOpenKeys(getAllParentKeys(firstLeaf, newMenuItems));
      }
    }
  }, [currentTopKey, selectedKey, menuHistory, filteredTopMenus, subscriptionMode]);
  
  // 处理叶子节点选择
  const handleSelect = useCallback((key: string) => {
    setSelectedKey(key);
  }, []);
  
  // 处理菜单展开/收起
  const handleOpenChange = useCallback((keys: string[]) => {
    setOpenKeys(keys);
  }, []);

  return (
    <div className="aTrust-layout h-screen flex flex-col bg-[#F7F8FA]">
      {/* 顶部导航栏 */}
      <Header
        topMenus={filteredTopMenus}
        currentTopKey={currentTopKey}
        subscriptionMode={subscriptionMode}
        onTopMenuChange={handleTopMenuChange}
        onSubscriptionChange={handleSubscriptionChange}
      />
      
      {/* 主内容区域 */}
      <div className="flex flex-1 overflow-hidden">
        {/* 左侧侧边栏 */}
        {filteredMenuItems.length > 0 && (
          <Sider
            title={currentTopMenu?.label || ''}
            menuItems={filteredMenuItems}
            selectedKey={selectedKey}
            openKeys={openKeys}
            onSelect={handleSelect}
            onOpenChange={handleOpenChange}
          />
        )}
        
        {/* 内容区域 - 标准表格页规范 */}
        <main className="flex-1 overflow-auto p-3">
          {/* 内容卡片 - 白色背景，圆角 2px */}
          <div className="bg-white rounded-[2px] min-h-full flex flex-col">
            {/* 根据 selectedKey 渲染不同页面 */}
            {selectedKey === 'zero-trust-log' ? (
              <ZeroTrustLogPage />
            ) : selectedKey === 'dlp-log' ? (
              <DlpLogPage />
            ) : (
              <>
                {/* A. 标题栏 - 48px 高度 */}
                <div className="h-12 flex items-center px-3 box-border">
                  <h1 className="text-[16px] font-semibold text-[#2F3540]">
                    {getPageTitle(selectedKey, filteredMenuItems)}
                  </h1>
                </div>
                
                {/* 标题栏底部分割线 - 左右各 12px 间距 */}
                <div className="h-px bg-[#E1E5EB] mx-3" />
                
                {/* B. 操作与筛选区 - 与标题栏间距 8px */}
                <div className="flex justify-between items-center px-3 pt-2">
                  {/* 左侧按钮组占位 */}
                  <div />
                  {/* 右侧筛选组占位 */}
                  <div />
                </div>
                
                {/* C. 数据展示区 - 与操作区间距 8px */}
                <div className="flex-1 px-3 pt-2">
                  {/* 内容占位 */}
                  <div className="text-center py-20">
                    <p className="text-[14px] text-[#6F7785]">
                      当前选中：<span className="text-[#1C6EFF] font-medium">{selectedKey}</span>
                    </p>
                    <p className="text-[12px] text-[#A1A7B3] mt-2">
                      页面内容区域
                    </p>
                  </div>
                </div>
                
                {/* 分页区顶部分割线 - 左右各 12px 间距 */}
                <div className="h-px bg-[#E1E5EB] mx-3" />
                
                {/* D. 分页区 - 40px 高度 */}
                <div className="h-10 px-3 flex items-center justify-end">
                  {/* 分页组件占位 */}
                </div>
              </>
            )}
            
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

// 检查 key 是否在菜单项中
function isKeyInMenuItems(key: string, items: { key: string; children?: any[] }[]): boolean {
  for (const item of items) {
    if (item.key === key) return true;
    if (item.children && isKeyInMenuItems(key, item.children)) return true;
  }
  return false;
}

// 获取页面标题
function getPageTitle(key: string, items: { key: string; label: string; children?: any[] }[]): string {
  for (const item of items) {
    if (item.key === key) return item.label;
    if (item.children) {
      const found = getPageTitle(key, item.children);
      if (found) return found;
    }
  }
  return '页面标题';
}
