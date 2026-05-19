'use client';

import { useState, useCallback, useMemo, useRef } from 'react';
import Header from './Header';
import Sider from './Sider';
import FeedbackPopover from '@/components/feedback/FeedbackPopover';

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
import { UI_COMPONENT_MENU_ITEMS, EXPERIENCE_GUIDE_MENU_ITEMS } from '@/config/menu/menu-config';

// UI组件 key → 页面组件映射
const UI_COMPONENT_PAGE_MAP: Record<string, React.ComponentType> = {
  'comp-advanced-search': AdvancedSearchPage,
  'comp-device-selector-multi': DeviceMultiSelectorPage,
  'comp-device-selector-single': DeviceSingleSelectorPage,
  'comp-user-selector': UserSelectorPage,
  'comp-table-operations': TableOperationPage,
};

export default function AtrustLayout() {
  const [activeNav, setActiveNav] = useState('home');

  // UI组件 侧边栏状态
  const [activeComponentKey, setActiveComponentKey] = useState('comp-advanced-search');
  const [lastComponentKey, setLastComponentKey] = useState('comp-advanced-search');

  // 体验指南 侧边栏状态
  const [activeExpKey, setActiveExpKey] = useState('exp-vision');
  const [lastExpKey, setLastExpKey] = useState('exp-vision');

  // 是否显示侧边栏
  const showSider = activeNav === 'ui-component' || activeNav === 'experience-guide';

  // 反馈浮层状态
  const [showFeedback, setShowFeedback] = useState(false);
  const feedbackBtnRef = useRef<HTMLDivElement>(null);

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
    return null;
  }, [activeNav, lastComponentKey, lastExpKey]);

  // 处理一级导航切换（支持传入navKey和可选的sideKey）
  const handleNavChange = useCallback((key: string | { navKey: string; sideKey?: string }) => {
    if (typeof key === 'object') {
      setActiveNav(key.navKey);
      if (key.sideKey) {
        if (key.navKey === 'experience-guide') {
          setActiveExpKey(key.sideKey);
          setLastExpKey(key.sideKey);
        } else if (key.navKey === 'ui-component') {
          setActiveComponentKey(key.sideKey);
          setLastComponentKey(key.sideKey);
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
    }
  }, [activeNav]);

  // 渲染主内容区
  const mainContent = useMemo(() => {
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
  }, [activeNav, lastComponentKey, lastExpKey, handleNavChange]);

  return (
    <div className="h-screen flex flex-col bg-[#F3F4F6]">
      {/* 顶部导航栏 */}
      <Header activeNav={activeNav} onNavChange={handleNavChange} pageName={activeNav === 'home' ? '首页' : activeNav === 'experience-guide' ? '体验指南' : activeNav === 'business-rule' ? '业务规范' : activeNav === 'ui-component' ? 'UI组件' : activeNav === 'tools-resource' ? '工具与资源' : 'SASE Design Hub'} />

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
        <main className="flex-1 overflow-hidden relative">
          <div className={showSider && activeNav === 'ui-component' ? 'h-full p-4' : 'h-full'}>
            {mainContent}
          </div>

          {/* 建议反馈按钮 - 组件页面右上角 */}
          {(activeNav === 'ui-component' || activeNav === 'experience-guide' || activeNav === 'business-rule') && (
            <div ref={feedbackBtnRef} className="absolute top-4 right-4 z-40">
              <button
                onClick={() => setShowFeedback(!showFeedback)}
                className="flex items-center gap-1 px-3 h-[32px] text-[13px] text-[#1C6EFF] bg-white border border-[#D3D7DE] rounded-[2px] hover:border-[#1C6EFF] hover:bg-[#F0F6FF] transition-colors"
              >
                <img src="/feedback-icon.svg" alt="反馈" className="w-[14px] h-[14px]" />
                建议反馈
              </button>
              {showFeedback && (
                <FeedbackPopover
                  pageName={
                    activeNav === 'ui-component'
                      ? UI_COMPONENT_MENU_ITEMS.find(i => i.key === lastComponentKey)?.label || 'UI组件'
                      : activeNav === 'experience-guide'
                        ? EXPERIENCE_GUIDE_MENU_ITEMS.find(i => i.key === lastExpKey)?.label || '体验指南'
                        : '业务规范'
                  }
                  onClose={() => setShowFeedback(false)}
                />
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
