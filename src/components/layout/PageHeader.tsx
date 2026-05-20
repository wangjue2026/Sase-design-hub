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
  tabs: TabItem[];
  activeTab: string;
  onTabChange: (value: string) => void;
  isLoggedIn?: boolean;
}

// 通用页头组件 - 标题 + 描述 + 圆角Tab布局，滚动时隐藏描述并显示底部分隔线
export function PageHeader({ title, description, tabs, activeTab, onTabChange, isLoggedIn: isLoggedInProp }: PageHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement | null>(null);
  
  // 登录状态：优先使用 prop，否则自行检查
  const { isLoggedIn: isLoggedInContext, checkSession: contextCheckSession } = useAuth();
  const [isLoggedInLocal, setIsLoggedInLocal] = useState(false);
  const isLoggedIn = isLoggedInProp ?? isLoggedInContext ?? isLoggedInLocal;

  // 监听 auth-state-changed 事件，重新检查登录状态
  useEffect(() => {
    const handleAuthChange = async () => {
      try {
        const res = await fetch('/api/auth/session');
        const data = await res.json();
        setIsLoggedInLocal(!!data.authenticated);
      } catch {}
    };
    // mount 时检查一次
    handleAuthChange();
    // 监听登录/登出事件
    window.addEventListener('auth-state-changed', handleAuthChange);
    // 也监听 focus 事件（用户从其他标签页回来时重查）
    window.addEventListener('focus', handleAuthChange);
    return () => {
      window.removeEventListener('auth-state-changed', handleAuthChange);
      window.removeEventListener('focus', handleAuthChange);
    };
  }, []);

  // 反馈浮层状态
  const [showFeedback, setShowFeedback] = useState(false);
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
  const visibleTabs = tabs.filter(tab => !tab.disabled);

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
          <div className="flex items-center gap-3" style={{ marginRight: '-4px' }}>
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
                  <img src="/upload-icon.svg" alt="上传" className="w-[14px] h-[14px]" />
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
                onClick={() => setShowFeedback(!showFeedback)}
                className="flex items-center gap-1 h-[24px] text-[13px] text-[#1C6EFF] hover:text-[#4FA1FF] active:text-[#1458CC] transition-colors cursor-pointer bg-transparent border-none outline-none"
              >
                <img src="/feedback-icon.svg" alt="反馈" className="w-[14px] h-[14px]" />
                建议反馈
              </button>
              {showFeedback && (
                <FeedbackPopover
                  pageName={title}
                  onClose={() => setShowFeedback(false)}
                />
              )}
            </div>
          </div>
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
        )}
      </div>
    </>
  );
}
