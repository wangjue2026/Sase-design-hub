'use client';

import { useState } from 'react';
import { Rocket, CheckCircle2, Target, FileCheck, ShieldCheck, Layers, ClipboardCheck, ArrowRightCircle } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { useTabLoading } from '@/hooks/useTabLoading';
import { ContentLoading } from '@/components/ui/content-loading';
import DesignGuideViewer from '@/components/shared/DesignGuideViewer';

// Tab配置
const PAGE_TABS = [
  { value: 'demo', label: '体验 DEMO', disabled: true },
  { value: 'design-guide', label: '设计指南' },
  { value: 'advantage', label: '优势对比', disabled: true },
];

// 设计策略数据
const designStrategies = [
  {
    title: '前置化预检',
    icon: FileCheck,
    description: '在用户发起上架流程前，主动呈现准入条件与必填项清单，避免因信息缺失导致反复驳回。通过预检机制减少无效提交，提升首次通过率。',
  },
  {
    title: '流程可视化',
    icon: Layers,
    description: '完整展示上架流程的每个阶段与当前进度，让用户始终清楚"我在哪里、接下来做什么"。减少用户因流程不透明产生的焦虑和等待感。',
  },
  {
    title: '异常即反馈',
    icon: ShieldCheck,
    description: '任何审核驳回、配置异常、发布失败等状况，第一时间以明确原因和可操作建议告知用户，而非静默等待。让用户能快速定位问题并采取行动。',
  },
];

// 典型子场景体验目标
const scenarioTargets = [
  {
    label: '首次上架部署',
    icon: Rocket,
    target: '引导式填报，5分钟内完成首次上架申请，零学习成本。',
  },
  {
    label: '版本更新发布',
    icon: ClipboardCheck,
    target: '一键复用历史配置，3步完成版本迭代发布，降低重复操作成本。',
  },
  {
    label: '审核驳回处理',
    icon: ArrowRightCircle,
    target: '驳回原因精准定位至具体字段，支持一键修改重新提交，杜绝反复沟通。',
  },
];

function DesignGuideContent() {
  return (
    <DesignGuideViewer pageName="交付上架">
      <div className="space-y-8">
        {/* 01. 标题栏 */}
        <div className="bg-gradient-to-r from-[#E6F2FF] to-[#EEF6FF] rounded-[2px] px-5 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#1C6EFF] flex items-center justify-center shrink-0">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-[#1A1A1A]">01. 交付上架</h2>
            <p className="text-[13px] text-[#4D4D4D] mt-0.5">Delivery & Publishing</p>
          </div>
        </div>

        {/* 必须符合的设计策略 */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-4 h-4 text-[#8C919A]" />
            <h3 className="text-[14px] font-semibold text-[#2F3540]">必须符合的设计策略</h3>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {designStrategies.map((strategy) => {
              const Icon = strategy.icon;
              return (
                <div
                  key={strategy.title}
                  className="bg-white border border-[#E8EBF0] rounded-[2px] overflow-hidden"
                >
                  <div className="w-[3px] h-full bg-[#1C6EFF] absolute left-0 top-0 bottom-0" />
                  <div className="relative pl-4 pr-4 py-5">
                    <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1C6EFF]" />
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-4 h-4 text-[#1C6EFF]" />
                      <h4 className="text-[14px] font-semibold text-[#1A1A1A]">{strategy.title}</h4>
                    </div>
                    <p className="text-[13px] text-[#4D4D4D] leading-[22px]">{strategy.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 典型子场景体验目标 */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-[#8C919A]" />
            <h3 className="text-[14px] font-semibold text-[#2F3540]">典型子场景体验目标</h3>
          </div>

          <div className="space-y-3">
            {scenarioTargets.map((scenario) => {
              const Icon = scenario.icon;
              return (
                <div
                  key={scenario.label}
                  className="bg-[#F7F9FC] rounded-[2px] px-5 py-4 flex items-center gap-4"
                >
                  <div className="bg-white rounded-[2px] px-3 py-1.5 shrink-0 flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5 text-[#1C6EFF]" />
                    <span className="text-[13px] font-medium text-[#2F3540] whitespace-nowrap">{scenario.label}</span>
                  </div>
                  <div className="flex items-start gap-1">
                    <span className="text-[13px] text-[#6F7785] shrink-0">体验目标：</span>
                    <span className="text-[13px] text-[#2F3540]">{scenario.target}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DesignGuideViewer>
  );
}

export function DeliveryPage() {
  const [activeTab, setActiveTab] = useState('design-guide');
  const isLoading = useTabLoading(activeTab);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto">
        <PageHeader
          title="交付上架"
          tabs={PAGE_TABS}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <div className="p-4">
          <div className="bg-white rounded-[2px] p-6">
            {isLoading ? (
              <ContentLoading />
            ) : (
              <>
                {activeTab === 'design-guide' && <DesignGuideContent />}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
