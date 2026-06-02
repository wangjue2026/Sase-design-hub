'use client';

import { useState, useCallback, useMemo } from 'react';
import Header from './Header';
import Sider from './Sider';
import { AuthProvider } from './AuthContext';

// 页面组件直接导入
import HomePage from '@/components/pages/HomePage';
import ExperienceGuidePage from '@/components/pages/ExperienceGuidePage';
import BusinessRulePage from '@/components/pages/BusinessRulePage';
import ToolsResourcePage from '@/components/pages/ToolsResourcePage';
import { AdvancedSearchPage } from '@/components/pages/AdvancedSearchPage';
import { AdvancedSearchSkillPage } from '@/components/pages/AdvancedSearchSkillPage';
import { DeviceMultiSelectorPage } from '@/components/pages/DeviceMultiSelectorPage';
import { DeviceSingleSelectorPage } from '@/components/pages/DeviceSingleSelectorPage';
import { UserSelectorPage } from '@/components/pages/UserSelectorPage';
import { TableOperationPage } from '@/components/pages/TableOperationPage';
import { UI_COMPONENT_MENU_ITEMS, EXPERIENCE_GUIDE_MENU_ITEMS, TOOLS_RESOURCE_MENU_ITEMS } from '@/config/menu/menu-config';
import UserFeedbackPage from '@/components/pages/UserFeedbackPage';

// UI组件 key → 页面组件映射
const UI_COMPONENT_PAGE_MAP: Record<string, React.ComponentType> = {
  'comp-advanced-search': AdvancedSearchPage,
  'comp-advanced-search-skill': AdvancedSearchSkillPage,
  'comp-device-selector-multi': DeviceMultiSelectorPage,
  'comp-device-selector-single': DeviceSingleSelectorPage,
  'comp-user-selector': UserSelectorPage,
  'comp-table-operations': TableOperationPage,
};

export default function AtrustLayout() {
  const [activeNav, setActiveNav] = useState('home');
  const [showFeedbackPage, setShowFeedbackPage] = useState(false);

  // UI组件 侧边栏状态
  const [activeComponentKey, setActiveComponentKey] = useState('comp-advanced-search');
  const [lastComponentKey, setLastComponentKey] = useState('comp-advanced-search');

  // 体验指南 侧边栏状态
  const [activeExpKey, setActiveExpKey] = useState('exp-vision');
  const [lastExpKey, setLastExpKey] = useState('exp-vision');

  // 工具与资源 侧边栏状态
  const [activeToolsKey, setActiveToolsKey] = useState('tools-sase-experience');
  const [lastToolsKey, setLastToolsKey] = useState('tools-sase-experience');

  // 是否显示侧边栏
  const showSider = !showFeedbackPage && (activeNav === 'ui-component' || activeNav === 'experience-guide' || activeNav === 'tools-resource');

  // 侧边栏配置
  const siderConfig = useMemo(() => {
    if (activeNav === 'ui-component') {
      return {
        title: 'UI组件 目录',
        items: UI_COMPONENT_MENU_ITEMS,
        activeKey: lastComponentKey,
      };
    }
    if (activeNav === 'experience-guide') {
      return {
        title: '体验指南 目录',
        items: EXPERIENCE_GUIDE_MENU_ITEMS,
        activeKey: lastExpKey,
      };
    }
    if (activeNav === 'tools-resource') {
      return {
        title: '工具与资源 目录',
        items: TOOLS_RESOURCE_MENU_ITEMS,
        activeKey: lastToolsKey,
      };
    }
    return null;
  }, [activeNav, lastComponentKey, lastExpKey, lastToolsKey]);

  // 处理一级导航切换（支持传入navKey和可选的sideKey）
  const handleNavChange = useCallback((key: string | { navKey: string; sideKey?: string }) => {
    setShowFeedbackPage(false); // 导航切换时关闭反馈页
    if (typeof key === 'object') {
      setActiveNav(key.navKey);
      if (key.sideKey) {
        if (key.navKey === 'experience-guide') {
          setActiveExpKey(key.sideKey);
          setLastExpKey(key.sideKey);
        } else if (key.navKey === 'ui-component') {
          setActiveComponentKey(key.sideKey);
          setLastComponentKey(key.sideKey);
        } else if (key.navKey === 'tools-resource') {
          setActiveToolsKey(key.sideKey);
          setLastToolsKey(key.sideKey);
        }
      }
    } else {
      setActiveNav(key);
    }
  }, []);

  // 处理侧边栏菜单选择
  const handleSiderSelect = useCallback((key: string) => {
    if (activeNav === 'ui-component') {
      setActiveComponentKey(key);
      setLastComponentKey(key);
    } else if (activeNav === 'experience-guide') {
      setActiveExpKey(key);
      setLastExpKey(key);
    } else if (activeNav === 'tools-resource') {
      setActiveToolsKey(key);
      setLastToolsKey(key);
    }
  }, [activeNav]);

  // 渲染主内容区
  const mainContent = useMemo(() => {
    if (showFeedbackPage) {
      return <UserFeedbackPage />;
    }
    switch (activeNav) {
      case 'home':
        return <HomePage onNavigate={handleNavChange} />;
      case 'experience-guide':
        return <ExperienceGuidePage activeKey={lastExpKey} />;
      case 'business-rule':
        return <BusinessRulePage />;
      case 'ui-component': {
        const PageComponent = UI_COMPONENT_PAGE_MAP[lastComponentKey];
        return PageComponent ? <PageComponent /> : <HomePage onNavigate={handleNavChange} />;
      }
      case 'tools-resource':
        return <ToolsResourcePage />;
      default:
        return <HomePage onNavigate={handleNavChange} />;
    }
  }, [activeNav, lastComponentKey, lastExpKey, lastToolsKey, handleNavChange, showFeedbackPage]);

  return (
    <AuthProvider>
      <div className="h-screen flex flex-col bg-[#F3F4F6]">
        {/* 顶部导航栏 */}
        <Header activeNav={showFeedbackPage ? '' : activeNav} onNavChange={handleNavChange} pageName={showFeedbackPage ? '用户反馈' : activeNav === 'home' ? '首页' : activeNav === 'experience-guide' ? '体验指南' : activeNav === 'business-rule' ? '业务规范' : activeNav === 'ui-component' ? 'UI组件' : activeNav === 'tools-resource' ? '工具与资源' : 'SASE Design Hub'} onFeedbackPage={() => setShowFeedbackPage(true)} />

        {/* 主内容区 */}
        <div className="flex-1 flex overflow-hidden">
          {/* 侧边栏 */}
          {showSider && siderConfig && (
            <Sider
              activeKey={siderConfig.activeKey}
              onMenuSelect={handleSiderSelect}
              title={siderConfig.title}
              items={siderConfig.items}
            />
          )}

          {/* 内容区域 */}
          <main className="flex-1 overflow-hidden">
            <div className={showSider || showFeedbackPage ? 'h-full overflow-auto p-4' : 'h-full overflow-auto'}>
              {mainContent}
            </div>
          </main>
        </div>
      </div>
    </AuthProvider>
  );
}
