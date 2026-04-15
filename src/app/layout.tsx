import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '零信任控制中心',
    template: '%s | 零信任控制中心',
  },
  description: '零信任控制中心 - 企业级零信任安全接入管理平台',
  keywords: [
    '零信任',
    '安全接入',
    '身份认证',
    '访问控制',
    '企业安全',
    '网络安全',
  ],
  authors: [{ name: 'aTrust Team' }],
  generator: 'aTrust',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isDev = process.env.COZE_PROJECT_ENV === 'DEV';

  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {isDev && <Inspector />}
        {children}
      </body>
    </html>
  );
}
