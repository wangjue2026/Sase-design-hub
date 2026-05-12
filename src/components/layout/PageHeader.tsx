'use client';

import { useState, useEffect, useRef } from 'react';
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

// 通用页头组件 - 标题 + 描述 + 圆角Tab布局，滚动时隐藏描述并显示底部分隔线
export function PageHeader({ title, description, tabs, activeTab, onTabChange }: PageHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* 不可见的哨兵元素，用于检测页面是否滚动 */}
      <div ref={sentinelRef} className="h-0 w-full" aria-hidden="true" />

      <div className={cn(
        "bg-white px-4 pt-4 pb-0 sticky top-0 z-10 transition-shadow",
        isScrolled && "shadow-[0_1px_0_0_#E1E5EB]"
      )}>
        {/* 标题 */}
        <h1 className="text-[16px] font-semibold text-[#2F3540] leading-[24px]">
          {title}
        </h1>

        {/* 描述文案 - 滚动时隐藏 */}
        <div className={cn(
          "overflow-hidden transition-all",
          isScrolled ? "max-h-0 mt-0 opacity-0" : "max-h-[60px] mt-1 opacity-100"
        )}>
          <p className="text-[12px] leading-[20px] text-[#6F7785]">
            {description || '描述文案待补充'}
          </p>
        </div>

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
    </>
  );
}
