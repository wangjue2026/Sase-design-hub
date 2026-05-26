'use client';

import Image from 'next/image';
import DeliveryPage from './DeliveryPage';

// ── 体验关键词数据 ──────────────────────────────────────────────
const ADMIN_KEYWORDS = [
  { title: '简单高效', desc: '将复杂性交给系统，以简单的界面信息和操作流程，让管理员能快速高效地完成目标任务。' },
  { title: '专业统一', desc: '功能设计贴合用户场景，以专业严谨的使用逻辑让管理员产生信任感，并保障多场景下的通用操作体验统一和谐。' },
  { title: '自然丝滑', desc: '功能配置符合人的自然直觉，管理员的体验丝滑流畅，跨页面操作能丝滑衔接。' },
];

const EMPLOYEE_KEYWORDS = [
  { title: '低打扰', desc: '非必要场景下保持静默，不干扰员工正常工作。' },
  { title: '不中断', desc: '在安全可信的环境下，持续守护员工的办公安全，不中断员工的访问行为。' },
  { title: '可恢复', desc: '当访问受阻时，可通过清晰友好的引导自助修复/申请权限，恢复访问。' },
];

// ── 页面组件 ─────────────────────────────────────────────────────
export default function ExperienceGuidePage({ activeKey = 'exp-vision' }: { activeKey?: string }) {
  // 交付上架页面
  if (activeKey === 'exp-delivery') {
    return <DeliveryPage />;
  }
  // 其他未开发的体验指南页面
  if (activeKey !== 'exp-vision') {
    return (
      <div className="h-full flex items-center justify-center relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'linear-gradient(160deg, #D4E0F9 0%, #DFE6F4 15%, #E8ECF8 30%, #EEF0F8 50%, #F5F6FA 70%, #FAFAFC 85%, #FFFFFF 100%)' }} />
        <div className="absolute inset-0 opacity-[0.10] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #1C6EFF 0.5px, transparent 0.5px)', backgroundSize: '26px 26px' }} />
        <div className="relative z-10 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#EEF4FF] flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#1C6EFF" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M2 17L12 22L22 17" stroke="#1C6EFF" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M2 12L12 17L22 12" stroke="#1C6EFF" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>
          <h3 className="text-[15px] font-semibold text-[#2F3540] mb-2">敬请期待</h3>
          <p className="text-[13px] text-[#6F7785]">该模块内容正在建设中</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto relative" style={{ background: 'linear-gradient(160deg, #D4E0F9 0%, #DFE6F4 15%, #E8ECF8 30%, #EEF0F8 50%, #F5F6FA 70%, #FAFAFC 85%, #FFFFFF 100%)' }}>
      {/* 点阵装饰 - 覆盖整个滚动区域 */}
      {/* Dot grid pattern */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.12]" style={{ backgroundImage: 'radial-gradient(circle, #1C6EFF 0.5px, transparent 0.5px)', backgroundSize: '26px 26px' }} />
      {/* Radial glow - top left purple */}
      <div className="pointer-events-none absolute -top-20 -left-20 w-[500px] h-[500px] z-0 opacity-[0.15]" style={{ background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)' }} />
      {/* Radial glow - center right blue */}
      <div className="pointer-events-none absolute top-[20%] -right-32 w-[400px] h-[400px] z-0 opacity-[0.12]" style={{ background: 'radial-gradient(circle, #1C6EFF 0%, transparent 70%)' }} />
      {/* Radial glow - bottom center indigo */}
      <div className="pointer-events-none absolute -bottom-20 left-[30%] w-[600px] h-[300px] z-0 opacity-[0.10]" style={{ background: 'radial-gradient(ellipse, #6366F1 0%, transparent 70%)' }} />
      {/* Radial glow - top right cyan */}
      <div className="pointer-events-none absolute top-10 right-[20%] w-[300px] h-[300px] z-0 opacity-[0.08]" style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)' }} />
      {/* 装饰光晕 - absolute定位，仅覆盖内容区 */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Gradient backgrounds */}
        <div className="absolute top-[-5%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#1C6EFF]/[0.06] blur-[120px]" />
        <div className="absolute top-[40vh] left-[-5%] w-[400px] h-[400px] rounded-full bg-[#4F46E5]/[0.05] blur-[100px]" />
        <div className="absolute top-[50vh] right-[5%] w-[300px] h-[300px] rounded-full bg-[#059669]/[0.04] blur-[90px]" />
        <div className="absolute inset-0 bg-gradient-to-tl from-[#EDE9FE]/30 via-transparent to-[#DBEAFE]/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(28,110,255,0.06)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_15%,rgba(124,58,237,0.04)_0%,transparent_50%)]" />

        {/* Dot grid pattern */}
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'radial-gradient(circle, #1C6EFF 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        {/* Top-left: concentric circles crosshair */}
        <svg className="absolute top-[3%] left-[2%] w-28 h-28 opacity-[0.18]" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="40" stroke="#1C6EFF" strokeWidth="0.5" strokeDasharray="3 3" />
          <circle cx="50" cy="50" r="28" stroke="#1C6EFF" strokeWidth="0.4" strokeDasharray="2 4" />
          <circle cx="50" cy="50" r="16" stroke="#1C6EFF" strokeWidth="0.3" />
          <circle cx="50" cy="50" r="3" fill="#1C6EFF" fillOpacity="0.3" />
          <line x1="50" y1="5" x2="50" y2="95" stroke="#1C6EFF" strokeWidth="0.3" strokeDasharray="4 4" />
          <line x1="5" y1="50" x2="95" y2="50" stroke="#1C6EFF" strokeWidth="0.3" strokeDasharray="4 4" />
        </svg>

        {/* Top-right: hexagon cluster */}
        <svg className="absolute top-[2%] right-[3%] w-44 h-40 opacity-[0.16]" viewBox="0 0 180 160" fill="none">
          <polygon points="90,10 155,47 155,122 90,160 25,122 25,47" stroke="#7C3AED" strokeWidth="0.6" strokeDasharray="4 3" />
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

        {/* Bottom-left: triangular mesh */}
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

        {/* Top-center: constellation particles */}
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
      </div>
      {/* ── Hero Banner 区域 ─────────────────────────────────────── */}
      <section className="relative z-10 overflow-hidden">
        {/* 背景渐变 - 柔和蓝紫低饱和度 */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #D4E0F9 0%, #C8D4F4 20%, #D0D8F6 40%, #DDD8F4 60%, #E4DDF4 80%, #EDE6F8 100%)' }} />
        
        {/* 网点底纹 */}
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'radial-gradient(circle, #6B7FA8 0.6px, transparent 0.6px)', backgroundSize: '20px 20px' }} />

        {/* 统一装饰图：渐变 + 线框元素 */}
        <svg className="absolute top-0 right-0 w-[420px] h-full opacity-[0.18]" viewBox="0 0 420 320" fill="none" preserveAspectRatio="xMidYMid slice">
          {/* 渐变光晕底 */}
          <defs>
            <radialGradient id="glow1" cx="70%" cy="40%" r="50%">
              <stop offset="0%" stopColor="#8B9FFF" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#8B9FFF" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="glow2" cx="40%" cy="70%" r="40%">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="420" height="320" fill="url(#glow1)" />
          <rect width="420" height="320" fill="url(#glow2)" />

          {/* 同心圆波纹 */}
          <circle cx="300" cy="160" r="120" stroke="#6B7FA8" strokeWidth="0.6" strokeDasharray="4 6" />
          <circle cx="300" cy="160" r="90" stroke="#6B7FA8" strokeWidth="0.5" strokeDasharray="3 5" />
          <circle cx="300" cy="160" r="60" stroke="#6B7FA8" strokeWidth="0.5" strokeDasharray="3 4" />
          <circle cx="300" cy="160" r="30" stroke="#6B7FA8" strokeWidth="0.4" />
          <circle cx="300" cy="160" r="3" fill="#6B7FA8" fillOpacity="0.3" />

          {/* 六边形线框 */}
          <polygon points="200,40 280,85 280,175 200,220 120,175 120,85" stroke="#7B6BA5" strokeWidth="0.7" strokeDasharray="5 4" />
          <polygon points="200,70 250,98 250,162 200,190 150,162 150,98" stroke="#7B6BA5" strokeWidth="0.5" strokeDasharray="3 4" />
          <circle cx="200" cy="40" r="2.5" fill="#7B6BA5" fillOpacity="0.35" />
          <circle cx="280" cy="85" r="2.5" fill="#7B6BA5" fillOpacity="0.35" />
          <circle cx="280" cy="175" r="2.5" fill="#7B6BA5" fillOpacity="0.35" />
          <circle cx="200" cy="220" r="2.5" fill="#7B6BA5" fillOpacity="0.35" />
          <circle cx="120" cy="175" r="2.5" fill="#7B6BA5" fillOpacity="0.35" />
          <circle cx="120" cy="85" r="2.5" fill="#7B6BA5" fillOpacity="0.35" />

          {/* 折线连接节点 */}
          <polyline points="30,280 80,240 140,260 200,220 260,245 330,210 390,240" stroke="#5B6E8A" strokeWidth="0.8" />
          <circle cx="80" cy="240" r="3" fill="#5B6E8A" fillOpacity="0.25" />
          <circle cx="140" cy="260" r="3" fill="#5B6E8A" fillOpacity="0.25" />
          <circle cx="200" cy="220" r="3" fill="#5B6E8A" fillOpacity="0.25" />
          <circle cx="260" cy="245" r="3" fill="#5B6E8A" fillOpacity="0.25" />
          <circle cx="330" cy="210" r="3" fill="#5B6E8A" fillOpacity="0.25" />

          {/* 节点间虚线 */}
          <line x1="80" y1="240" x2="140" y2="260" stroke="#5B6E8A" strokeWidth="0.4" strokeDasharray="2 3" />
          <line x1="200" y1="220" x2="260" y2="245" stroke="#5B6E8A" strokeWidth="0.4" strokeDasharray="2 3" />
          <line x1="260" y1="245" x2="330" y2="210" stroke="#5B6E8A" strokeWidth="0.4" strokeDasharray="2 3" />

          {/* 浮动小圆点 */}
          <circle cx="50" cy="60" r="1.5" fill="#1C6EFF" fillOpacity="0.3" />
          <circle cx="380" cy="50" r="2" fill="#7B6BA5" fillOpacity="0.25" />
          <circle cx="350" cy="290" r="1.5" fill="#5B6E8A" fillOpacity="0.3" />
          <circle cx="60" cy="200" r="2" fill="#1C6EFF" fillOpacity="0.2" />
        </svg>

        {/* 柔和光晕 */}
        <div className="absolute top-[-20%] right-[10%] w-[400px] h-[400px] rounded-full opacity-[0.15]" style={{ background: 'radial-gradient(circle, #A0B4F0 0%, transparent 70%)' }} />
        <div className="absolute bottom-[-10%] left-[5%] w-[300px] h-[300px] rounded-full opacity-[0.10]" style={{ background: 'radial-gradient(circle, #C0B8E8 0%, transparent 70%)' }} />

        {/* 内容 */}
        <div className="relative max-w-[1120px] mx-auto px-8 pt-14 pb-12">
          {/* 标签 */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] bg-white/60 backdrop-blur-sm border border-white/40 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1C6EFF]" />
            <span className="text-[12px] text-[#1C6EFF] font-medium tracking-wide">SASE 零信任体验愿景</span>
          </div>

          {/* 主标题 */}
          <h1 className="text-[36px] font-semibold text-[#1F2937] leading-[1.2] tracking-tight">
            简单专业，自然办公
          </h1>

          {/* 描述文案 */}
          <p className="mt-4 text-[14px] text-[#4B5563] leading-[1.8] max-w-[680px]">
            体验愿景是SASE产品设计的"北极星"。我们在严密的安全防护与极致的操作体验之间寻找最优解，兼顾IT运维的高效与全员办公的顺畅。
          </p>
        </div>
      </section>

      {/* ── 管理员 & 企业员工 ──────────────────────────────── */}
      <section className="max-w-[1120px] mx-auto px-8 -mt-4 relative z-20 space-y-6">
        {/* 管理员卡片 */}
        <RoleCard
          color="blue"
          tag="管理员"
          tagline="让管理员在简单高效、专业统一、自然丝滑的体验下运维管理"
          image="/admin-illustration.jpg"
          keywords={ADMIN_KEYWORDS}
        />
        {/* 企业员工卡片 */}
        <RoleCard
          color="green"
          tag="企业员工"
          tagline="让员工在低打扰、不中断、可恢复的体验下安心办公"
          image="/employee-illustration.jpg"
          keywords={EMPLOYEE_KEYWORDS}
        />
      </section>

      {/* ── 为什么需要体验愿景？ ──────────────────────────── */}
      <section className="max-w-[1120px] mx-auto px-8 mt-16 relative z-10">
        <SectionTitle
          tag="背景与动机"
          title="为什么需要体验愿景？"
        />

        <div className="grid grid-cols-3 gap-5 mt-8">
          <ReasonCard
            index="01"
            title="SASE零信任的体验困境"
            desc="SASE零信任有着线上线下两个平台（SASE、aTrust），多个功能模块（SMG、UEM、XDLA、SWG、ZTNA），基于历史包袱不是源生统一的平台，导致了业务拼凑感和不专业性。"
          />
          <ReasonCard
            index="02"
            title="线上线下统一的平台愿景"
            desc="计划在未来2年做到线上线下产品的统一，运用统一的身份、认证、管理能力，纳管线上线下的各个功能模块。现在需要从中长期去看统一平台的设计，需要一个指导性的设计总纲领。"
          />
          <ReasonCard
            index="03"
            title="设计原则难落地"
            desc="「简单、高效、专业、一致、友好」缺乏多维度的拆解，设计师在面对复杂网络配置或深层安全策略时，缺乏具体的「度量标尺」，导致设计评审容易陷入主观争论。"
          />
        </div>
      </section>

      {/* ── 体验愿景怎么推导的？ ──────────────────────────── */}
      <section className="max-w-[1120px] mx-auto px-8 mt-16 relative z-10">
        <SectionTitle
          tag="推导路径"
          title="体验愿景是如何定义的？"
        />
        <p className="text-[13px] text-[#6F7785] mt-2">从以下多个维度来识别管理员、企业员工的体验关注点，汇总体验关键词</p>

        <div className="mt-8 grid grid-cols-5 gap-4">
          {[
            { label: '产品定位', icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/><path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>
            )},
            { label: '产线和设计团队目标', icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/></svg>
            )},
            { label: '用户特征', icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/></svg>
            )},
            { label: '产品形态', icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10z" fill="currentColor"/><path d="M12 10.5a2.5 2.5 0 000 5 2.5 2.5 0 000-5z" fill="currentColor"/></svg>
            )},
            { label: '对比友商', icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4zm2 2H5V5h14v14zM19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" fill="currentColor"/></svg>
            )},
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-[2px] border border-[#E1E5EB] p-5 flex flex-col items-center">
              <div className="w-[44px] h-[44px] rounded-full bg-gradient-to-br from-[#1C6EFF]/10 to-[#4F46E5]/10 flex items-center justify-center text-[#1C6EFF]">
                {item.icon}
              </div>
              <span className="mt-3 text-[13px] font-semibold text-[#2F3540]">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── 体验愿景如何指导设计？ ──────────────────────────── */}
      <section className="max-w-[1120px] mx-auto px-8 mt-16 pb-20 relative z-10">
        <SectionTitle
          tag="设计指导"
          title="体验愿景如何指导设计？"
        />

        <div className="mt-8 bg-white rounded-[2px] border border-[#E1E5EB] overflow-hidden">
          {/* 流程步骤 */}
          <div className="flex">
            {[
              {
                step: '拆解',
                title: '场景体验目标',
                desc: '根据体验愿景，进一步拆解各个场景下用户的体验目标',
                color: '#1C6EFF',
                bg: '#EEF4FF',
              },
              {
                step: '检视',
                title: '版本设计检视',
                desc: '在版本设计中检视该场景体验目标是否达成',
                color: '#4F46E5',
                bg: '#EEF2FF',
              },
              {
                step: '评估',
                title: 'AI 检视工具',
                desc: '通过AI检视工具对方案质量进行评估',
                color: '#12A679',
                bg: '#E8F8F0',
              },
            ].map((item, i) => (
              <div key={item.step} className="flex-1 p-8 relative">
                {i < 2 && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-[#E1E5EB]" />
                )}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-8 h-8 rounded-[2px] flex items-center justify-center text-[13px] font-semibold"
                    style={{ backgroundColor: item.bg, color: item.color }}
                  >
                    {i + 1}
                  </div>
                  <span
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: item.color }}
                  >
                    {item.step}
                  </span>
                </div>
                <h4 className="text-[15px] font-semibold text-[#2F3540] mb-2">{item.title}</h4>
                <p className="text-[13px] text-[#6F7785] leading-[1.7]">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* 底部示意 */}
          <div className="border-t border-[#E1E5EB] bg-[#F7F9FC] px-8 py-5 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#1C6EFF]" />
              <span className="text-[12px] text-[#6F7785]">体验愿景</span>
            </div>
            <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M0 4h12m0 0l-3-3m3 3l-3 3" stroke="#C5CAD2" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#4F46E5]" />
              <span className="text-[12px] text-[#6F7785]">场景体验目标</span>
            </div>
            <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M0 4h12m0 0l-3-3m3 3l-3 3" stroke="#C5CAD2" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#12A679]" />
              <span className="text-[12px] text-[#6F7785]">方案质量评估</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ── 子组件 ───────────────────────────────────────────────────────

