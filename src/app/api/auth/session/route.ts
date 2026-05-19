import { NextRequest, NextResponse } from 'next/server';
import { sessions } from '../login/route';

export async function GET(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;

  if (!token || !sessions[token]) {
    return NextResponse.json({ authenticated: false });
  }

  const session = sessions[token];

  // Check if session is expired (24 hours)
  if (Date.now() - session.createdAt > 24 * 60 * 60 * 1000) {
    delete sessions[token];
    return NextResponse.json({ authenticated: false });
  }

  return NextResponse.json({
    authenticated: true,
    user: {
      username: session.username,
      displayName: session.displayName,
    },
  });
}
