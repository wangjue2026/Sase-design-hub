import { NextRequest, NextResponse } from 'next/server';
import { FetchClient, Config, HeaderUtils } from 'coze-coding-dev-sdk';

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();
    
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    const config = new Config();
    const client = new FetchClient(config, customHeaders);

    const response = await client.fetch(url);

    // 提取图片信息
    const images = response.content
      .filter((item: any) => item.type === 'image')
      .map((item: any) => ({
        url: item.image?.display_url || item.image?.image_url,
        width: item.image?.width,
        height: item.image?.height,
        thumbnail: item.image?.thumbnail_display_url,
      }));

    return NextResponse.json({
      success: response.status_code === 0,
      title: response.title,
      images,
      originalUrl: response.url,
    });
  } catch (error) {
    console.error('Fetch image error:', error);
    return NextResponse.json({ error: 'Failed to fetch URL' }, { status: 500 });
  }
}
