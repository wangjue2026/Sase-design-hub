'use client';

import { useState, useEffect } from 'react';

/**
 * Tab 切换时展示加载状态的自定义 Hook
 * 使用 React "在渲染期间调整 state" 模式检测 tab 变化
 * 切换 tab 后短暂展示 loading，模拟内容加载过程
 */
export function useTabLoading(activeTab: string, duration = 300) {
  const [isLoading, setIsLoading] = useState(false);
  const [prevTab, setPrevTab] = useState(activeTab);

  // 检测 tab 变化，在渲染阶段更新 state（React 官方推荐模式）
  // 参考：https://react.dev/reference/react/useState#storing-information-from-previous-renders
  if (prevTab !== activeTab) {
    setPrevTab(activeTab);
    setIsLoading(true);
  }

  // duration 后结束 loading
  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isLoading, duration]);

  return isLoading;
}
