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

// 设计指南内容
function DesignGuideContent() {
  return (
    <div className="overflow-auto">
      <div className="w-full overflow-hidden">
        <img 
          src="/device-single-selector-guide.svg" 
          alt="设备选择器（单选）设计指南"
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}

export function DeviceSingleSelectorPage() {
  const [activeTab, setActiveTab] = useState('design-guide');
  const isLoading = useTabLoading(activeTab);

  return (
    <div className="flex flex-col h-full">
      <div className="bg-white rounded-[2px] flex-1 overflow-auto h-full">
        <PageHeader
          title="设备选择器（单选）"
          description="在单选设备的场景下，因为往往需要结合分组结构来精准定位设备，所以需要定义组件样式"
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
                  <div className="text-sm text-[#6F7785]">设备选择器（单选）- 体验DEMO内容待补充</div>
                </div>
              )}
              {activeTab === 'comparison' && (
                <div>
                  <div className="text-sm text-[#6F7785]">设备选择器（单选）- 优势对比内容待补充</div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
