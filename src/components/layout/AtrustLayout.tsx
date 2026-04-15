'use client';

import { useState, useCallback, useMemo } from 'react';
import { Header } from './Header';
import { Sider } from './Sider';
import { AdvancedSearchPage } from '@/components/pages/AdvancedSearchPage';
import { ObjectSelectorPage } from '@/components/pages/ObjectSelectorPage';
import { NavigationPage } from '@/components/pages/NavigationPage';
import { AuthorizationPage } from '@/components/pages/AuthorizationPage';
import { AlertManagementPage } from '@/components/pages/AlertManagementPage';
import { DeliveryPage } from '@/components/pages/DeliveryPage';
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

// 页面组件映射
const PAGE_COMPONENTS: Record<string, React.ComponentType> = {
  'ui-advanced-search': AdvancedSearchPage,
  'ui-object-selector': ObjectSelectorPage,
  'ui-navigation': NavigationPage,
  'biz-authorization': AuthorizationPage,
  'biz-alert': AlertManagementPage,
  'biz-delivery': DeliveryPage,
};

// 获取页面标题
function getPageTitle(key: string): string {
  const pageTitles: Record<string, string> = {
    'ui-advanced-search': '高级搜索',
    'ui-object-selector': '对象选择器',
    'ui-navigation': '导航栏',
    'biz-authorization': '授权管理',
    'biz-alert': '告警管理',
    'biz-delivery': '交付上架',
  };
  return pageTitles[key] || '页面标题';
}

export function AtrustLayout({ children }: AtrustLayoutProps) {
  // 订阅模式
  const [subscriptionMode, setSubscriptionMode] = useState<SubscriptionMode>('full');
  
  // 当前一级菜单 - 默认选中"UI组件"
  const [currentTopKey, setCurrentTopKey] = useState<string>('ui-component');
  
  // 选中的叶子节点 - 默认选中"高级搜索"
  const [selectedKey, setSelectedKey] = useState<string>('ui-advanced-search');
  
  // 展开的菜单 keys
  const [openKeys, setOpenKeys] = useState<string[]>([]);
  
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

  // 获取当前页面组件
  const PageComponent = PAGE_COMPONENTS[selectedKey];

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
            {PageComponent ? (
              <PageComponent />
            ) : (
              <>
                {/* 标题栏 - 48px 高度 */}
                <div className="h-12 flex items-center px-3 box-border">
                  <h1 className="text-[16px] font-semibold text-[#2F3540]">
                    {getPageTitle(selectedKey)}
                  </h1>
                </div>
                
                {/* 标题栏底部分割线 */}
                <div className="h-px bg-[#E1E5EB] mx-3" />
                
                {/* 内容区域 */}
                <div className="flex-1 px-3 pt-2">
                  <div className="text-center py-20">
                    <p className="text-[14px] text-[#6F7785]">
                      当前选中：<span className="text-[#1C6EFF] font-medium">{selectedKey}</span>
                    </p>
                    <p className="text-[12px] text-[#A1A7B3] mt-2">
                      页面内容区域
                    </p>
                  </div>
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
function isKeyInMenuItems(key: string, items: { key: string; children?: { key: string }[] }[]): boolean {
  for (const item of items) {
    if (item.key === key) return true;
    if (item.children && isKeyInMenuItems(key, item.children)) return true;
  }
  return false;
}
