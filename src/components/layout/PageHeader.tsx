'use client';

import { cn } from '@/lib/utils';

export interface TabItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (value: string) => void;
}

// 通用页头组件 - 标题 + 描述 + 圆角Tab布局
export function PageHeader({ title, description, tabs, activeTab, onTabChange }: PageHeaderProps) {
  return (
    <div className="bg-white px-4 pt-4 pb-0">
      {/* 标题 */}
      <h1 className="text-[16px] font-semibold text-[#2F3540] leading-[24px]">
        {title}
      </h1>

      {/* 描述文案 */}
      <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
        {description || '描述文案待补充'}
      </p>

      {/* 圆角Tab栏 */}
      <div className="mt-3 flex items-center bg-[#EDF1F7] rounded-[6px] p-[3px] w-fit">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => !tab.disabled && onTabChange(tab.value)}
              className={cn(
                "px-3 py-1 text-[12px] leading-[20px] rounded-[4px] transition-colors",
                tab.disabled
                  ? "text-[#C0C4CC] cursor-not-allowed"
                  : isActive
                    ? "bg-[#1C6EFF] text-white font-medium"
                    : "text-[#454C59] font-normal hover:text-[#1C6EFF]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
