'use client';

import { useState, useCallback } from 'react';
import { Sider } from './Sider';
import { AdvancedSearchPage } from '@/components/pages/AdvancedSearchPage';
import { ObjectSelectorPage } from '@/components/pages/ObjectSelectorPage';
import { NavigationPage } from '@/components/pages/NavigationPage';
import { AuthorizationPage } from '@/components/pages/AuthorizationPage';
import { AlertManagementPage } from '@/components/pages/AlertManagementPage';
import { DeliveryPage } from '@/components/pages/DeliveryPage';
import { menuConfig } from '@/config/menu';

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

export function AtrustLayout({ children }: AtrustLayoutProps) {
  // 当前选中的菜单 key
  const [selectedKey, setSelectedKey] = useState<string>('ui-advanced-search');
  
  // 获取当前选中菜单所属的分类
  const getCurrentCategory = () => {
    for (const menu of menuConfig) {
      if (menu.children.some(child => child.key === selectedKey)) {
        return menu.label;
      }
    }
    return '';
  };

  // 处理叶子节点选择
  const handleSelect = useCallback((key: string) => {
    setSelectedKey(key);
  }, []);

  // 获取当前页面组件
  const PageComponent = PAGE_COMPONENTS[selectedKey];
  
  // 当前分类标题
  const currentCategory = getCurrentCategory();

  return (
    <div className="aTrust-layout h-screen flex bg-[#F7F8FA]">
      {/* 左侧侧边栏 */}
      <Sider
        title={currentCategory}
        menuItems={menuConfig.flatMap(menu => menu.children)}
        selectedKey={selectedKey}
        openKeys={[]}
        onSelect={handleSelect}
        onOpenChange={() => {}}
      />
      
      {/* 内容区域 */}
      <main className="flex-1 overflow-auto p-3">
        {/* 内容卡片 - 白色背景，圆角 2px */}
        <div className="bg-white rounded-[2px] min-h-full flex flex-col">
          {PageComponent ? (
            <PageComponent />
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <p className="text-[14px] text-[#6F7785]">
                  当前选中：<span className="text-[#1C6EFF] font-medium">{selectedKey}</span>
                </p>
                <p className="text-[12px] text-[#A1A7B3] mt-2">
                  页面内容区域
                </p>
              </div>
            </div>
          )}
          
          {children}
        </div>
      </main>
    </div>
  );
}
