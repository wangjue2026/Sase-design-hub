'use client';

import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import FeedbackPopover from '@/components/feedback/FeedbackPopover';
import { useAuth } from './AuthContext';

export interface TabItem {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  tabs?: TabItem[];
  activeTab?: string;
  onTabChange?: (value: string) => void;
  /** 是否显示建议反馈和更新设计指南按钮，默认 true。体验指南下的页面传 false */
  showFeedback?: boolean;
}

// 通用页头组件 - 标题 + 描述 + 圆角Tab布局，滚动时隐藏描述并显示底部分隔线
export function PageHeader({ title, description, tabs, activeTab, onTabChange, showFeedback = true }: PageHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement | null>(null);

  // 直接从 AuthContext 获取登录状态（基于 localStorage，不需要 API 调用）
  const { isLoggedIn } = useAuth();

  // 反馈浮层状态
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  // 上传状态
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  // 处理SVG文件上传
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 验证文件类型
    if (!file.name.endsWith('.svg') && file.type !== 'image/svg+xml') {
      alert('请上传 SVG 格式的文件');
      e.target.value = '';
      return;
    }

    // 验证文件大小（20MB）
    if (file.size > 20 * 1024 * 1024) {
      alert('文件大小不能超过 20MB');
      e.target.value = '';
      return;
    }

    setIsUploading(true);
    try {
      const svgContent = await file.text();
      const res = await fetch('/api/design-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pageName: title, svgContent }),
      });
      const data = await res.json();
      if (data.success) {
        setUploadSuccess(true);
        setTimeout(() => setUploadSuccess(false), 2000);
        // 通知页面组件刷新设计指南
        window.dispatchEvent(new CustomEvent('design-guide-updated', { detail: { pageName: title } }));
      } else {
        alert('上传失败：' + (data.error || '未知错误'));
      }
    } catch {
      alert('上传失败，请重试');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  // 过滤掉disabled的tab（没有内容的tab不显示）
  const visibleTabs = (tabs || []).filter(tab => !tab.disabled);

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
        {/* 标题行 - 标题左对齐，操作按钮右对齐 */}
        <div className="flex items-center justify-between">
          <h1 className="text-[16px] font-semibold text-[#2F3540] leading-[24px]">
            {title}
          </h1>

          {/* 右侧操作按钮区 */}
          {showFeedback && (
          <div className="flex items-center gap-4" style={{ marginRight: '-4px' }}>
            {/* 更新设计指南按钮 - 仅登录后显示 */}
            {isLoggedIn && (
              <div className="relative">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className={cn(
                    "flex items-center gap-1 h-[24px] text-[13px] transition-colors cursor-pointer bg-transparent border-none outline-none",
                    uploadSuccess
                      ? "text-[#12A679]"
                      : "text-[#1C6EFF] hover:text-[#4FA1FF] active:text-[#1458CC]"
                  )}
                >
                  <svg viewBox="0 0 1024 1024" className="w-[14px] h-[14px]" fill="currentColor"><path d="M903.864364 956.704314 120.695385 956.704314c-14.145162 0-25.612331-11.466146-25.612331-25.611308L95.083054 759.529583c0-14.145162 11.467169-25.611308 25.612331-25.611308s25.611308 11.466146 25.611308 25.611308l0 145.952116 731.946364 0L878.253056 759.529583c0-14.145162 11.466146-25.611308 25.611308-25.611308s25.611308 11.466146 25.611308 25.611308l0 171.563424C929.476695 945.238169 918.010549 956.704314 903.864364 956.704314z"></path><path d="M288.712029 334.744947c-6.703679 0-13.399171-2.615571-18.423605-7.817036-9.827833-10.17371-9.547447-26.387997 0.627287-36.21583l224.799906-217.151715c9.92607-9.587356 25.663496-9.587356 35.588543 0l224.801952 217.151715c10.17371 9.827833 10.455119 26.041096 0.626263 36.214806-9.827833 10.17371-26.041096 10.455119-36.214806 0.627287L513.508865 127.591957 306.502208 327.554174C301.532009 332.35655 295.116903 334.744947 288.712029 334.744947z"></path><path d="M513.508865 785.14089c-14.145162 0-25.611308-11.466146-25.611308-25.611308L487.897557 91.981924c0-14.145162 11.466146-25.611308 25.611308-25.611308s25.611308 11.467169 25.611308 25.611308l0 667.547659C539.121196 773.674745 527.65505 785.14089 513.508865 785.14089z"></path></svg>
                  {isUploading ? '上传中...' : uploadSuccess ? '更新成功' : '更新设计指南'}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".svg,image/svg+xml"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            )}

            {/* 建议反馈按钮 - 无边框，图标+文字 */}
            <div className="relative">
              <button
                onClick={() => setFeedbackOpen(!feedbackOpen)}
                className="flex items-center gap-1 h-[24px] text-[13px] text-[#1C6EFF] hover:text-[#4FA1FF] active:text-[#1458CC] transition-colors cursor-pointer bg-transparent border-none outline-none"
              >
                <img src="/feedback-icon.svg" alt="反馈" className="w-[14px] h-[14px]" />
                建议反馈
              </button>
              {feedbackOpen && (
                <FeedbackPopover
                  pageName={title}
                  onClose={() => setFeedbackOpen(false)}
                />
              )}
            </div>
          </div>
          )}
        </div>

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

        {/* 圆角Tab栏 - 仅显示有内容的tab，至少1个tab也显示 */}
        {visibleTabs.length > 0 && (
          <div className={cn(
            "flex items-center bg-[#EDF1F7] rounded-[6px] p-[3px] w-fit transition-all duration-200",
            isScrolled ? "mt-2" : "mt-3"
          )}>
            {visibleTabs.map((tab) => {
              const isActive = activeTab === tab.value;
              return (
                <button
                  key={tab.value}
                  onClick={() => onTabChange?.(tab.value)}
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
        )}
      </div>
    </>
  );
}
