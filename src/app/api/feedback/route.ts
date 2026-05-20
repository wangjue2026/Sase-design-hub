import { NextRequest, NextResponse } from 'next/server';

// 内存存储反馈数据（服务器重启后清空）
interface FeedbackItem {
  id: number;
  pageName: string;
  rating: number;
  suggestion: string;
  name: string;
  createdAt: string;
}

const feedbackList: FeedbackItem[] = [];
let nextId = 1;

// POST: 保存反馈
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { pageName, rating, suggestion, name } = body;

    if (!pageName || rating === undefined || !suggestion) {
      return NextResponse.json(
        { error: '缺少必填字段' },
        { status: 400 }
      );
    }

    const item: FeedbackItem = {
      id: nextId++,
      pageName,
      rating,
      suggestion,
      name: name || '',
      createdAt: new Date().toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).replace(/\//g, '-'),
    };

    feedbackList.unshift(item); // 最新的在前

    return NextResponse.json({ success: true, id: item.id });
  } catch {
    return NextResponse.json(
      { error: '保存反馈失败' },
      { status: 500 }
    );
  }
}

// GET: 获取反馈列表
export async function GET() {
  return NextResponse.json({ list: feedbackList, total: feedbackList.length });
}
