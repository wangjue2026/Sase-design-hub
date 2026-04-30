import { NextRequest, NextResponse } from 'next/server';
import { createUser, generateToken, checkUsernameExists } from '@/lib/auth-store';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { error: '请输入账号和密码' },
        { status: 400 }
      );
    }

    // 校验账号格式
    if (username.length < 4 || username.length > 20) {
      return NextResponse.json(
        { error: '账号长度需为4~20个字符' },
        { status: 400 }
      );
    }

    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      return NextResponse.json(
        { error: '账号仅支持字母、数字和下划线' },
        { status: 400 }
      );
    }

    // 校验密码格式
    if (password.length < 6) {
      return NextResponse.json(
        { error: '密码长度不能少于6位' },
        { status: 400 }
      );
    }

    // 检查账号是否已存在
    if (checkUsernameExists(username)) {
      return NextResponse.json(
        { error: '该账号已被注册' },
        { status: 409 }
      );
    }

    // 创建用户
    const success = createUser(username, password);
    if (!success) {
      return NextResponse.json(
        { error: '注册失败，请稍后重试' },
        { status: 500 }
      );
    }

    // 注册成功，自动登录
    const token = generateToken(username);

    return NextResponse.json({
      token,
      username,
    });
  } catch {
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}
