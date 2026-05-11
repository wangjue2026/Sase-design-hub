'use client';

import { BookOpen, Component, Wrench, Compass, ArrowRight } from 'lucide-react';

interface HomePageProps {
  onNavigate?: (key: string) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const features = [
    {
      icon: Compass,
      title: '体验指南',
      description: '统一的设计原则与体验标准，确保产品一致性',
      navKey: 'experience-guide',
      color: '#4F46E5',
      bgColor: '#EEF2FF',
    },
    {
      icon: BookOpen,
      title: '业务规范',
      description: '覆盖授权、告警等核心业务场景的交互规范',
      navKey: 'business-rule',
      color: '#0891B2',
      bgColor: '#ECFEFF',
    },
    {
      icon: Component,
      title: 'UI组件',
      description: '高级搜索、选择器、表格等通用组件的设计与使用指南',
      navKey: 'ui-component',
      color: '#7C3AED',
      bgColor: '#F5F3FF',
    },
    {
      icon: Wrench,
      title: '工具与资源',
      description: '设计工具、模板与资源下载，提升交付效率',
      navKey: 'tools-resource',
      color: '#DC2626',
      bgColor: '#FEF2F2',
    },
  ];

  return (
    <div className="min-h-full bg-gradient-to-b from-[#F8FAFF] via-[#F5F3FF]/30 to-[#F3F4F6]">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto pt-20 pb-16 px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#4F46E5]/30 bg-[#4F46E5]/5 mb-6">
          <span className="text-[12px] text-[#4F46E5] font-medium">全新设计规范 v2.0 已发布</span>
        </div>

        {/* Title */}
        <h1 className="text-[36px] font-semibold text-[#1F2937] mb-4 leading-tight">
          SASE 设计与体验平台
        </h1>

        {/* Description */}
        <p className="text-[15px] text-[#6B7280] leading-relaxed max-w-2xl mx-auto mb-8">
          将理性的安全业务诉求，转化为优雅、高效、一致的用户体验。
          <br />
          这是我们团队的 Single Source of Truth，连接策略、规范与日常交付。
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => onNavigate?.('experience-guide')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1E2433] text-white text-[13px] font-medium rounded-lg hover:bg-[#2D3548] transition-colors"
          >
            阅读体验指南
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onNavigate?.('ui-component')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#374151] text-[13px] font-medium rounded-lg border border-[#E5E7EB] hover:border-[#D1D5DB] hover:bg-[#F9FAFB] transition-colors"
          >
            查找业务组件
          </button>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-2 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.navKey}
                onClick={() => onNavigate?.(feature.navKey)}
                className="bg-white rounded-lg p-6 border border-[#E5E7EB] hover:border-[#D1D5DB] hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: feature.bgColor }}
                  >
                    <Icon className="w-5 h-5" style={{ color: feature.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-semibold text-[#1F2937] mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-[13px] text-[#6B7280] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#4F46E5] transition-colors mt-1 shrink-0" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
