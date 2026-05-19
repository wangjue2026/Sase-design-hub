'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

interface FeedbackPopoverProps {
  pageName: string;
  onClose: () => void;
}

export default function FeedbackPopover({ pageName, onClose }: FeedbackPopoverProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [suggestion, setSuggestion] = useState('');
  const [name, setName] = useState('');
  const popoverRef = useRef<HTMLDivElement>(null);

  // 点击外部关闭
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    // 延迟绑定，避免打开时就触发
    const timer = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 100);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  // 获取星级描述
  const getRatingLabel = (star: number): string => {
    const labels: Record<number, string> = {
      0.5: '非常不满意',
      1: '非常不满意',
      1.5: '很不满意',
      2: '很不满意',
      2.5: '不满意',
      3: '不满意',
      3.5: '一般',
      4: '一般',
      4.5: '满意',
      5: '非常满意',
    };
    return labels[star] || '';
  };

  const displayRating = hoverRating || rating;

  const handleStarClick = (star: number, isHalf: boolean) => {
    const value = isHalf ? star - 0.5 : star;
    setRating(value);
  };

  const handleStarHover = (star: number, isHalf: boolean) => {
    const value = isHalf ? star - 0.5 : star;
    setHoverRating(value);
  };

  const handleConfirm = () => {
    // TODO: 提交反馈数据到后端
    console.log('Feedback submitted:', { pageName, rating, suggestion, name });
    onClose();
  };

  return (
    <div
      ref={popoverRef}
      className="absolute right-0 top-full mt-2 w-[360px] bg-white rounded-[2px] shadow-[0_4px_16px_rgba(30,35,43,0.14)] z-50"
    >
      {/* 头部 */}
      <div className="px-5 pt-5 pb-3">
        <h3 className="text-[16px] font-semibold text-[#2F3540] leading-[24px]">建议反馈</h3>
      </div>

      <div className="px-5 pb-5 space-y-5">
        {/* 1. 满意度评价 */}
        <div>
          <p className="text-[13px] text-[#2F3540] leading-[21px] mb-2">
            您对&quot;{pageName}&quot;的整体满意度是？
          </p>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <div key={star} className="relative w-[28px] h-[28px] cursor-pointer">
                {/* 左半星 */}
                <div
                  className="absolute inset-0 w-1/2 overflow-hidden"
                  onMouseEnter={() => handleStarHover(star, true)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => handleStarClick(star, true)}
                >
                  <StarIcon
                    filled={displayRating >= star - 0.5}
                    size={28}
                  />
                </div>
                {/* 右半星 */}
                <div
                  className="absolute inset-0 w-1/2 overflow-hidden"
                  style={{ left: '50%' }}
                  onMouseEnter={() => handleStarHover(star, false)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => handleStarClick(star, false)}
                >
                  <StarIcon
                    filled={displayRating >= star}
                    size={28}
                  />
                </div>
              </div>
            ))}
            {displayRating > 0 && (
              <span className="ml-2 text-[12px] text-[#6F7785] leading-[20px]">
                {getRatingLabel(displayRating)}
              </span>
            )}
          </div>
        </div>

        {/* 2. 优化建议 */}
        <div>
          <p className="text-[13px] text-[#2F3540] leading-[21px] mb-2">
            对该规范有什么优化建议吗？
          </p>
          <textarea
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            placeholder="请输入您的优化建议..."
            className="w-full h-[80px] px-3 py-2 text-[13px] text-[#2F3540] leading-[21px] bg-[#F7F9FC] border border-[#D3D7DE] rounded-[2px] resize-none outline-none focus:border-[#1C6EFF] focus:shadow-[0_0_0_2px_rgba(28,110,255,0.1)] placeholder:text-[#A1A7B3]"
          />
        </div>

        {/* 3. 姓名 */}
        <div>
          <p className="text-[13px] text-[#2F3540] leading-[21px] mb-2">您的姓名</p>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="设计师进一步与您沟通"
            className="w-full h-[32px] px-3 text-[13px] text-[#2F3540] leading-[32px] bg-[#F7F9FC] border border-[#D3D7DE] rounded-[2px] outline-none focus:border-[#1C6EFF] focus:shadow-[0_0_0_2px_rgba(28,110,255,0.1)] placeholder:text-[#A1A7B3]"
          />
        </div>

        {/* 按钮 */}
        <div className="flex justify-center gap-3 pt-1">
          <button
            onClick={handleConfirm}
            className="h-[32px] px-[20px] text-[13px] font-semibold text-white bg-[#1C6EFF] rounded-[2px] hover:bg-[#4FA1FF] active:bg-[#1458CC] transition-colors"
          >
            确定
          </button>
          <button
            onClick={onClose}
            className="h-[32px] px-[20px] text-[13px] text-[#6F7785] bg-[#F7F9FC] border border-[#D3D7DE] rounded-[2px] hover:bg-[#EDF1F7] transition-colors"
          >
            取消
          </button>
        </div>
      </div>
    </div>
  );
}

/** 星星图标组件 */
function StarIcon({ filled, size }: { filled: boolean; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? '#F5A623' : '#D3D7DE'}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 2L14.9 8.6L22 9.3L16.8 14L18.2 21L12 17.3L5.8 21L7.2 14L2 9.3L9.1 8.6L12 2Z" />
    </svg>
  );
}
