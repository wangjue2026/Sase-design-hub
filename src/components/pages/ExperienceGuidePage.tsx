'use client';

export default function ExperienceGuidePage() {
  return (
    <div className="h-full flex items-center justify-center p-6">
      <div className="bg-white rounded-[2px] p-4 w-full max-w-3xl">
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 rounded-xl bg-[#EEF2FF] flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-[#4F46E5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <h2 className="text-[18px] font-semibold text-[#1F2937] mb-2">体验指南</h2>
          <p className="text-[13px] text-[#6B7280] text-center">
            统一的设计原则与体验标准，内容即将上线
          </p>
        </div>
      </div>
    </div>
  );
}
