'use client';

import { PageHeader } from '../layout/PageHeader';

export default function ExperienceVisionPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto">
        <PageHeader title="体验愿景" showFeedback={false} />
        <div className="p-4">
          <div className="bg-white rounded-[2px] p-4">
            <div className="text-sm text-[#6F7785]">体验愿景内容待补充</div>
          </div>
        </div>
      </div>
    </div>
  );
}
