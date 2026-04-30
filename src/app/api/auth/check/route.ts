import { NextRequest, NextResponse } from 'next/server';
import { checkUsernameExists } from '@/lib/auth-store';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const username = searchParams.get('username');

    if (!username) {
      return NextResponse.json(
        { error: '请提供账号' },
        { status: 400 }
      );
    }

    const exists = checkUsernameExists(username);

    return NextResponse.json({ exists });
  } catch {
    return NextResponse.json(
      { error: '校验失败，请稍后重试' },
      { status: 500 }
    );
  }
}
