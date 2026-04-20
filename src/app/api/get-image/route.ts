import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // 直接使用 fetch 获取图片
    const response = await fetch(url);
    
    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to fetch image' }, { status: 500 });
    }

    // 获取图片内容
    const imageBuffer = await response.arrayBuffer();
    const imageBase64 = Buffer.from(imageBuffer).toString('base64');
    
    // 获取内容类型
    const contentType = response.headers.get('content-type') || 'image/jpeg';
    
    // 返回 base64 图片
    return NextResponse.json({
      success: true,
      image: `data:${contentType};base64,${imageBase64}`,
      contentType,
    });
  } catch (error) {
    console.error('Fetch image error:', error);
    return NextResponse.json({ error: 'Failed to fetch image' }, { status: 500 });
  }
}
