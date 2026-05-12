'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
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
  const headerRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback((e: Event) => {
    const target = e.target as HTMLElement;
    setIsScrolled(target.scrollTop > 0);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    // 向上查找最近的 overflow-auto/overflow-scroll 父级容器
    let scrollContainer: HTMLElement | null = header.parentElement;
    while (scrollContainer) {
      const style = getComputedStyle(scrollContainer);
      const overflowY = style.overflowY;
      if ((overflowY === 'auto' || overflowY === 'scroll') && scrollContainer.scrollHeight > scrollContainer.clientHeight) {
        break;
      }
      scrollContainer = scrollContainer.parentElement;
    }

    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
      // 初始检测
      setIsScrolled(scrollContainer.scrollTop > 0);
      return () => scrollContainer!.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll]);

  return (
    <div
      ref={headerRef}
      className={cn(
        "bg-white px-4 pt-4 pb-0 sticky top-0 z-10",
        isScrolled ? "shadow-[0_1px_0_0_#E1E5EB]" : ""
      )}
    >
      {/* 标题 */}
      <h1 className="text-[16px] font-semibold text-[#2F3540] leading-[24px]">
        {title}
      </h1>

      {/* 描述文案 - 滚动时隐藏 */}
      <div className={cn(
        "overflow-hidden transition-[max-height,opacity,margin] duration-200",
        isScrolled ? "max-h-0 mt-0 opacity-0" : "max-h-[60px] mt-1 opacity-100"
      )}>
        <p className="text-[12px] leading-[20px] text-[#6F7785]">
          {description || '描述文案待补充'}
        </p>
      </div>

      {/* 圆角Tab栏 */}
      <div className={cn(
        "flex items-center bg-[#EDF1F7] rounded-[6px] p-[3px] w-fit transition-[margin] duration-200",
        isScrolled ? "mt-2" : "mt-3"
      )}>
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
