'use client';

import { useState } from 'react';
import { PageHeader } from '../layout/PageHeader';
import { useTabLoading } from '@/hooks/useTabLoading';
import { ContentLoading } from '@/components/ui/content-loading';
import { DeviceMultiSelectorDemo } from './DeviceMultiSelectorModal';
import DesignGuideViewer from '@/components/shared/DesignGuideViewer';
import { Download } from 'lucide-react';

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
      <DesignGuideViewer pageName="设备选择器（多选）" defaultSrc="/device-multi-selector-guide.svg" alt="设备选择器（多选）设计指南" />
    </div>
  );
}

// Skill/代码块内容
function SkillCodeContent() {
  return (
    <div className="space-y-4">
      {/* 1. Skill技能 */}
      <div className="bg-[#F7F9FC] rounded-[2px] p-4">
        <h4 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold">1. Skill技能</h4>
        <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
          将Skill技能文件发给AI后，告诉AI"在 xxx 位置，应用设备多选skill，制作该配置项。"
        </p>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-[12px] leading-[20px] text-[#6F7785]">Skill文件：</span>
          <a
            href="/device-multi-selector-basic.skill"
            download="device-multi-selector-basic.skill"
            className="inline-flex items-center gap-1.5 h-[28px] px-3 border border-[#D3D7DE] rounded-[2px] bg-white text-[12px] text-[#2F3540] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors cursor-pointer no-underline"
          >
            <Download className="w-3.5 h-3.5" />
            设备多选
          </a>
        </div>
      </div>

      {/* 2. 代码块 */}
      <div className="bg-[#F7F9FC] rounded-[2px] p-4">
        <h4 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold">2. 代码块</h4>
        <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
          将以下代码复制后，告诉AI"在 xxx 位置，应用以下设备多选的代码块，制作该配置项。"
        </p>
        <div className="mt-3">
          <span className="text-[12px] leading-[20px] text-[#6F7785]">代码块：</span>
          <div className="mt-1 h-[300px] bg-[#1E232B] rounded-[2px] border border-[#2A303A] p-3 overflow-auto">
            <pre className="text-[12px] leading-[20px] text-[#8F959E] font-mono">
              <code>{''}</code>
            </pre>
          </div>
        </div>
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
              {activeTab === 'skill' && <SkillCodeContent />}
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
