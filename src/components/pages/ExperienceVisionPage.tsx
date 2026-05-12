'use client';

import { useState } from 'react';
import { PageHeader } from '../layout/PageHeader';
import { useTabLoading } from '@/hooks/useTabLoading';
import { ContentLoading } from '@/components/ui/content-loading';

const pageTabs = [
  { value: 'demo', label: '体验 DEMO', disabled: true },
  { value: 'design-guide', label: '设计指南' },
  { value: 'comparison', label: '优势对比', disabled: true },
];

export function ExperienceVisionPage() {
  const [activeTab, setActiveTab] = useState('design-guide');
  const isLoading = useTabLoading(activeTab);

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto">
        <PageHeader
          title="体验愿景"
          tabs={pageTabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <div className="p-4">
          <div className="bg-white rounded-[2px] p-4">
            {isLoading ? (
              <ContentLoading />
            ) : (
              <div>
                {activeTab === 'design-guide' && (
                  <div className="text-sm text-[#6F7785]">体验愿景 - 设计指南内容待补充</div>
                )}
                {activeTab === 'demo' && (
                  <div className="text-sm text-[#6F7785]">体验愿景 - 体验DEMO内容待补充</div>
                )}
                {activeTab === 'comparison' && (
                  <div className="text-sm text-[#6F7785]">体验愿景 - 优势对比内容待补充</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
