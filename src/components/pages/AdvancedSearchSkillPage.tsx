'use client';

import { useState } from 'react';
import { PageHeader } from '../layout/PageHeader';
import { useTabLoading } from '@/hooks/useTabLoading';
import { ContentLoading } from '@/components/ui/content-loading';
import { SearchPanelSection } from './AdvancedSearchPage';
import DesignGuideViewer from '@/components/shared/DesignGuideViewer';
import { Download, Code2 } from 'lucide-react';

const pageTabs = [
  { value: 'demo', label: '体验 DEMO' },
  { value: 'design-guide', label: '设计指南' },
  { value: 'skill', label: 'Skill/代码块' },
  { value: 'comparison', label: '优势对比', disabled: true },
];

// 设计指南内容
function DesignGuideContent() {
  return (
    <div className="overflow-auto">
      <DesignGuideViewer pageName="高级搜索" defaultSrc="/advanced-search-guide.svg" alt="高级搜索设计指南" />
    </div>
  );
}

// Skill/代码块内容（仅代码块，无Skill技能）
function SkillCodeContent() {
  return (
    <div className="space-y-6">
      {/* 一级标题 */}
      <h3 className="text-[16px] leading-[24px] text-[#2F3540] font-semibold">高级搜索（筛选面板）</h3>

      {/* 1. 代码块 */}
      <div>
        <h4 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold inline-flex items-center gap-2">
          1. 代码块
          <span className="relative inline-flex items-center px-2 py-0.5 text-[10px] leading-[14px] font-bold tracking-wide text-white rounded-[4px] bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] select-none" style={{ letterSpacing: '0.5px' }}>
            推荐
          </span>
        </h4>
        <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
          代码块相比技能，能让AI以更少的消耗，更短的时间，更高的精准度制作DEMO。<br />将代码块文档上传后，通过话术&quot;完全复用该代码块文档，不要自己编造，在xxx位置制作一个高级搜索的筛选面板&quot;来实现demo。
        </p>
        <div className="mt-3 flex gap-4">
          {/* 代码块文档下载卡片 */}
          <a
            href="/advanced-search-filter-code.txt"
            download="advanced-search-filter-code.txt"
            className="flex-1 flex items-start gap-3.5 p-4 rounded-lg bg-gradient-to-br from-white to-[#EFF6FF] border border-[#D6E4F7] shadow-none hover:shadow-none hover:border-[#B8D4F5] transition-all cursor-pointer no-underline group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E0ECFF] to-[#C4D9F8] flex items-center justify-center shrink-0">
              <Code2 className="w-[18px] h-[18px] text-[#1C6EFF]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] leading-[21px] text-[#2F3540] font-semibold group-hover:text-[#1C6EFF] transition-colors">代码块文档</div>
              <div className="text-[12px] leading-[20px] text-[#8F959E] mt-0.5">.txt文档，可上传至任意AI工具</div>
            </div>
            <Download className="w-4 h-4 text-[#B0B5BD] group-hover:text-[#1C6EFF] group-hover:translate-y-0.5 shrink-0 mt-1.5 transition-all" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function AdvancedSearchSkillPage() {
  const [activeTab, setActiveTab] = useState('demo');
  const isLoading = useTabLoading(activeTab);

  return (
    <div className="flex flex-col h-full">
      <div className="bg-white rounded-[2px] flex-1 overflow-auto h-full">
        <PageHeader
          title="高级搜索"
          description="以结构化筛选面板的形式，将平台常用的搜索功能定义成标准的组件规范，支持多条件组合筛选与关键字检索"
          tabs={pageTabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <div className="p-4">
          {isLoading ? (
            <ContentLoading />
          ) : (
            <>
              {activeTab === 'design-guide' && <DesignGuideContent />}
              {activeTab === 'demo' && (
                <div className="space-y-6">
                  <SearchPanelSection filterPanelVariant="filter" enableAiSearch={false} />
                </div>
              )}
              {activeTab === 'skill' && <SkillCodeContent />}
              {activeTab === 'comparison' && (
                <div>
                  <div className="text-sm text-[#6F7785]">高级搜索 - 优势对比内容待补充</div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
