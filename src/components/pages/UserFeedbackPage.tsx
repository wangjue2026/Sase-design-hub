'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { RefreshCw } from 'lucide-react';

interface FeedbackItem {
  id: number;
  pageName: string;
  rating: number;
  suggestion: string;
  name: string;
  createdAt: string;
}

// 满意度评分渲染
function RatingDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-[2px]">
        {[1, 2, 3, 4, 5].map((star) => {
          const fill = rating >= star ? 1 : rating >= star - 0.5 ? 0.5 : 0;
          return (
            <svg key={star} width="14" height="14" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <clipPath id={`table-star-clip-${star}-${rating}`}>
                  <rect x="0" y="0" width={24 * fill} height="24" />
                </clipPath>
              </defs>
              <path
                d="M12 2L14.9 8.6L22 9.3L16.8 14L18.2 21L12 17.3L5.8 21L7.2 14L2 9.3L9.1 8.6L12 2Z"
                fill="#D3D7DE"
              />
              {fill > 0 && (
                <path
                  d="M12 2L14.9 8.6L22 9.3L16.8 14L18.2 21L12 17.3L5.8 21L7.2 14L2 9.3L9.1 8.6L12 2Z"
                  fill="#F5A623"
                  clipPath={`url(#table-star-clip-${star}-${rating})`}
                />
              )}
            </svg>
          );
        })}
      </div>
      <span className="text-[12px] text-[#6F7785] leading-[20px] ml-1">{rating}分</span>
    </div>
  );
}

// 优化建议浮层 - 最多展示3行，超出则省略号+hover浮层
function SuggestionCell({ suggestion }: { suggestion: string }) {
  const [show, setShow] = useState(false);
  const cellRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number }>({ left: 0, top: 0 });

  const handleEnter = () => {
    if (!cellRef.current) return;
    const rect = cellRef.current.getBoundingClientRect();
    setPos({ left: rect.left, top: rect.bottom + 4 });
    setShow(true);
  };

  return (
    <>
      <div
        ref={cellRef}
        className="cursor-default"
        style={{
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          lineHeight: '20px',
        }}
        onMouseEnter={handleEnter}
        onMouseLeave={() => setShow(false)}
      >
        {suggestion}
      </div>
      {show && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed z-[9999]"
          style={{ left: pos.left, top: pos.top }}
          onMouseEnter={handleEnter}
          onMouseLeave={() => setShow(false)}
        >
          <div className="bg-[#2F3540] text-white text-[12px] leading-[20px] rounded-[2px] px-3 py-2 max-w-[360px] whitespace-normal break-all shadow-[0_4px_16px_rgba(30,35,43,0.14)]">
            {suggestion}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

export default function UserFeedbackPage() {
  const [list, setList] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedback = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/feedback');
      if (res.ok) {
        const data = await res.json();
        setList(data.list || []);
      }
    } catch {
      // 静默失败
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchFeedback();
  }, [fetchFeedback]);

  return (
    <div className="flex flex-col h-full">
      <div className="bg-white rounded-[2px] flex-1 overflow-auto h-full">
        {/* 页头 */}
        <div className="bg-white px-4 pt-4 pb-2 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <h1 className="text-[16px] font-semibold text-[#2F3540] leading-[24px]">
              用户反馈
            </h1>
            <button
              onClick={fetchFeedback}
              className="flex items-center gap-1 h-[24px] text-[13px] text-[#1C6EFF] hover:text-[#4FA1FF] active:text-[#1458CC] transition-colors cursor-pointer bg-transparent border-none outline-none"
            >
              <RefreshCw className="w-[14px] h-[14px]" />
              刷新
            </button>
          </div>
          <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
            访问者在各页面中通过"建议反馈"填写的满意度评分、建议和姓名信息汇总。
          </p>
        </div>

        {/* 表格内容区 */}
        <div className="p-4">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <span className="text-[13px] text-[#6F7785]">加载中...</span>
            </div>
          ) : list.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="#D3D7DE"/>
                <path d="M11 7h2v5h-2zm0 7h2v2h-2z" fill="#D3D7DE"/>
              </svg>
              <p className="text-[13px] text-[#6F7785] mt-3">暂无反馈数据</p>
              <p className="text-[12px] text-[#A1A7B3] mt-1">在页面中点击"建议反馈"即可填写</p>
            </div>
          ) : (
            <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="bg-[#F7F9FC]">
                    <th className="text-left px-3 py-2.5 text-[#6F7785] font-normal leading-[20px] border-b border-[#E1E5EB] w-[60px]">序号</th>
                    <th className="text-left px-3 py-2.5 text-[#6F7785] font-normal leading-[20px] border-b border-[#E1E5EB] w-[180px]">反馈时间</th>
                    <th className="text-left px-3 py-2.5 text-[#6F7785] font-normal leading-[20px] border-b border-[#E1E5EB] w-[120px]">规范名称</th>
                    <th className="text-left px-3 py-2.5 text-[#6F7785] font-normal leading-[20px] border-b border-[#E1E5EB] w-[160px]">满意度评分</th>
                    <th className="text-left px-3 py-2.5 text-[#6F7785] font-normal leading-[20px] border-b border-[#E1E5EB]">优化建议</th>
                    <th className="text-left px-3 py-2.5 text-[#6F7785] font-normal leading-[20px] border-b border-[#E1E5EB] w-[100px]">姓名</th>
                  </tr>
                </thead>
                <tbody>
                  {list.map((item, index) => (
                    <tr
                      key={item.id}
                      className="hover:bg-[#F7F9FC] transition-colors"
                    >
                      <td className="px-3 py-2.5 text-[#2F3540] leading-[20px] border-b border-[#EDF1F7]">{index + 1}</td>
                      <td className="px-3 py-2.5 text-[#2F3540] leading-[20px] border-b border-[#EDF1F7] whitespace-nowrap">{item.createdAt}</td>
                      <td className="px-3 py-2.5 text-[#2F3540] leading-[20px] border-b border-[#EDF1F7]">{item.pageName}</td>
                      <td className="px-3 py-2.5 border-b border-[#EDF1F7]">
                        <RatingDisplay rating={item.rating} />
                      </td>
                      <td className="px-3 py-2.5 text-[#2F3540] text-[13px] leading-[20px] border-b border-[#EDF1F7]">
                        <SuggestionCell suggestion={item.suggestion} />
                      </td>
                      <td className="px-3 py-2.5 text-[#2F3540] leading-[20px] border-b border-[#EDF1F7]">{item.name || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 统计信息 */}
          {list.length > 0 && (
            <div className="mt-3 flex items-center justify-between text-[12px] text-[#6F7785] leading-[20px]">
              <span>共 {list.length} 条反馈</span>
              <span>平均满意度：{(list.reduce((sum, item) => sum + item.rating, 0) / list.length).toFixed(1)} 分</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
