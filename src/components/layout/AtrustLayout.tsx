'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';
import Header from './Header';
import Sider from './Sider';
import { TOP_NAV_ITEMS } from '@/config/menu/menu-config';

// 页面组件直接导入
import HomePage from '@/components/pages/HomePage';
import ExperienceGuidePage from '@/components/pages/ExperienceGuidePage';
import BusinessRulePage from '@/components/pages/BusinessRulePage';
import ToolsResourcePage from '@/components/pages/ToolsResourcePage';
import { AdvancedSearchPage } from '@/components/pages/AdvancedSearchPage';
import { DeviceMultiSelectorPage } from '@/components/pages/DeviceMultiSelectorPage';
import { DeviceSingleSelectorPage } from '@/components/pages/DeviceSingleSelectorPage';
import { UserSelectorPage } from '@/components/pages/UserSelectorPage';
import { TableOperationPage } from '@/components/pages/TableOperationPage';
import { DetailPage } from '@/components/pages/DetailPage';

// UI组件 key → 页面组件映射
const UI_COMPONENT_PAGE_MAP: Record<string, React.ComponentType> = {
  'comp-advanced-search': AdvancedSearchPage,
  'comp-device-selector-multi': DeviceMultiSelectorPage,
  'comp-device-selector-single': DeviceSingleSelectorPage,
  'comp-user-selector': UserSelectorPage,
  'comp-table-operations': TableOperationPage,
  'comp-detail-page': DetailPage,
};

// UI组件 key → 页面标题映射
const UI_COMPONENT_TITLE_MAP: Record<string, string> = {
  'comp-advanced-search': '高级搜索',
  'comp-device-selector-multi': '设备选择器（多选）',
  'comp-device-selector-single': '设备选择器（单选）',
  'comp-user-selector': '用户选择器',
  'comp-table-operations': '表格操作',
  'comp-detail-page': '详情页',
};

export default function AtrustLayout() {
  const [activeNav, setActiveNav] = useState('home');
  const [activeComponentKey, setActiveComponentKey] = useState('comp-advanced-search');

  // 记忆上次选中的组件
  const [lastComponentKey, setLastComponentKey] = useState('comp-advanced-search');

  // 是否显示侧边栏（仅UI组件下显示）
  const showSider = activeNav === 'ui-component';

  // 处理一级导航切换
  const handleNavChange = useCallback((key: string) => {
    setActiveNav(key);
  }, []);

  // 处理UI组件菜单选择
  const handleComponentSelect = useCallback((key: string) => {
    setActiveComponentKey(key);
    setLastComponentKey(key);
  }, []);

  // 切换到UI组件时，恢复上次选中的组件
  useEffect(() => {
    if (activeNav === 'ui-component') {
      setActiveComponentKey(lastComponentKey);
    }
  }, [activeNav, lastComponentKey]);

  // 渲染主内容区
  const mainContent = useMemo(() => {
    switch (activeNav) {
      case 'home':
        return <HomePage onNavigate={handleNavChange} />;
      case 'experience-guide':
        return <ExperienceGuidePage />;
      case 'business-rule':
        return <BusinessRulePage />;
      case 'ui-component': {
        const PageComponent = UI_COMPONENT_PAGE_MAP[activeComponentKey];
        return PageComponent ? <PageComponent /> : <HomePage onNavigate={handleNavChange} />;
      }
      case 'tools-resource':
        return <ToolsResourcePage />;
      default:
        return <HomePage onNavigate={handleNavChange} />;
    }
  }, [activeNav, activeComponentKey, handleNavChange]);

  return (
    <div className="h-screen flex flex-col bg-[#F3F4F6]">
      {/* 顶部导航栏 */}
      <Header activeNav={activeNav} onNavChange={handleNavChange} />

      {/* 主内容区 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 侧边栏 - 仅UI组件下显示 */}
        {showSider && (
          <Sider
            activeKey={activeComponentKey}
            onMenuSelect={handleComponentSelect}
            title="UI组件 目录"
          />
        )}

        {/* 内容区域 */}
        <main className="flex-1 overflow-auto">
          {/* 面包屑 - 仅UI组件下显示 */}
          {showSider && (
            <div className="px-6 py-3 flex items-center gap-2 text-[12px] text-[#9CA3AF]">
              <span>UI组件</span>
              <span>/</span>
              <span className="text-[#374151]">
                {UI_COMPONENT_TITLE_MAP[activeComponentKey] || ''}
              </span>
            </div>
          )}
          <div className={showSider ? 'px-6 pb-6' : ''}>
            {mainContent}
          </div>
        </main>
      </div>
    </div>
  );
}
