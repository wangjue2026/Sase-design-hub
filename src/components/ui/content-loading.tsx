'use client';

import { cn } from '@/lib/utils';

/**
 * 内容区骨架屏加载组件
 * 模拟页面内容的加载态
 */
export function ContentLoading({ className }: { className?: string }) {
  return (
    <div className={cn('space-y-5 p-6', className)}>
      {/* 标题骨架 */}
      <div className="space-y-2">
        <div className="h-5 w-32 animate-pulse rounded-[2px] bg-[#EDF1F7]" />
        <div className="h-3 w-64 animate-pulse rounded-[2px] bg-[#EDF1F7]" />
      </div>

      {/* 卡片骨架 */}
      <div className="rounded-[2px] border border-[#E1E5EB] p-4 space-y-3">
        <div className="h-4 w-24 animate-pulse rounded-[2px] bg-[#EDF1F7]" />
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded-[2px] bg-[#EDF1F7]" />
          <div className="h-3 w-4/5 animate-pulse rounded-[2px] bg-[#EDF1F7]" />
          <div className="h-3 w-3/5 animate-pulse rounded-[2px] bg-[#EDF1F7]" />
        </div>
      </div>

      {/* 列表骨架 */}
      <div className="space-y-3">
        <div className="h-4 w-20 animate-pulse rounded-[2px] bg-[#EDF1F7]" />
        <div className="rounded-[2px] border border-[#E1E5EB] divide-y divide-[#E1E5EB]">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-4 px-4 py-3">
              <div className="h-3 w-16 animate-pulse rounded-[2px] bg-[#EDF1F7]" />
              <div className="h-3 flex-1 animate-pulse rounded-[2px] bg-[#EDF1F7]" />
              <div className="h-3 w-12 animate-pulse rounded-[2px] bg-[#EDF1F7]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
