'use client';

import { useState, useRef, useEffect } from 'react';

interface FeedbackPopoverProps {
  pageName: string;
  onClose: () => void;
}

export default function FeedbackPopover({ pageName, onClose }: FeedbackPopoverProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [suggestion, setSuggestion] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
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

  // 获取某颗星的填充比例：0 / 0.5 / 1
  const getStarFill = (star: number): number => {
    if (displayRating >= star) return 1;
    if (displayRating >= star - 0.5) return 0.5;
    return 0;
  };

  const handleStarClick = (star: number, isHalf: boolean) => {
    const value = isHalf ? star - 0.5 : star;
    setRating(value);
  };

  const handleStarHover = (star: number, isHalf: boolean) => {
    const value = isHalf ? star - 0.5 : star;
    setHoverRating(value);
  };

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [countdown, setCountdown] = useState(4);

  const handleClose = () => {
    setSuccess(false);
    setCountdown(4);
    onClose();
  };

  // 成功状态倒计时
  useEffect(() => {
    if (!success) return;
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleClose();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [success]);

  const handleConfirm = async () => {
    setSubmitted(true);
    if (rating === 0 || !suggestion.trim()) return;
    setSubmitting(true);
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pageName, rating, suggestion, name }),
      });
      setSuccess(true);
      setCountdown(4);
    } catch {
      // 静默失败
    }
    setSubmitting(false);
  };

  return (
    <div
      ref={popoverRef}
      className="absolute right-0 top-full mt-2 w-[360px] bg-white rounded-[2px] shadow-[0_4px_16px_rgba(30,35,43,0.14)] z-50"
    >
      {/* 成功状态 */}
      {success ? (
        <div className="px-5 py-8 flex flex-col items-center">
          {/* 成功图标 */}
          <div className="w-[64px] h-[64px] mb-4">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="32" cy="32" r="30" fill="#E8F5E9" />
              <circle cx="32" cy="32" r="28" fill="#C8E6C9" />
              <circle cx="32" cy="32" r="24" fill="#12A679" />
              <path d="M22 32L29 39L42 26" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          {/* 标题 */}
          <p className="text-[16px] font-semibold text-[#2F3540] leading-[24px] mb-2">建议反馈成功</p>
          {/* 描述 */}
          <p className="text-[13px] text-[#6F7785] leading-[21px] text-center mb-6">
            您的每一次反馈，都在推动SASE体验更进一步。<br />感谢同行，共创卓越。
          </p>
          {/* 关闭按钮 */}
          <button
            onClick={handleClose}
            className="h-[32px] w-[140px] text-[13px] text-[#6F7785] bg-white border border-[#D3D7DE] rounded-[2px] hover:bg-[#F7F9FC] transition-colors"
          >
            关闭（{countdown}s）
          </button>
        </div>
      ) : (
      <>
      {/* 头部 */}
      <div className="px-5 pt-5 pb-3">
        <h3 className="text-[16px] font-semibold text-[#2F3540] leading-[24px]">建议反馈</h3>
      </div>

      <div className="px-5 pb-5 space-y-5">
        {/* 1. 满意度评价 */}
        <div>
          <p className="text-[13px] text-[#2F3540] leading-[21px] mb-2">
            <span className="text-[#CF171D] mr-[2px]">*</span>您对&quot;{pageName}&quot;的整体满意度是？
          </p>
          <div className="flex items-center gap-[4px]">
            {[1, 2, 3, 4, 5].map((star) => {
              const fill = getStarFill(star);
              return (
                <div key={star} className="relative w-[28px] h-[28px] cursor-pointer">
                  {/* 左半星点击区域 */}
                  <div
                    className="absolute inset-0 w-1/2 z-10"
                    onMouseEnter={() => handleStarHover(star, true)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => handleStarClick(star, true)}
                  />
                  {/* 右半星点击区域 */}
                  <div
                    className="absolute inset-0 w-1/2 z-10"
                    style={{ left: '50%' }}
                    onMouseEnter={() => handleStarHover(star, false)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => handleStarClick(star, false)}
                  />
                  {/* 星星视觉：灰色底 + 金色clipPath填充 */}
                  <svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <clipPath id={`star-clip-${star}`}>
                        <rect x="0" y="0" width={24 * fill} height="24" />
                      </clipPath>
                    </defs>
                    {/* 灰色底星 */}
                    <path
                      d="M12 2L14.9 8.6L22 9.3L16.8 14L18.2 21L12 17.3L5.8 21L7.2 14L2 9.3L9.1 8.6L12 2Z"
                      fill="#D3D7DE"
                    />
                    {/* 金色填充（按比例裁剪） */}
                    {fill > 0 && (
                      <path
                        d="M12 2L14.9 8.6L22 9.3L16.8 14L18.2 21L12 17.3L5.8 21L7.2 14L2 9.3L9.1 8.6L12 2Z"
                        fill="#F5A623"
                        clipPath={`url(#star-clip-${star})`}
                      />
                    )}
                  </svg>
                </div>
              );
            })}
            {displayRating > 0 && (
              <span className="ml-2 text-[12px] text-[#6F7785] leading-[20px]">
                {displayRating}分 {getRatingLabel(displayRating)}
              </span>
            )}
          </div>
          {submitted && rating === 0 && (
            <p className="text-[12px] text-[#CF171D] leading-[20px] mt-1">请选择满意度评分</p>
          )}
        </div>

        {/* 2. 优化建议 */}
        <div>
          <p className="text-[13px] text-[#2F3540] leading-[21px] mb-2">
            <span className="text-[#CF171D] mr-[2px]">*</span>对该规范有什么优化建议吗？
          </p>
          <textarea
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            placeholder="请输入您的优化建议..."
            className="w-full h-[80px] px-3 py-2 text-[13px] text-[#2F3540] leading-[21px] bg-[#F7F9FC] border border-[#D3D7DE] rounded-[2px] resize-none outline-none focus:border-[#1C6EFF] focus:shadow-[0_0_0_2px_rgba(28,110,255,0.1)] placeholder:text-[#A1A7B3]"
          />
          {submitted && !suggestion.trim() && (
            <p className="text-[12px] text-[#CF171D] leading-[20px] mt-1">请输入优化建议</p>
          )}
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
        <div className="flex justify-end gap-3 pt-1">
          <button
            onClick={handleConfirm}
            className="h-[32px] w-[120px] text-[13px] font-semibold text-white bg-[#1C6EFF] rounded-[2px] hover:bg-[#4FA1FF] active:bg-[#1458CC] transition-colors"
          >
            确定
          </button>
          <button
            onClick={onClose}
            className="h-[32px] w-[120px] text-[13px] text-[#6F7785] bg-[#F7F9FC] border border-[#D3D7DE] rounded-[2px] hover:bg-[#EDF1F7] transition-colors"
          >
            取消
          </button>
        </div>
      </div>
      </>
      )}
    </div>
  );
}
