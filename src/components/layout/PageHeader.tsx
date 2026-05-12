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
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    // 查找最近的滚动容器
    let parent: HTMLElement | null = sentinel.parentElement;
    while (parent) {
      const { overflowY } = getComputedStyle(parent);
      if (overflowY === 'auto' || overflowY === 'scroll') {
        containerRef.current = parent;
        break;
      }
      parent = parent.parentElement;
    }

    const root = containerRef.current;
    if (!root) return;

    // 使用 IntersectionObserver 监听哨兵元素是否在滚动容器中可见
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsScrolled(!entry.isIntersecting);
      },
      {
        root, // 以滚动容器为根
        threshold: 0,
        rootMargin: '0px 0px 0px 0px',
      }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // 过滤掉disabled的tab（没有内容的tab不显示）
  const visibleTabs = tabs.filter(tab => !tab.disabled);

  // 如果只有1个或0个tab，不显示tab栏
  if (visibleTabs.length <= 1) {
    return (
      <>
        <div ref={sentinelRef} style={{ height: 1, width: '100%' }} aria-hidden="true" />
        <div
          className={cn(
            "bg-white px-4 pt-4 pb-3 sticky top-0 z-10",
            isScrolled && "shadow-[0_1px_0_0_#E1E5EB]"
          )}
        >
          <h1 className="text-[16px] font-semibold text-[#2F3540] leading-[24px]">
            {title}
          </h1>
          <div className={cn(
            "overflow-hidden transition-all duration-200",
            isScrolled
              ? "max-h-0 mt-0 mb-0 opacity-0"
              : "max-h-[60px] mt-1 mb-0 opacity-100"
          )}>
            <p className="text-[12px] leading-[20px] text-[#6F7785]">
              {description || '描述文案待补充'}
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* 哨兵元素 - 放在页头上方，用于检测滚动状态 */}
      <div ref={sentinelRef} style={{ height: 1, width: '100%' }} aria-hidden="true" />
      <div
        className={cn(
          "bg-white px-4 pt-4 pb-2 sticky top-0 z-10",
          isScrolled && "shadow-[0_1px_0_0_#E1E5EB]"
        )}
      >
        {/* 标题 */}
        <h1 className="text-[16px] font-semibold text-[#2F3540] leading-[24px]">
          {title}
        </h1>

        {/* 描述文案 - 滚动时隐藏 */}
        <div className={cn(
          "overflow-hidden transition-all duration-200",
          isScrolled
            ? "max-h-0 mt-0 mb-0 opacity-0"
            : "max-h-[60px] mt-1 mb-0 opacity-100"
        )}>
          <p className="text-[12px] leading-[20px] text-[#6F7785]">
            {description || '描述文案待补充'}
          </p>
        </div>

        {/* 圆角Tab栏 - 仅显示有内容的tab */}
        <div className={cn(
          "flex items-center bg-[#EDF1F7] rounded-[6px] p-[3px] w-fit transition-all duration-200",
          isScrolled ? "mt-2" : "mt-3"
        )}>
          {visibleTabs.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => onTabChange(tab.value)}
                className={cn(
                  "px-3 py-1 text-[12px] leading-[20px] rounded-[4px] transition-colors",
                  isActive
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
