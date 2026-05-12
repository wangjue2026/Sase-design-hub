'use client';

import { useState, useCallback, useMemo } from 'react';
import Header from './Header';
import Sider from './Sider';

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

export default function AtrustLayout() {
  const [activeNav, setActiveNav] = useState('home');
  const [activeComponentKey, setActiveComponentKey] = useState('comp-advanced-search');

  // 记忆上次选中的组件，切换回UI组件时恢复
  const [lastComponentKey, setLastComponentKey] = useState('comp-advanced-search');

  // 是否显示侧边栏（仅UI组件下显示）
  const showSider = activeNav === 'ui-component';

  // 实际渲染的组件key：在UI组件页使用lastComponentKey记忆
  const effectiveComponentKey = activeNav === 'ui-component' ? lastComponentKey : activeComponentKey;

  // 处理一级导航切换
  const handleNavChange = useCallback((key: string) => {
    setActiveNav(key);
  }, []);

  // 处理UI组件菜单选择
  const handleComponentSelect = useCallback((key: string) => {
    setActiveComponentKey(key);
    setLastComponentKey(key);
  }, []);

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
        const PageComponent = UI_COMPONENT_PAGE_MAP[effectiveComponentKey];
        return PageComponent ? <PageComponent /> : <HomePage onNavigate={handleNavChange} />;
      }
      case 'tools-resource':
        return <ToolsResourcePage />;
      default:
        return <HomePage onNavigate={handleNavChange} />;
    }
  }, [activeNav, effectiveComponentKey, handleNavChange]);

  return (
    <div className="h-screen flex flex-col bg-[#F3F4F6]">
      {/* 顶部导航栏 */}
      <Header activeNav={activeNav} onNavChange={handleNavChange} />

      {/* 主内容区 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 侧边栏 - 仅UI组件下显示 */}
        {showSider && (
          <Sider
            activeKey={effectiveComponentKey}
            onMenuSelect={handleComponentSelect}
            title="UI组件 目录"
          />
        )}

        {/* 内容区域 */}
        <main className="flex-1 overflow-hidden">
          <div className={showSider ? 'h-full p-4' : 'h-full'}>
            {mainContent}
          </div>
        </main>
      </div>
    </div>
  );
}
