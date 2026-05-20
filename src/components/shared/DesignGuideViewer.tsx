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
 */
export default function DesignGuideViewer({ pageName, defaultSrc, alt = '设计指南', children }: DesignGuideViewerProps) {
  const [customSvg, setCustomSvg] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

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
      setLoading(false);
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

  if (loading) {
    return (
      <div className="w-full flex items-center justify-center py-8">
        <span className="text-[#6F7785] text-sm">加载中...</span>
      </div>
    );
  }

  if (customSvg) {
    return (
      <div className="w-full overflow-hidden" dangerouslySetInnerHTML={{ __html: customSvg }} />
    );
  }

  // 如果有 children（富 HTML 默认内容），优先使用
  if (children) {
    return <>{children}</>;
  }

  // 否则使用默认 SVG 图片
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
