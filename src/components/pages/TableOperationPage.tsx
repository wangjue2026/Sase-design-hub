'use client';

import { useState } from 'react';
import { PageHeader } from '../layout/PageHeader';
import { useTabLoading } from '@/hooks/useTabLoading';
import { ContentLoading } from '@/components/ui/content-loading';
import DesignGuideViewer from '@/components/shared/DesignGuideViewer';

const pageTabs = [
  { value: 'demo', label: '体验 DEMO', disabled: true },
  { value: 'design-guide', label: '设计指南' },
  { value: 'comparison', label: '优势对比', disabled: true },
];

// 设计指南内容
function DesignGuideContent() {
  return (
    <DesignGuideViewer pageName="表格操作" defaultSrc="/table-operation-guide.svg" alt="表格操作设计指南" />
  );
}

export function TableOperationPage() {
  const [activeTab, setActiveTab] = useState('design-guide');
  const isLoading = useTabLoading(activeTab);

  return (
    <div className="flex flex-col h-full">
      <div className="bg-white rounded-[2px] flex-1 overflow-auto h-full">
        <PageHeader
          title="表格操作"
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
                <div>
                  <div className="text-sm text-[#6F7785]">表格操作 - 体验DEMO内容待补充</div>
                </div>
              )}
              {activeTab === 'comparison' && (
                <div>
                  <div className="text-sm text-[#6F7785]">表格操作 - 优势对比内容待补充</div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
