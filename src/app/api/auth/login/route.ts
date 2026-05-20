import { NextRequest, NextResponse } from 'next/server';
import { encodeSession } from '../sessions';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { error: '请输入用户名和密码' },
        { status: 400 }
      );
    }

    // Hardcoded user accounts
    const USERS: Record<string, { password: string; displayName: string }> = {
      yyhao: { password: 'yyhao', displayName: '杨友皓' },
      wangjue: { password: 'wangjue123', displayName: '王珏' },
    };

    const user = USERS[username];
    if (!user || user.password !== password) {
      return NextResponse.json(
        { error: '用户名或密码错误' },
        { status: 401 }
      );
    }

    // Encode session data into the cookie token
    const token = encodeSession({
      username,
      displayName: user.displayName,
      createdAt: Date.now(),
    });

    const response = NextResponse.json({
      success: true,
      user: { username, displayName: user.displayName },
    });

    // Set cookie - token contains session data (base64 encoded)
    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.COZE_PROJECT_ENV === 'PROD',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: '登录请求处理失败' },
      { status: 500 }
    );
  }
}
