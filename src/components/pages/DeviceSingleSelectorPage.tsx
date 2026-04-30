'use client';

import { useState } from 'react';
import { BookOpen, Monitor, TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';

const PAGE_TABS = [
  { value: 'design-guide', label: '设计指南', icon: BookOpen },
  { value: 'demo', label: '体验 DEMO', icon: Monitor },
  { value: 'advantage', label: '优势对比', icon: TrendingUp },
];

function DesignGuideContent() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-[#F7F9FC] rounded-[2px] p-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">组件概述</h3>
        <p className="text-[13px] text-[#6F7785] leading-6">
          设备选择器（单选）允许用户从设备列表中选择单个设备，支持搜索、筛选、树形浏览等交互方式，
          适用于设备详情查看、单设备策略配置等单设备操作场景。
        </p>
      </div>
    </div>
  );
}

function DemoContent() {
  return (
    <div className="p-6 flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <p className="text-[14px] text-[#6F7785]">设备选择器（单选）DEMO 敬请期待</p>
      </div>
    </div>
  );
}

function AdvantageContent() {
  return (
    <div className="p-6 flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <p className="text-[14px] text-[#6F7785]">优势对比内容敬请期待</p>
      </div>
    </div>
  );
}

export function DeviceSingleSelectorPage() {
  const [activeTab, setActiveTab] = useState('design-guide');
  const renderContent = () => {
    switch (activeTab) {
      case 'design-guide': return <DesignGuideContent />;
      case 'demo': return <DemoContent />;
      case 'advantage': return <AdvantageContent />;
      default: return <DesignGuideContent />;
    }
  };
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="设备选择器（单选）" tabs={PAGE_TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 overflow-y-auto">{renderContent()}</div>
    </div>
  );
}
