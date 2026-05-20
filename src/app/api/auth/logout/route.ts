import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const response = NextResponse.json({ success: true });

  // Clear cookie
  response.cookies.set('auth_token', '', {
    httpOnly: true,
    secure: process.env.COZE_PROJECT_ENV === 'PROD',
    sameSite: 'lax',
    maxAge: 0,
    path: '/',
  });

  return response;
}
