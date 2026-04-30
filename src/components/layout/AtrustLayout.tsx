'use client';

import { useState, useCallback } from 'react';
import { Sider } from './Sider';
import { AdvancedSearchPage } from '@/components/pages/AdvancedSearchPage';
import { AuthorizationPage } from '@/components/pages/AuthorizationPage';
import { AlertManagementPage } from '@/components/pages/AlertManagementPage';
import { ExperienceVisionPage } from '@/components/pages/ExperienceVisionPage';
import { AdminRolesPage } from '@/components/pages/AdminRolesPage';
import { DeviceMultiSelectorPage } from '@/components/pages/DeviceMultiSelectorPage';
import { DeviceSingleSelectorPage } from '@/components/pages/DeviceSingleSelectorPage';
import { UserSelectorPage } from '@/components/pages/UserSelectorPage';
import { TableOperationPage } from '@/components/pages/TableOperationPage';
import { DetailPage } from '@/components/pages/DetailPage';
import { menuConfig } from '@/config/menu';

interface AtrustLayoutProps {
  children?: React.ReactNode;
}

// 页面组件映射
const PAGE_COMPONENTS: Record<string, React.ComponentType> = {
  'vision-experience': ExperienceVisionPage,
  'biz-authorization': AuthorizationPage,
  'biz-alert': AlertManagementPage,
  'biz-admin-authorization': AdminRolesPage,
  'comp-advanced-search': AdvancedSearchPage,
  'comp-device-selector-multi': DeviceMultiSelectorPage,
  'comp-device-selector-single': DeviceSingleSelectorPage,
  'comp-user-selector': UserSelectorPage,
  'comp-table-operations': TableOperationPage,
  'comp-detail-page': DetailPage,
};

export function AtrustLayout({ children }: AtrustLayoutProps) {
  // 当前选中的菜单 key
  const [selectedKey, setSelectedKey] = useState<string>('vision-experience');
  
  // 处理叶子节点选择
  const handleSelect = useCallback((key: string) => {
    setSelectedKey(key);
  }, []);

  // 获取当前页面组件
  const PageComponent = PAGE_COMPONENTS[selectedKey];

  return (
    <div className="aTrust-layout h-screen flex bg-[#F7F8FA]">
      {/* 左侧侧边栏 */}
      <Sider
        title=""
        menuItems={menuConfig.flatMap(menu => menu.children)}
        selectedKey={selectedKey}
        openKeys={[]}
        onSelect={handleSelect}
        onOpenChange={() => {}}
      />
      
      {/* 内容区域 */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* 页面组件渲染 */}
        <div className="flex-1 overflow-hidden">
          {PageComponent ? (
            <PageComponent />
          ) : (
            <div className="h-full flex items-center justify-center bg-white">
              <p className="text-[14px] text-[#6F7785]">
                当前选中：<span className="text-[#1C6EFF] font-medium">{selectedKey}</span>
              </p>
            </div>
          )}
        </div>
        
        {children}
      </main>
    </div>
  );
}
