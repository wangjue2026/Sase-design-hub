'use client';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  content: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ open, title, content, onConfirm, onCancel }: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.45)' }}
      onClick={onCancel}
    >
      <div
        className="bg-white rounded-lg shadow-lg w-[360px]"
        style={{ boxShadow: '0 4px 16px rgba(30, 35, 43, 0.14)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 pt-6 pb-2">
          <h3 className="text-[16px] font-semibold text-[#2F3540]">{title}</h3>
        </div>
        <div className="px-6 pb-6">
          <p className="text-[13px] text-[#6F7785] leading-5">{content}</p>
        </div>
        <div className="flex items-center justify-end gap-2 px-6 pb-6">
          <button
            onClick={onCancel}
            className="h-[32px] px-4 text-[13px] text-[#2F3540] bg-white border border-[#D3D7DE] rounded-[2px] hover:bg-[#F7F9FC] transition-colors"
          >
            取消
          </button>
          <button
            onClick={onConfirm}
            className="h-[32px] px-4 text-[13px] text-white bg-[#1C6EFF] rounded-[2px] hover:bg-[#4FA1FF] active:bg-[#1458CC] transition-colors"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
}
