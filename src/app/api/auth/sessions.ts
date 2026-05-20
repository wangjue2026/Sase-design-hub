// Session management using cookie-based approach
// Since Next.js App Router route handlers don't share memory (globalThis),
// we store session data directly in the cookie (base64 encoded).

interface SessionData {
  username: string;
  displayName: string;
  createdAt: number;
}

export function encodeSession(data: SessionData): string {
  return Buffer.from(JSON.stringify(data)).toString('base64');
}

export function decodeSession(token: string): SessionData | null {
  try {
    const json = Buffer.from(token, 'base64').toString('utf-8');
    const data = JSON.parse(json) as SessionData;
    // Validate required fields
    if (!data.username || !data.createdAt) return null;
    return data;
  } catch {
    return null;
  }
}
