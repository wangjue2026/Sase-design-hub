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
          表格操作规范定义了数据表格中的常用操作交互模式，包括行内操作、批量操作、排序筛选等，
          确保用户在处理表格数据时获得一致的体验。
        </p>
      </div>
    </div>
  );
}

function DemoContent() {
  return (
    <div className="p-6 flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <p className="text-[14px] text-[#6F7785]">表格操作 DEMO 敬请期待</p>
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

export function TableOperationPage() {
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
      <PageHeader title="表格操作" tabs={PAGE_TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 overflow-y-auto">{renderContent()}</div>
    </div>
  );
}
