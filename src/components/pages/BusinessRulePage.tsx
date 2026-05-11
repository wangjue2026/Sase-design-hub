'use client';

export default function BusinessRulePage() {
  return (
    <div className="h-full flex items-center justify-center p-6">
      <div className="bg-white rounded-[2px] p-4 w-full max-w-3xl">
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 rounded-xl bg-[#ECFEFF] flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-[#0891B2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h2 className="text-[18px] font-semibold text-[#1F2937] mb-2">业务规范</h2>
          <p className="text-[13px] text-[#6B7280] text-center">
            覆盖授权、告警等核心业务场景的交互规范，内容即将上线
          </p>
        </div>
      </div>
    </div>
  );
}
