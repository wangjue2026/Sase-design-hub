'use client';

import { cn } from '@/lib/utils';

export interface TabItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface PageHeaderProps {
  title: string;
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (value: string) => void;
}

// 通用页头组件 - 标题 + Tab 布局
export function PageHeader({ title, tabs, activeTab, onTabChange }: PageHeaderProps) {
  return (
    <div className="page-header bg-white">
      {/* 标题区与 Tab 区 */}
      <div className="flex items-center h-12 px-3">
        {/* 页面标题 */}
        <h1 className="text-[16px] font-semibold text-[#2F3540] shrink-0">
          {title}
        </h1>
        
        {/* 标题与 Tab 之间的分隔线 */}
        <div className="h-4 w-px bg-[#E1E5EB] mx-3" />
        
        {/* Tab 选项卡 */}
        <div className="flex items-center h-12 gap-4">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => !tab.disabled && onTabChange(tab.value)}
                className={cn(
                  "relative h-12 flex items-center text-[14px] transition-colors",
                  tab.disabled
                    ? "text-[#C0C4CC] cursor-not-allowed"
                    : isActive
                      ? "text-[#1C6EFF] font-medium"
                      : "text-[#2F3540] font-normal hover:text-[#1C6EFF]"
                )}
              >
                {tab.label}
                {/* 选中态底部下划线 */}
                {isActive && !tab.disabled && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1C6EFF] rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>
      
      {/* 标题栏底部分割线 */}
      <div className="h-px bg-[#E1E5EB]" />
    </div>
  );
}
