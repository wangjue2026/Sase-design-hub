'use client';

import { useEffect, useState, useCallback, type ReactNode } from 'react';

interface DesignGuideViewerProps {
  /** 页面名称，如 '高级搜索' */
  pageName: string;
  /** 默认静态 SVG 路径，如 '/advanced-search-guide.svg' */
  defaultSrc?: string;
  /** alt 文本 */
  alt?: string;
  /** 默认内容（用于非 SVG 类型的设计指南，如富 HTML） */
  children?: ReactNode;
}

/**
 * 设计指南查看器
 * 优先从 API 加载自定义上传的 SVG 内容，若无则 fallback 到默认静态 SVG 或 children
 * 监听 design-guide-updated 事件自动刷新
 *
 * 渲染策略：先立即展示默认内容（children/defaultSrc），API 返回后若存在自定义 SVG 则替换。
 * 避免加载期间页面空白。
 */
export default function DesignGuideViewer({ pageName, defaultSrc, alt = '设计指南', children }: DesignGuideViewerProps) {
  const [customSvg, setCustomSvg] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  const fetchCustomGuide = useCallback(async () => {
    try {
      const res = await fetch(`/api/design-guide?pageName=${encodeURIComponent(pageName)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.svgContent) {
          setCustomSvg(data.svgContent);
          return;
        }
      }
      setCustomSvg(null);
    } catch {
      setCustomSvg(null);
    } finally {
      setChecked(true);
    }
  }, [pageName]);

  useEffect(() => {
    fetchCustomGuide();
  }, [fetchCustomGuide]);

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.pageName === pageName) {
        fetchCustomGuide();
      }
    };
    window.addEventListener('design-guide-updated', handleUpdate);
    return () => window.removeEventListener('design-guide-updated', handleUpdate);
  }, [pageName, fetchCustomGuide]);

  // API 已返回且存在自定义 SVG → 使用自定义内容
  if (checked && customSvg) {
    return (
      <div className="w-full overflow-hidden flex justify-center" dangerouslySetInnerHTML={{ __html: customSvg }} />
    );
  }

  // 默认内容（children 优先于 defaultSrc）
  // 无论 API 是否返回，都立即展示默认内容，避免页面空白
  if (children) {
    return <>{children}</>;
  }

  if (defaultSrc) {
    return (
      <div className="w-full overflow-hidden">
        <img
          src={defaultSrc}
          alt={alt}
          className="w-full h-auto"
        />
      </div>
    );
  }

  return null;
}
