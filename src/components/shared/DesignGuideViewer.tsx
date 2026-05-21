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
 * 渲染策略：先等待 API 返回，若有自定义 SVG 则直接展示（不闪烁默认内容）；
 * 若无自定义内容再展示默认内容。加载中显示骨架占位。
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
        setLoading(true);
        fetchCustomGuide();
      }
    };
    window.addEventListener('design-guide-updated', handleUpdate);
    return () => window.removeEventListener('design-guide-updated', handleUpdate);
  }, [pageName, fetchCustomGuide]);

  // 加载中：显示骨架占位，避免空白
  if (loading) {
    return (
      <div className="w-full flex justify-center">
        <div className="w-full max-w-[1200px] h-[300px] rounded bg-[#EDF1F7] animate-pulse" />
      </div>
    );
  }

  // API 已返回且存在自定义 SVG → 使用自定义内容，居中展示
  if (customSvg) {
    return (
      <div className="w-full flex justify-center">
        <div className="w-full max-w-[1200px] overflow-hidden" dangerouslySetInnerHTML={{ __html: customSvg }} />
      </div>
    );
  }

  // 默认内容（children 优先于 defaultSrc），居中展示
  if (children) {
    return (
      <div className="w-full flex justify-center">
        <div className="w-full max-w-[1200px]">{children}</div>
      </div>
    );
  }

  if (defaultSrc) {
    return (
      <div className="w-full flex justify-center">
        <div className="w-full max-w-[1200px] overflow-hidden">
          <img
            src={defaultSrc}
            alt={alt}
            className="w-full h-auto"
          />
        </div>
      </div>
    );
  }

  return null;
}