interface RoleCardProps {
  color: 'blue' | 'green';
  tag: string;
  tagline: string;
  image: string;
  keywords: { title: string; desc: string }[];
  reversed?: boolean;
}

function RoleCard({ color, tag, tagline, image, keywords, reversed }: RoleCardProps) {
  const isBlue = color === 'blue';
  const accentColor = isBlue ? '#1C6EFF' : '#12A679';
  const tagBg = isBlue ? 'bg-[#EEF4FF]' : 'bg-[#E8F8F0]';
  const tagText = isBlue ? 'text-[#1C6EFF]' : 'text-[#12A679]';
  const lineBg = isBlue ? 'bg-[#1C6EFF]/10' : 'bg-[#12A679]/10';
  const imgBg = isBlue ? 'from-[#EEF4FF] to-[#E0EAFF]' : 'from-[#E8F8F0] to-[#D1F2E3]';

  const imageSection = (
    <div className={`relative w-[200px] shrink-0 bg-gradient-to-b ${imgBg}`}>
      <Image
        src={image}
        alt={tag}
        width={200}
        height={320}
        className="object-cover h-full w-full"
        unoptimized
      />
    </div>
  );

  const contentSection = (
    <div className="flex-1 min-w-0 p-6">
      {/* 角色标签 */}
      <div className={`inline-flex px-2.5 py-1 rounded-[2px] ${tagBg} ${tagText} text-[12px] font-semibold mb-3`}>
        {tag}
      </div>

      {/* 标语 */}
      <p className="text-[15px] text-[#2F3540] font-semibold leading-[1.6] mb-4">{tagline}</p>

      {/* 分隔线 */}
      <div className={`h-px ${lineBg} mb-5`} />

      {/* 体验关键词 */}
      <div className="space-y-4">
        {keywords.map((kw) => (
          <div key={kw.title}>
              <h4 className="text-[13px] font-semibold mb-1" style={{ color: accentColor }}>
                {kw.title}
              </h4>
              <p className="text-[12px] text-[#6F7785] leading-[1.7]">{kw.desc}</p>
            </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-[2px] border border-[#E1E5EB] overflow-hidden hover:shadow-[0_4px_16px_rgba(30,35,43,0.08)] transition-shadow flex">
      {reversed ? contentSection : imageSection}
      {reversed ? imageSection : contentSection}
    </div>
  );
}

// ── 章节标题 ──
function SectionTitle({ tag, title }: { tag: string; title: string }) {
  return (
    <div>
      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-[2px] bg-[#EEF4FF] mb-3">
        <span className="w-1.5 h-1.5 rounded-full bg-[#1C6EFF]" />
        <span className="text-[11px] text-[#1C6EFF] font-semibold uppercase tracking-wider">{tag}</span>
      </div>
      <h2 className="text-[24px] font-semibold text-[#2F3540] tracking-tight">{title}</h2>
    </div>
  );
}

// ── 原因卡片 ──
function ReasonCard({ index, title, desc }: { index: string; title: string; desc: string }) {
  return (
    <div className="bg-white rounded-[2px] border border-[#E1E5EB] p-6 hover:shadow-[0_4px_16px_rgba(30,35,43,0.08)] transition-shadow">
      <span className="text-[32px] font-semibold text-[#1C6EFF]/15 leading-none">{index}</span>
      <h4 className="text-[15px] font-semibold text-[#2F3540] mt-3 mb-2">{title}</h4>
      <p className="text-[13px] text-[#6F7785] leading-[1.7]">{desc}</p>
    </div>
  );
}
