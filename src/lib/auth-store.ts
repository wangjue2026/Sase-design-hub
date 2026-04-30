// 简单的内存用户存储（演示用，生产环境应使用数据库）
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'sase-zero-trust-secret-key-2026';
const JWT_EXPIRES_IN = '7d';

// 内存用户表
interface UserRecord {
  username: string;
  password: string;
}

const users: Map<string, UserRecord> = new Map();

// 预置一个测试用户
users.set('admin', { username: 'admin', password: 'admin123' });

export function findUser(username: string): UserRecord | undefined {
  return users.get(username);
}

export function createUser(username: string, password: string): boolean {
  if (users.has(username)) return false;
  users.set(username, { username, password });
  return true;
}

export function checkUsernameExists(username: string): boolean {
  return users.has(username);
}

export function generateToken(username: string): string {
  return jwt.sign({ username }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): { username: string } | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { username: string };
    return decoded;
  } catch {
    return null;
  }
}
