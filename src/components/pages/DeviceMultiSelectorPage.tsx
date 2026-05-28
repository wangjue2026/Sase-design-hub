'use client';

import { useState, useEffect, useCallback } from 'react';
import { PageHeader } from '../layout/PageHeader';
import { useTabLoading } from '@/hooks/useTabLoading';
import { ContentLoading } from '@/components/ui/content-loading';
import { DeviceMultiSelectorDemo } from './DeviceMultiSelectorModal';
import DesignGuideViewer from '@/components/shared/DesignGuideViewer';
import { Download, FileText, Zap, Copy, Check } from 'lucide-react';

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
  const [code, setCode] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/device-multi-selector-basic-code.tsx')
      .then(res => res.ok ? res.text() : '代码加载失败')
      .then(text => {
        setCode(text);
        setLoading(false);
      })
      .catch(() => {
        setCode('代码加载失败');
        setLoading(false);
      });
  }, []);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [code]);

  return (
    <div className="space-y-6">
      {/* 一级标题 */}
      <h3 className="text-[16px] leading-[24px] text-[#2F3540] font-semibold">设备多选-基础版</h3>

      {/* 1. Skill 技能 */}
      <div>
        <h4 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold">1. Skill 技能</h4>
        <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
          将Skill技能文件发给AI后，告诉AI&quot;在 xxx 位置，应用设备多选skill，制作该配置项。&quot;
        </p>
        <div className="mt-3 flex gap-4">
          {/* 卡片1：通用AI技能 */}
          <a
            href="/device-multi-selector-basic.md"
            download="device-multi-selector-basic.md"
            className="flex-1 flex items-start gap-3.5 p-4 rounded-lg bg-gradient-to-br from-white to-[#EFF6FF] border border-[#D6E4F7] shadow-none hover:shadow-none hover:border-[#B8D4F5] transition-all cursor-pointer no-underline group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E0ECFF] to-[#C4D9F8] flex items-center justify-center shrink-0">
              <FileText className="w-[18px] h-[18px] text-[#1C6EFF]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] leading-[21px] text-[#2F3540] font-semibold group-hover:text-[#1C6EFF] transition-colors">通用AI技能</div>
              <div className="text-[12px] leading-[20px] text-[#8F959E] mt-0.5">.md后缀文件，适合多数AI工具</div>
            </div>
            <Download className="w-4 h-4 text-[#B0B5BD] group-hover:text-[#1C6EFF] group-hover:translate-y-0.5 shrink-0 mt-1.5 transition-all" />
          </a>

          {/* 卡片2：扣子技能 */}
          <a
            href="/device-multi-selector-basic.skill"
            download="device-multi-selector-basic.skill"
            className="flex-1 flex items-start gap-3.5 p-4 rounded-lg bg-gradient-to-br from-white to-[#EFF6FF] border border-[#D6E4F7] shadow-none hover:shadow-none hover:border-[#B8D4F5] transition-all cursor-pointer no-underline group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E0ECFF] to-[#C4D9F8] flex items-center justify-center shrink-0">
              <Zap className="w-[18px] h-[18px] text-[#1C6EFF]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] leading-[21px] text-[#2F3540] font-semibold group-hover:text-[#1C6EFF] transition-colors">扣子技能</div>
              <div className="text-[12px] leading-[20px] text-[#8F959E] mt-0.5">.skill后缀文件，适合扣子使用</div>
            </div>
            <Download className="w-4 h-4 text-[#B0B5BD] group-hover:text-[#1C6EFF] group-hover:translate-y-0.5 shrink-0 mt-1.5 transition-all" />
          </a>
        </div>
      </div>

      {/* 2. 代码块 */}
      <div>
        <h4 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold">2. 代码块</h4>
        <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
          将以下代码复制后，告诉AI&quot;在 xxx 位置，应用以下设备多选的代码块，制作该配置项。&quot;
        </p>
        <div className="mt-2">
          <div className="relative h-[250px] bg-[#F7F9FC] rounded-lg border border-[#E1E5EB] overflow-hidden">
            {/* 复制按钮 */}
            <button
              onClick={handleCopy}
              className="absolute top-2 right-2 z-10 flex items-center gap-1 px-2.5 py-1 rounded-[2px] text-[12px] leading-[20px] border border-[#D3D7DE] bg-white hover:border-[#1C6EFF] hover:text-[#1C6EFF] text-[#6F7785] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#12A679]" />
                  <span className="text-[#12A679]">已复制</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>复制</span>
                </>
              )}
            </button>
            {/* 代码内容 */}
            <div className="h-full overflow-auto p-3 pr-20">
              {loading ? (
                <div className="text-[12px] text-[#8F959E]">加载中...</div>
              ) : (
                <pre className="text-[12px] leading-[20px] text-[#6F7785] font-mono whitespace-pre">
                  <code>{code}</code>
                </pre>
              )}
            </div>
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
