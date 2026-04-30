'use client';

import { useState } from 'react';
import { BookOpen, Monitor, TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';

// Tab配置
const PAGE_TABS = [
  { value: 'design-guide', label: '设计指南', icon: BookOpen },
  { value: 'demo', label: '体验 DEMO', icon: Monitor },
  { value: 'advantage', label: '优势对比', icon: TrendingUp },
];

function DesignGuideContent() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-[#F7F9FC] rounded-[2px] p-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">规范简介</h3>
        <p className="text-[13px] text-[#6F7785] leading-6">
          体验愿景是SASE零信任产品的顶层设计理念，定义了产品的核心用户体验目标和设计方向。
          通过统一的视觉语言、交互范式和组件规范，确保产品在不同场景下提供一致、高效、安全的使用体验。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">核心理念</h3>
        
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">1</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">零信任原则</p>
              <p className="text-[12px] text-[#6F7785] mt-1">永不默认信任，始终验证，最小权限原则</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">2</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">安全无感化</p>
              <p className="text-[12px] text-[#6F7785] mt-1">将安全策略融入用户工作流，减少安全操作对效率的干扰</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">3</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">一致性体验</p>
              <p className="text-[12px] text-[#6F7785] mt-1">统一视觉语言和交互范式，降低用户学习成本</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">4</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">渐进式披露</p>
              <p className="text-[12px] text-[#6F7785] mt-1">信息按需展示，避免认知过载</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DemoContent() {
  return (
    <div className="p-6 flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <p className="text-[14px] text-[#6F7785]">体验愿景 DEMO 敬请期待</p>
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

export function ExperienceVisionPage() {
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
      <PageHeader title="体验愿景" tabs={PAGE_TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 overflow-y-auto">
        {renderContent()}
      </div>
    </div>
  );
}
