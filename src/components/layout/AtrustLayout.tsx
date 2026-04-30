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
import { AuthProvider, useAuth } from '@/components/context/AuthContext';
import AuthModal from '@/components/auth/AuthModal';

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

function AtrustLayoutInner({ children }: AtrustLayoutProps) {
  // 当前选中的菜单 key
  const [selectedKey, setSelectedKey] = useState<string>('ui-advanced-search');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { isGuest, username, logout } = useAuth();
  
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
        onLoginClick={() => setShowAuthModal(true)}
        onLogout={logout}
        isGuest={isGuest}
        username={username}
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

      {/* 登录/注册弹窗 */}
      <AuthModal open={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
}

export function AtrustLayout(props: AtrustLayoutProps) {
  return (
    <AuthProvider>
      <AtrustLayoutInner {...props} />
    </AuthProvider>
  );
}
