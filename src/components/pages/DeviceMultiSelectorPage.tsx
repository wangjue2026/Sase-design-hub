'use client';

import { useState } from 'react';
import { PageHeader } from '../layout/PageHeader';
import { useTabLoading } from '@/hooks/useTabLoading';
import { ContentLoading } from '@/components/ui/content-loading';
import { DeviceMultiSelectorDemo } from './DeviceMultiSelectorModal';

const pageTabs = [
  { value: 'demo', label: '体验 DEMO' },
  { value: 'design-guide', label: '设计指南' },
  { value: 'comparison', label: '优势对比', disabled: true },
];

// 设计指南内容
function DesignGuideContent() {
  return (
    <div className="overflow-auto">
      <div className="w-full overflow-hidden">
        <img 
          src="/device-multi-selector-guide.svg" 
          alt="设备选择器（多选）设计指南"
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}

export function DeviceMultiSelectorPage() {
  const [activeTab, setActiveTab] = useState('demo');
  const isLoading = useTabLoading(activeTab);

  return (
    <div className="flex flex-col h-full">
      <div className="bg-white rounded-[2px] flex-1 overflow-auto h-full">
        <PageHeader
          title="设备选择器（多选）"
          description="以穿梭框的形式，将平台常用的设备选择功能定义成标准的组件规范，从而确保全平台选择设备的体验一致且高效"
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
              {activeTab === 'demo' && <DeviceMultiSelectorDemo />}
              {activeTab === 'comparison' && (
                <div>
                  <div className="text-sm text-[#6F7785]">设备选择器（多选）- 优势对比内容待补充</div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
