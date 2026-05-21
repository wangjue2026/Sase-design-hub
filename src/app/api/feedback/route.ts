import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';

interface FeedbackRecord {
  id: number;
  page_name: string;
  rating: string; // numeric type from DB comes as string
  suggestion: string;
  name: string | null;
  created_at: string;
}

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

    const client = getSupabaseClient();
    const { data, error } = await client
      .from('feedback')
      .insert({
        page_name: pageName,
        rating: String(rating),
        suggestion,
        name: name || '',
      })
      .select('id')
      .single();

    if (error) throw new Error(`保存反馈失败: ${error.message}`);

    return NextResponse.json({ success: true, id: data.id });
  } catch (err) {
    const message = err instanceof Error ? err.message : '保存反馈失败';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

// GET: 获取反馈列表
export async function GET() {
  try {
    const client = getSupabaseClient();

    // 获取列表，按时间倒序
    const { data, error } = await client
      .from('feedback')
      .select('id, page_name, rating, suggestion, name, created_at')
      .order('created_at', { ascending: false })
      .limit(1000);

    if (error) throw new Error(`查询列表失败: ${error.message}`);

    const list = ((data || []) as FeedbackRecord[]).map((item) => ({
      id: item.id,
      pageName: item.page_name,
      rating: parseFloat(item.rating),
      suggestion: item.suggestion,
      name: item.name || '',
      createdAt: new Date(item.created_at).toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'Asia/Shanghai',
      }).replace(/\//g, '-'),
    }));

    return NextResponse.json({ list, total: list.length });
  } catch (err) {
    const message = err instanceof Error ? err.message : '查询反馈失败';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
