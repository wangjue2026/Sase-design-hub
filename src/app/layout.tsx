import type { Metadata } from 'next';
import { Inspector } from 'react-dev-inspector';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'SASE Design Hub',
    template: '%s | SASE Design Hub',
  },
  description: 'SASE零信任用户体验设计规范平台',
  keywords: [
    'SASE',
    '零信任',
    '设计规范',
    '用户体验',
    '安全接入',
    '企业安全',
  ],
  authors: [{ name: 'SASE Design Team' }],
  generator: 'SASE Design Hub',
  openGraph: {
    title: 'SASE Design Hub',
    description: 'SASE零信任用户体验设计规范平台',
    siteName: 'SASE Design Hub',
    type: 'website',
  },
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
