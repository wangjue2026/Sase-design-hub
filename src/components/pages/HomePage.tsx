'use client';

import { BookOpen, Component, Wrench, Compass } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HomePageProps {
  onNavigate?: (key: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: Component,
      title: 'UI组件',
      description: '高级搜索、选择器、表格等通用组件的设计与使用指南',
      navKey: 'ui-component',
      enabled: true,
    },
    {
      icon: Compass,
      title: '体验指南',
      description: '统一的设计原则与体验标准，确保产品一致性',
      navKey: 'experience-guide',
      enabled: false,
    },
    {
      icon: BookOpen,
      title: '业务规范',
      description: '覆盖授权、告警等核心业务场景的交互规范',
      navKey: 'business-rule',
      enabled: false,
    },
    {
      icon: Wrench,
      title: '工具与资源',
      description: '设计工具、模板与资源下载，提升交付效率',
      navKey: 'tools-resource',
      enabled: false,
    },
  ];

  return (
    <div className="min-h-full relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#EEF2FF] via-[#F0F4FF] to-[#F8FAFF]" />

      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-[#1C6EFF]/5 blur-[100px]" />
      <div className="absolute top-[10%] right-[-8%] w-[400px] h-[400px] rounded-full bg-[#7C3AED]/5 blur-[80px]" />
      <div className="absolute bottom-[5%] left-[20%] w-[350px] h-[350px] rounded-full bg-[#1C6EFF]/4 blur-[90px]" />

      {/* Subtle Dot Grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'radial-gradient(circle, #1C6EFF 0.8px, transparent 0.8px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Decorative Geometric Elements */}
      {/* Top-left: concentric circles */}
      <svg className="absolute top-[8%] left-[4%] w-32 h-32 opacity-[0.06]" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="55" stroke="#1C6EFF" strokeWidth="1" />
        <circle cx="60" cy="60" r="40" stroke="#1C6EFF" strokeWidth="1" />
        <circle cx="60" cy="60" r="25" stroke="#1C6EFF" strokeWidth="1" />
        <circle cx="60" cy="60" r="10" stroke="#1C6EFF" strokeWidth="1" />
      </svg>

      {/* Top-right: hexagon cluster */}
      <svg className="absolute top-[5%] right-[6%] w-28 h-28 opacity-[0.07]" viewBox="0 0 100 100" fill="none">
        <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" stroke="#1C6EFF" strokeWidth="1" />
        <polygon points="50,20 75,33 75,62 50,75 25,62 25,33" stroke="#1C6EFF" strokeWidth="1" />
        <polygon points="50,35 60,40 60,55 50,60 40,55 40,40" stroke="#1C6EFF" strokeWidth="1" />
      </svg>

      {/* Center-right: abstract wave lines */}
      <svg className="absolute top-[40%] right-[2%] w-20 h-48 opacity-[0.06]" viewBox="0 0 60 160" fill="none">
        <path d="M10,0 Q40,40 10,80 Q-20,120 10,160" stroke="#1C6EFF" strokeWidth="1" />
        <path d="M25,0 Q55,40 25,80 Q-5,120 25,160" stroke="#1C6EFF" strokeWidth="1" />
        <path d="M40,0 Q70,40 40,80 Q10,120 40,160" stroke="#1C6EFF" strokeWidth="1" />
      </svg>

      {/* Bottom-left: triangular mesh */}
      <svg className="absolute bottom-[12%] left-[3%] w-36 h-28 opacity-[0.05]" viewBox="0 0 140 100" fill="none">
        <polygon points="0,100 50,20 100,100" stroke="#1C6EFF" strokeWidth="1" />
        <polygon points="40,100 90,20 140,100" stroke="#1C6EFF" strokeWidth="1" />
        <line x1="50" y1="20" x2="90" y2="20" stroke="#1C6EFF" strokeWidth="1" />
        <line x1="50" y1="20" x2="70" y2="100" stroke="#1C6EFF" strokeWidth="0.5" />
        <line x1="90" y1="20" x2="70" y2="100" stroke="#1C6EFF" strokeWidth="0.5" />
      </svg>

      {/* Bottom-right: cross pattern */}
      <svg className="absolute bottom-[15%] right-[5%] w-24 h-24 opacity-[0.06]" viewBox="0 0 80 80" fill="none">
        <line x1="0" y1="40" x2="80" y2="40" stroke="#1C6EFF" strokeWidth="1" />
        <line x1="40" y1="0" x2="40" y2="80" stroke="#1C6EFF" strokeWidth="1" />
        <rect x="15" y="15" width="50" height="50" stroke="#1C6EFF" strokeWidth="1" rx="2" />
        <rect x="25" y="25" width="30" height="30" stroke="#1C6EFF" strokeWidth="1" rx="2" />
      </svg>

      {/* Mid-left: dashed arc */}
      <svg className="absolute top-[55%] left-[1%] w-16 h-40 opacity-[0.06]" viewBox="0 0 50 120" fill="none">
        <path d="M45,0 Q-5,60 45,120" stroke="#1C6EFF" strokeWidth="1.5" strokeDasharray="6 4" />
      </svg>

      {/* Floating small circles */}
      <div className="absolute top-[22%] left-[15%] w-3 h-3 rounded-full border border-[#1C6EFF]/10" />
      <div className="absolute top-[18%] right-[20%] w-2 h-2 rounded-full bg-[#1C6EFF]/8" />
      <div className="absolute top-[60%] left-[8%] w-2.5 h-2.5 rounded-full border border-[#1C6EFF]/8" />
      <div className="absolute top-[75%] right-[15%] w-3 h-3 rounded-full border border-[#1C6EFF]/10" />
      <div className="absolute top-[45%] left-[50%] w-2 h-2 rounded-full bg-[#1C6EFF]/6" />
      <div className="absolute top-[85%] left-[40%] w-1.5 h-1.5 rounded-full bg-[#1C6EFF]/8" />

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto pt-20 pb-16 px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 border border-[#1C6EFF]/15 backdrop-blur-sm mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1C6EFF] animate-pulse" />
            <span className="text-[12px] text-[#1C6EFF] font-medium">全新设计规范 v2.0 已发布</span>
          </div>

          {/* Title */}
          <h1 className="text-[36px] font-semibold text-[#1F2937] mb-4 leading-tight tracking-tight">
            SASE 设计与体验平台
          </h1>

          {/* Description */}
          <p className="text-[15px] text-[#4B5563] leading-relaxed max-w-2xl mx-auto">
            将理性的安全业务诉求，转化为优雅、高效、一致的用户体验。
            <br />
            这是我们团队的 Single Source of Truth，连接策略、规范与日常交付。
          </p>
        </div>

        {/* Feature Cards */}
        <div className="max-w-5xl mx-auto px-6 pb-16">
          <div className="grid grid-cols-2 gap-5">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.navKey}
                  onClick={() => feature.enabled && onNavigate?.(feature.navKey)}
                  className={cn(
                    'bg-white/80 backdrop-blur-sm rounded-lg p-6 border transition-all',
                    feature.enabled
                      ? 'border-white/60 hover:border-[#1C6EFF]/30 hover:shadow-[0_4px_20px_rgba(28,110,255,0.1)] hover:bg-white/90 cursor-pointer'
                      : 'border-white/40 cursor-default'
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-lg flex items-center justify-center shrink-0',
                        feature.enabled
                          ? 'bg-[#1C6EFF]/10'
                          : 'bg-[#E5E7EB]/50'
                      )}
                    >
                      <Icon
                        className={cn(
                          'w-5 h-5',
                          feature.enabled ? 'text-[#1C6EFF]' : 'text-[#9CA3AF]'
                        )}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className={cn(
                          'text-[15px] font-semibold mb-1',
                          feature.enabled ? 'text-[#1F2937]' : 'text-[#6B7280]'
                        )}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className={cn(
                          'text-[13px] leading-relaxed',
                          feature.enabled ? 'text-[#6B7280]' : 'text-[#9CA3AF]'
                        )}
                      >
                        {feature.description}
                      </p>
                    </div>
                    {feature.enabled ? (
                      <svg
                        className="w-4 h-4 text-[#B0B5BD] hover:text-[#1C6EFF] transition-colors mt-1 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    ) : (
                      <span className="text-[12px] text-[#B0B5BD] mt-1 shrink-0">敬请期待</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
