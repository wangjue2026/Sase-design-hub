'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface HomePageProps {
  onNavigate?: (key: string | { navKey: string; sideKey?: string }) => void;
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const features: { title: string; description: string; navKey: string; sideKey?: string; enabled: boolean; color: string; gradient: string; illustration: string }[] = [
    {
      title: 'UI组件',
      description: '高级搜索、选择器、表格等通用组件的设计与使用指南',
      navKey: 'ui-component',
      enabled: true,
      color: '#1C6EFF',
      gradient: 'from-[#1C6EFF]/10 to-[#4F46E5]/10',
      illustration: 'ui-component',
    },
    {
      title: '体验指南',
      description: '平台整体的体验愿景，以及各场景的体验目标',
      navKey: 'experience-guide',
      sideKey: 'exp-vision',
      enabled: true,
      color: '#7C3AED',
      gradient: 'from-[#7C3AED]/10 to-[#EC4899]/10',
      illustration: 'experience-guide',
    },
    {
      title: '业务规范',
      description: '覆盖授权、告警等核心业务场景的交互规范',
      navKey: 'business-rule',
      enabled: false,
      color: '#059669',
      gradient: 'from-[#059669]/10 to-[#0EA5E9]/10',
      illustration: 'business-rule',
    },
    {
      title: '工具与资源',
      description: '设计工具、模板与资源下载，提升交付效率',
      navKey: 'tools-resource',
      enabled: false,
      color: '#D97706',
      gradient: 'from-[#D97706]/10 to-[#EF4444]/10',
      illustration: 'tools-resource',
    },
  ];

  return (
    <div className="min-h-full relative overflow-hidden flex flex-col justify-center">
      {/* Rich Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E0E7FF] via-[#EEF2FF] via-40% to-[#F0FDFA]" />
      <div className="absolute inset-0 bg-gradient-to-tl from-[#EDE9FE]/40 via-transparent to-[#DBEAFE]/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(28,110,255,0.06)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(124,58,237,0.05)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(5,150,105,0.04)_0%,transparent_50%)]" />

      {/* Large Decorative Blobs */}
      <div className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#1C6EFF]/[0.07] blur-[120px]" />
      <div className="absolute top-[5%] right-[-12%] w-[500px] h-[500px] rounded-full bg-[#7C3AED]/[0.06] blur-[100px]" />
      <div className="absolute bottom-[-5%] left-[25%] w-[450px] h-[450px] rounded-full bg-[#059669]/[0.05] blur-[110px]" />
      <div className="absolute top-[40%] right-[10%] w-[300px] h-[300px] rounded-full bg-[#F59E0B]/[0.04] blur-[90px]" />

      {/* Subtle Dot Grid */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: 'radial-gradient(circle, #1C6EFF 0.6px, transparent 0.6px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Decorative Geometric Elements */}
      {/* Top-left: large concentric circles with crosshairs */}
      <svg className="absolute top-[5%] left-[2%] w-48 h-48 opacity-[0.18]" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="95" stroke="#1C6EFF" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="72" stroke="#1C6EFF" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="49" stroke="#1C6EFF" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="26" stroke="#1C6EFF" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="8" fill="#1C6EFF" fillOpacity="0.3" />
        <line x1="100" y1="0" x2="100" y2="200" stroke="#1C6EFF" strokeWidth="0.5" />
        <line x1="0" y1="100" x2="200" y2="100" stroke="#1C6EFF" strokeWidth="0.5" />
        <line x1="20" y1="20" x2="180" y2="180" stroke="#1C6EFF" strokeWidth="0.3" />
        <line x1="180" y1="20" x2="20" y2="180" stroke="#1C6EFF" strokeWidth="0.3" />
      </svg>

      {/* Top-right: hexagonal cluster with connections */}
      <svg className="absolute top-[3%] right-[3%] w-44 h-44 opacity-[0.18]" viewBox="0 0 180 180" fill="none">
        <polygon points="90,10 155,47 155,122 90,160 25,122 25,47" stroke="#7C3AED" strokeWidth="0.8" />
        <polygon points="90,35 130,55 130,105 90,125 50,105 50,55" stroke="#7C3AED" strokeWidth="0.8" />
        <polygon points="90,55 110,66 110,94 90,105 70,94 70,66" stroke="#7C3AED" strokeWidth="0.8" />
        <circle cx="90" cy="10" r="3" fill="#7C3AED" fillOpacity="0.3" />
        <circle cx="155" cy="47" r="3" fill="#7C3AED" fillOpacity="0.3" />
        <circle cx="155" cy="122" r="3" fill="#7C3AED" fillOpacity="0.3" />
        <circle cx="90" cy="160" r="3" fill="#7C3AED" fillOpacity="0.3" />
        <circle cx="25" cy="122" r="3" fill="#7C3AED" fillOpacity="0.3" />
        <circle cx="25" cy="47" r="3" fill="#7C3AED" fillOpacity="0.3" />
        <line x1="90" y1="10" x2="155" y2="47" stroke="#7C3AED" strokeWidth="0.3" strokeDasharray="4 3" />
        <line x1="155" y1="47" x2="155" y2="122" stroke="#7C3AED" strokeWidth="0.3" strokeDasharray="4 3" />
        <line x1="155" y1="122" x2="90" y2="160" stroke="#7C3AED" strokeWidth="0.3" strokeDasharray="4 3" />
        <line x1="90" y1="160" x2="25" y2="122" stroke="#7C3AED" strokeWidth="0.3" strokeDasharray="4 3" />
        <line x1="25" y1="122" x2="25" y2="47" stroke="#7C3AED" strokeWidth="0.3" strokeDasharray="4 3" />
        <line x1="25" y1="47" x2="90" y2="10" stroke="#7C3AED" strokeWidth="0.3" strokeDasharray="4 3" />
      </svg>

      {/* Center-right: flowing wave pattern */}
      <svg className="absolute top-[35%] right-[1%] w-24 h-56 opacity-[0.18]" viewBox="0 0 80 200" fill="none">
        <path d="M15,0 Q55,33 15,67 Q-25,100 15,133 Q55,167 15,200" stroke="#1C6EFF" strokeWidth="1" />
        <path d="M30,0 Q70,33 30,67 Q-10,100 30,133 Q70,167 30,200" stroke="#1C6EFF" strokeWidth="0.8" />
        <path d="M45,0 Q85,33 45,67 Q5,100 45,133 Q85,167 45,200" stroke="#1C6EFF" strokeWidth="0.6" />
        <path d="M60,0 Q100,33 60,67 Q20,100 60,133 Q100,167 60,200" stroke="#1C6EFF" strokeWidth="0.4" />
      </svg>

      {/* Bottom-left: triangular mesh with data nodes */}
      <svg className="absolute bottom-[10%] left-[2%] w-44 h-36 opacity-[0.16]" viewBox="0 0 180 140" fill="none">
        <polygon points="10,130 60,20 110,130" stroke="#059669" strokeWidth="0.8" />
        <polygon points="50,130 100,20 150,130" stroke="#059669" strokeWidth="0.8" />
        <line x1="60" y1="20" x2="100" y2="20" stroke="#059669" strokeWidth="0.6" />
        <line x1="60" y1="20" x2="80" y2="130" stroke="#059669" strokeWidth="0.4" strokeDasharray="3 3" />
        <line x1="100" y1="20" x2="80" y2="130" stroke="#059669" strokeWidth="0.4" strokeDasharray="3 3" />
        <circle cx="60" cy="20" r="3" fill="#059669" fillOpacity="0.3" />
        <circle cx="100" cy="20" r="3" fill="#059669" fillOpacity="0.3" />
        <circle cx="80" cy="130" r="3" fill="#059669" fillOpacity="0.3" />
        <circle cx="10" cy="130" r="2" fill="#059669" fillOpacity="0.2" />
        <circle cx="150" cy="130" r="2" fill="#059669" fillOpacity="0.2" />
      </svg>

      {/* Bottom-right: circuit-board pattern */}
      <svg className="absolute bottom-[8%] right-[3%] w-40 h-32 opacity-[0.16]" viewBox="0 0 160 120" fill="none">
        <line x1="0" y1="60" x2="160" y2="60" stroke="#D97706" strokeWidth="0.8" />
        <line x1="80" y1="0" x2="80" y2="120" stroke="#D97706" strokeWidth="0.8" />
        <rect x="20" y="20" width="40" height="30" stroke="#D97706" strokeWidth="0.6" rx="3" />
        <rect x="100" y="20" width="40" height="30" stroke="#D97706" strokeWidth="0.6" rx="3" />
        <rect x="20" y="70" width="40" height="30" stroke="#D97706" strokeWidth="0.6" rx="3" />
        <rect x="100" y="70" width="40" height="30" stroke="#D97706" strokeWidth="0.6" rx="3" />
        <circle cx="80" cy="60" r="5" fill="#D97706" fillOpacity="0.2" />
        <circle cx="80" cy="60" r="2" fill="#D97706" fillOpacity="0.4" />
      </svg>

      {/* Mid-left: vertical dashed arcs */}
      <svg className="absolute top-[50%] left-[0%] w-20 h-48 opacity-[0.18]" viewBox="0 0 60 160" fill="none">
        <path d="M50,0 Q-5,40 50,80 Q105,120 50,160" stroke="#1C6EFF" strokeWidth="1.2" strokeDasharray="6 4" />
        <path d="M35,10 Q-15,50 35,90 Q85,130 35,160" stroke="#1C6EFF" strokeWidth="0.8" strokeDasharray="4 4" />
      </svg>

      {/* Top-center: scattered particles / constellation */}
      <svg className="absolute top-[12%] left-[30%] w-60 h-40 opacity-[0.16]" viewBox="0 0 240 160" fill="none">
        <circle cx="30" cy="30" r="2" fill="#1C6EFF" />
        <circle cx="90" cy="50" r="2.5" fill="#1C6EFF" />
        <circle cx="150" cy="20" r="1.5" fill="#1C6EFF" />
        <circle cx="200" cy="60" r="2" fill="#1C6EFF" />
        <circle cx="60" cy="100" r="2" fill="#1C6EFF" />
        <circle cx="130" cy="110" r="1.5" fill="#1C6EFF" />
        <circle cx="210" cy="120" r="2" fill="#1C6EFF" />
        <line x1="30" y1="30" x2="90" y2="50" stroke="#1C6EFF" strokeWidth="0.5" />
        <line x1="90" y1="50" x2="150" y2="20" stroke="#1C6EFF" strokeWidth="0.5" />
        <line x1="150" y1="20" x2="200" y2="60" stroke="#1C6EFF" strokeWidth="0.5" />
        <line x1="90" y1="50" x2="60" y2="100" stroke="#1C6EFF" strokeWidth="0.5" />
        <line x1="60" y1="100" x2="130" y2="110" stroke="#1C6EFF" strokeWidth="0.5" />
        <line x1="130" y1="110" x2="210" y2="120" stroke="#1C6EFF" strokeWidth="0.5" />
      </svg>

      {/* Floating small circles */}
      <div className="absolute top-[22%] left-[15%] w-3 h-3 rounded-full border border-[#1C6EFF]/12" />
      <div className="absolute top-[18%] right-[20%] w-2 h-2 rounded-full bg-[#7C3AED]/10" />
      <div className="absolute top-[60%] left-[8%] w-2.5 h-2.5 rounded-full border border-[#059669]/10" />
      <div className="absolute top-[75%] right-[15%] w-3 h-3 rounded-full border border-[#D97706]/10" />
      <div className="absolute top-[45%] left-[50%] w-2 h-2 rounded-full bg-[#1C6EFF]/8" />
      <div className="absolute top-[85%] left-[40%] w-1.5 h-1.5 rounded-full bg-[#7C3AED]/8" />
      <div className="absolute top-[30%] right-[8%] w-2 h-2 rounded-full border border-[#1C6EFF]/10" />
      <div className="absolute top-[68%] right-[30%] w-1.5 h-1.5 rounded-full bg-[#059669]/8" />

      {/* Content */}
      <div className={cn(
        'relative z-10 transition-all duration-700',
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      )}>
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto pt-8 pb-14 px-6 text-center">
          {/* Badge */}
          {/* Title */}
          <div className="mb-5">
            <h1 className="text-[40px] font-semibold text-[#1F2937] leading-tight tracking-tight">
              SASE Design Hub
            </h1>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/70 border border-[#1C6EFF]/15 backdrop-blur-sm mt-3 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1C6EFF] animate-pulse" />
              <span className="text-[12px] text-[#1C6EFF] font-medium">用户体验设计规范平台</span>
            </div>
          </div>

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
            {features.map((feature, index) => (
              <div
                key={feature.navKey}
                onClick={() => feature.enabled && onNavigate?.(feature.sideKey ? { navKey: feature.navKey, sideKey: feature.sideKey } : feature.navKey)}
                className={cn(
                  'group bg-white/75 backdrop-blur-md rounded-xl p-6 border transition-all duration-300 relative overflow-hidden',
                  feature.enabled
                    ? 'border-white/60 hover:border-[#1C6EFF]/25 hover:shadow-[0_8px_30px_rgba(28,110,255,0.12)] hover:bg-white/85 cursor-pointer'
                    : 'border-white/60 cursor-default'
                )}
                style={{
                  transitionDelay: mounted ? `${index * 80}ms` : '0ms',
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                }}
              >
                {/* Card gradient accent top bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-[3px] rounded-t-xl"
                  style={{
                    background: `linear-gradient(90deg, ${feature.color}, ${feature.color}66)`,
                  }}
                />

                {/* Card illustration — larger, more detailed */}
                <div className="flex items-start gap-5">
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center shrink-0 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color}12, ${feature.color}06)`,
                    }}
                  >
                    {feature.illustration === 'ui-component' && (
                      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                        {/* Dashboard window */}
                        <rect x="2" y="4" width="32" height="28" rx="4" stroke={feature.color} strokeWidth="1.2" fill={feature.color} fillOpacity="0.04" />
                        {/* Title bar dots */}
                        <circle cx="6" cy="7.5" r="1" fill={feature.color} fillOpacity="0.5" />
                        <circle cx="9" cy="7.5" r="1" fill={feature.color} fillOpacity="0.35" />
                        <circle cx="12" cy="7.5" r="1" fill={feature.color} fillOpacity="0.2" />
                        {/* Sidebar */}
                        <rect x="4" y="10" width="8" height="20" rx="2" fill={feature.color} fillOpacity="0.08" />
                        <rect x="6" y="13" width="4" height="1.5" rx="0.5" fill={feature.color} fillOpacity="0.25" />
                        <rect x="6" y="16" width="4" height="1.5" rx="0.5" fill={feature.color} fillOpacity="0.18" />
                        <rect x="6" y="19" width="3" height="1.5" rx="0.5" fill={feature.color} fillOpacity="0.12" />
                        {/* Main content cards */}
                        <rect x="14" y="10" width="8" height="7" rx="1.5" fill={feature.color} fillOpacity="0.12" stroke={feature.color} strokeWidth="0.6" />
                        <rect x="24" y="10" width="8" height="7" rx="1.5" fill={feature.color} fillOpacity="0.08" stroke={feature.color} strokeWidth="0.6" />
                        {/* Chart bars */}
                        <rect x="16" y="14" width="2" height="2" rx="0.3" fill={feature.color} fillOpacity="0.3" />
                        <rect x="19" y="12.5" width="2" height="3.5" rx="0.3" fill={feature.color} fillOpacity="0.4" />
                        <rect x="26" y="13" width="2" height="3" rx="0.3" fill={feature.color} fillOpacity="0.25" />
                        <rect x="29" y="14.5" width="2" height="1.5" rx="0.3" fill={feature.color} fillOpacity="0.15" />
                        {/* Table rows */}
                        <rect x="14" y="19" width="18" height="1.2" rx="0.3" fill={feature.color} fillOpacity="0.1" />
                        <rect x="14" y="22" width="18" height="1.2" rx="0.3" fill={feature.color} fillOpacity="0.07" />
                        <rect x="14" y="25" width="12" height="1.2" rx="0.3" fill={feature.color} fillOpacity="0.05" />
                        {/* Status dots */}
                        <circle cx="15.5" cy="19.6" r="0.6" fill="#12A679" fillOpacity="0.6" />
                        <circle cx="15.5" cy="22.6" r="0.6" fill={feature.color} fillOpacity="0.5" />
                      </svg>
                    )}
                    {feature.illustration === 'experience-guide' && (
                      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                        {/* 3D isometric cube */}
                        {/* Top face */}
                        <path d="M18 6L30 12L18 18L6 12L18 6Z" fill={feature.color} fillOpacity="0.15" stroke={feature.color} strokeWidth="0.8" />
                        {/* Left face */}
                        <path d="M6 12L18 18V30L6 24V12Z" fill={feature.color} fillOpacity="0.08" stroke={feature.color} strokeWidth="0.8" />
                        {/* Right face */}
                        <path d="M30 12L18 18V30L30 24V12Z" fill={feature.color} fillOpacity="0.05" stroke={feature.color} strokeWidth="0.8" />
                        {/* Connection lines from center */}
                        <line x1="18" y1="12" x2="18" y2="6" stroke={feature.color} strokeWidth="0.8" strokeDasharray="2 1.5" />
                        <line x1="12" y1="15" x2="6" y2="12" stroke={feature.color} strokeWidth="0.8" strokeDasharray="2 1.5" />
                        <line x1="24" y1="15" x2="30" y2="12" stroke={feature.color} strokeWidth="0.8" strokeDasharray="2 1.5" />
                        {/* Orbital nodes */}
                        <circle cx="18" cy="5" r="2.5" fill={feature.color} fillOpacity="0.2" stroke={feature.color} strokeWidth="0.6" />
                        <circle cx="5" cy="11" r="2" fill={feature.color} fillOpacity="0.15" stroke={feature.color} strokeWidth="0.6" />
                        <circle cx="31" cy="11" r="2" fill={feature.color} fillOpacity="0.15" stroke={feature.color} strokeWidth="0.6" />
                        {/* Center node */}
                        <circle cx="18" cy="12" r="2.5" fill={feature.color} fillOpacity="0.35" stroke={feature.color} strokeWidth="0.8" />
                        <circle cx="18" cy="12" r="1" fill={feature.color} fillOpacity="0.6" />
                        {/* Sub-labels on nodes */}
                        <rect x="14" y="2.5" width="8" height="2" rx="1" fill={feature.color} fillOpacity="0.2" />
                        <rect x="1" y="9" width="7" height="1.5" rx="0.5" fill={feature.color} fillOpacity="0.15" />
                        <rect x="28" y="9" width="7" height="1.5" rx="0.5" fill={feature.color} fillOpacity="0.15" />
                      </svg>
                    )}
                    {feature.illustration === 'business-rule' && (
                      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                        {/* Stacked documents */}
                        {/* Back document */}
                        <path d="M8 4H22L26 8V32H8V4Z" fill={feature.color} fillOpacity="0.04" stroke={feature.color} strokeWidth="0.8" />
                        <path d="M22 4V8H26" stroke={feature.color} strokeWidth="0.8" fill={feature.color} fillOpacity="0.06" />
                        {/* Front document */}
                        <path d="M5 7H19L23 11V35H5V7Z" fill="white" fillOpacity="0.7" stroke={feature.color} strokeWidth="1" />
                        <path d="M19 7V11H23" stroke={feature.color} strokeWidth="0.8" fill={feature.color} fillOpacity="0.08" />
                        {/* Content lines on front doc */}
                        <rect x="8" y="14" width="6" height="1.5" rx="0.5" fill={feature.color} fillOpacity="0.25" />
                        <rect x="8" y="17.5" width="12" height="1" rx="0.5" fill={feature.color} fillOpacity="0.15" />
                        <rect x="8" y="20" width="10" height="1" rx="0.5" fill={feature.color} fillOpacity="0.12" />
                        <rect x="8" y="22.5" width="8" height="1" rx="0.5" fill={feature.color} fillOpacity="0.08" />
                        {/* Checkbox items */}
                        <rect x="8" y="26" width="2.5" height="2.5" rx="0.5" fill={feature.color} fillOpacity="0.15" stroke={feature.color} strokeWidth="0.5" />
                        <rect x="12" y="26.8" width="7" height="1" rx="0.3" fill={feature.color} fillOpacity="0.2" />
                        <rect x="8" y="30" width="2.5" height="2.5" rx="0.5" fill={feature.color} fillOpacity="0.15" stroke={feature.color} strokeWidth="0.5" />
                        <rect x="12" y="30.8" width="5" height="1" rx="0.3" fill={feature.color} fillOpacity="0.15" />
                        {/* Checkmark in first checkbox */}
                        <path d="M8.8 27.3L9.5 28L10.8 26.5" stroke={feature.color} strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    {feature.illustration === 'tools-resource' && (
                      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                        {/* Browser window */}
                        <rect x="2" y="6" width="32" height="24" rx="4" stroke={feature.color} strokeWidth="1" fill={feature.color} fillOpacity="0.04" />
                        {/* Title bar */}
                        <rect x="2" y="6" width="32" height="6" rx="4" fill={feature.color} fillOpacity="0.08" />
                        <rect x="2" y="10" width="32" height="2" fill={feature.color} fillOpacity="0.08" />
                        {/* Window buttons */}
                        <circle cx="6.5" cy="9" r="1.2" fill="#EF4444" fillOpacity="0.5" />
                        <circle cx="10" cy="9" r="1.2" fill="#F59E0B" fillOpacity="0.5" />
                        <circle cx="13.5" cy="9" r="1.2" fill="#12A679" fillOpacity="0.5" />
                        {/* URL bar */}
                        <rect x="16" y="7.8" width="15" height="2.4" rx="1.2" fill="white" fillOpacity="0.6" stroke={feature.color} strokeWidth="0.4" strokeOpacity="0.3" />
                        <circle cx="17.5" cy="9" r="0.6" fill={feature.color} fillOpacity="0.3" />
                        {/* Content grid */}
                        <rect x="5" y="15" width="10" height="6" rx="1.5" fill={feature.color} fillOpacity="0.1" stroke={feature.color} strokeWidth="0.5" />
                        <rect x="17" y="15" width="10" height="6" rx="1.5" fill={feature.color} fillOpacity="0.08" stroke={feature.color} strokeWidth="0.5" />
                        {/* Mini illustrations in cards */}
                        <rect x="7" y="17" width="2" height="2.5" rx="0.3" fill={feature.color} fillOpacity="0.25" />
                        <rect x="10" y="17.5" width="3" height="1" rx="0.3" fill={feature.color} fillOpacity="0.18" />
                        <rect x="10" y="19" width="2" height="1" rx="0.3" fill={feature.color} fillOpacity="0.12" />
                        <circle cx="22" cy="17" r="2" fill={feature.color} fillOpacity="0.15" stroke={feature.color} strokeWidth="0.4" />
                        <rect x="25" y="17" width="1" height="2.5" rx="0.3" fill={feature.color} fillOpacity="0.2" />
                        {/* Bottom action bar */}
                        <rect x="5" y="23" width="26" height="4" rx="1" fill={feature.color} fillOpacity="0.06" />
                        <rect x="7" y="24.2" width="6" height="1.5" rx="0.5" fill={feature.color} fillOpacity="0.15" />
                        <rect x="15" y="24.2" width="4" height="1.5" rx="0.5" fill={feature.color} fillOpacity="0.1" />
                        {/* Download icon */}
                        <path d="M27 24.5V27M25.5 25.5L27 27L28.5 25.5" stroke={feature.color} strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-semibold mb-1.5 text-[#1F2937]">
                      {feature.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-[#6B7280]">
                      {feature.description}
                    </p>
                  </div>
                  {feature.enabled ? (
                    <div className="flex items-center gap-1 text-[#1C6EFF] opacity-0 group-hover:opacity-100 transition-opacity mt-1 shrink-0">
                      <span className="text-[12px] font-medium">进入</span>
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  ) : (
                    <span className="text-[12px] text-[#B0B5BD] mt-1 shrink-0">敬请期待</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
