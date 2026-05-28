'use client';

interface ToolsResourcePageProps {
  activeKey?: string;
}

export default function ToolsResourcePage({ activeKey = 'tools-seerdesign-skill' }: ToolsResourcePageProps) {
  return (
    <div className="h-full flex items-center justify-center p-6">
      <div className="bg-white rounded-[2px] p-4 w-full max-w-3xl">
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 rounded-xl bg-[#EEF4FF] flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-[#1C6EFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <h2 className="text-[16px] font-semibold text-[#2F3540] mb-2">
            {activeKey === 'tools-seerdesign-skill' ? 'SeerDesign规范技能' : 'SASE体验目标'}
          </h2>
          <p className="text-[12px] text-[#6F7785] text-center">
            内容即将上线
          </p>
        </div>
      </div>
    </div>
  );
}
