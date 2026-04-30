'use client';

import { useState } from 'react';
import { PageHeader } from '../layout/PageHeader';
import { useTabLoading } from '@/hooks/useTabLoading';
import { ContentLoading } from '@/components/ui/content-loading';

const pageTabs = [
  { value: 'design-guide', label: '设计指南' },
  { value: 'demo', label: '体验DEMO' },
  { value: 'comparison', label: '优势对比' },
];

export function DeviceSingleSelectorPage() {
  const [activeTab, setActiveTab] = useState('design-guide');
  const isLoading = useTabLoading(activeTab);

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="设备选择器（单选）"
        tabs={pageTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      <div className="flex-1 overflow-auto p-3">
        <div className="bg-white rounded-[2px] h-full">
          {isLoading ? (
            <ContentLoading />
          ) : (
            <div className="p-6">
              {activeTab === 'design-guide' && (
                <div className="text-sm text-[#6F7785]">设备选择器（单选）- 设计指南内容待补充</div>
              )}
              {activeTab === 'demo' && (
                <div className="text-sm text-[#6F7785]">设备选择器（单选）- 体验DEMO内容待补充</div>
              )}
              {activeTab === 'comparison' && (
                <div className="text-sm text-[#6F7785]">设备选择器（单选）- 优势对比内容待补充</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
