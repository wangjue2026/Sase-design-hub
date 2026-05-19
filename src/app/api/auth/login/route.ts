import { NextRequest, NextResponse } from 'next/server';

// Hardcoded user accounts
const USERS: Record<string, { password: string; displayName: string }> = {
  yyhao: { password: 'yyhao', displayName: '杨友皓' },
  wangjue: { password: 'wangjue123', displayName: '王珏' },
};

// Simple session store (in-memory, resets on server restart)
const sessions: Record<string, { username: string; displayName: string; createdAt: number }> = {};

function generateToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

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

    const user = USERS[username];
    if (!user || user.password !== password) {
      return NextResponse.json(
        { error: '用户名或密码错误' },
        { status: 401 }
      );
    }

    const token = generateToken();
    sessions[token] = {
      username,
      displayName: user.displayName,
      createdAt: Date.now(),
    };

    const response = NextResponse.json({
      success: true,
      user: { username, displayName: user.displayName },
    });

    // Set cookie with httpOnly for security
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

// Export sessions for other routes to access
export { sessions };
