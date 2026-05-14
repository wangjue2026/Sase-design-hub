'use client';

import Image from 'next/image';

// ── 体验关键词数据 ──────────────────────────────────────────────
const ADMIN_KEYWORDS = [
  {
    title: '简单高效',
    desc: '将复杂性交给系统，以简单的界面信息和操作流程，让管理员能快速高效地完成目标任务。',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="6" fill="#EEF4FF" />
        <path d="M9 14l3 3 7-7" stroke="#1C6EFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: '专业统一',
    desc: '功能设计贴合用户场景，以专业严谨的使用逻辑让管理员产生信任感，并保障多场景下的通用操作体验统一和谐。',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="6" fill="#EEF4FF" />
        <path d="M10 9h8M10 14h8M10 19h5" stroke="#1C6EFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: '自然丝滑',
    desc: '功能配置符合人的自然直觉，管理员的体验丝滑流畅，跨页面操作能丝滑衔接。',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="6" fill="#EEF4FF" />
        <path d="M14 8v6l4 2" stroke="#1C6EFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="14" r="6" stroke="#1C6EFF" strokeWidth="1.5" />
      </svg>
    ),
  },
];

const EMPLOYEE_KEYWORDS = [
  {
    title: '低打扰',
    desc: '非必要场景下保持静默，不干扰员工正常工作。',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="6" fill="#E8F8F0" />
        <path d="M14 10v4M14 17h.01" stroke="#12A679" strokeWidth="2" strokeLinecap="round" />
        <path d="M10.5 9.5a5 5 0 017 0" stroke="#12A679" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8.5 7.5a8 8 0 0111 0" stroke="#12A679" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: '不中断',
    desc: '在安全可信的环境下，持续守护员工的办公安全，不中断员工的访问行为。',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="6" fill="#E8F8F0" />
        <path d="M14 8l2 4h4l-3 3 1 4-4-2.5L10 19l1-4-3-3h4l2-4z" stroke="#12A679" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: '可恢复',
    desc: '当访问受阻时，可通过清晰友好的引导自助修复/申请权限，恢复访问。',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="6" fill="#E8F8F0" />
        <path d="M11 17a4 4 0 006 0" stroke="#12A679" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M17 17v2.5h-2.5" stroke="#12A679" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

// ── 页面组件 ─────────────────────────────────────────────────────
export default function ExperienceGuidePage({ activeKey = 'exp-vision' }: { activeKey?: string }) {
  // 根据侧边栏选中项渲染不同内容
  if (activeKey !== 'exp-vision') {
    return (
      <div className="h-full flex items-center justify-center relative">
        <div className="fixed inset-0 bg-gradient-to-b from-[#E0E7FF] via-[#EEF2FF] via-30% to-white pointer-events-none" />
        <div className="fixed inset-0 opacity-[0.10] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #1C6EFF 0.5px, transparent 0.5px)', backgroundSize: '26px 26px' }} />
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
    <div className="h-full overflow-y-auto">
      {/* ── 固定渐变背景 ───────────────────────────────── */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#E0E7FF] via-[#EEF2FF] via-30% to-white pointer-events-none" />
      <div className="fixed inset-0 bg-gradient-to-tl from-[#EDE9FE]/30 via-transparent to-[#DBEAFE]/20 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(28,110,255,0.06)_0%,transparent_50%)] pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_80%_15%,rgba(124,58,237,0.04)_0%,transparent_50%)] pointer-events-none" />
      {/* 大型模糊光晕 */}
      <div className="fixed top-[-5%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#1C6EFF]/[0.06] blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-[#4F46E5]/[0.05] blur-[100px] pointer-events-none" />
      <div className="fixed top-[50%] right-[5%] w-[300px] h-[300px] rounded-full bg-[#059669]/[0.04] blur-[90px] pointer-events-none" />
      {/* 点阵装饰 */}
      <div
        className="fixed inset-0 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #1C6EFF 0.5px, transparent 0.5px)',
          backgroundSize: '26px 26px',
        }}
      />
      {/* 几何装饰元素 - 同心圆十字准星 */}
      <svg className="absolute top-[3%] left-[1.5%] w-36 h-36 opacity-[0.14]" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="95" stroke="#1C6EFF" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="72" stroke="#1C6EFF" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="49" stroke="#1C6EFF" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="8" fill="#1C6EFF" fillOpacity="0.3" />
        <line x1="100" y1="0" x2="100" y2="200" stroke="#1C6EFF" strokeWidth="0.5" />
        <line x1="0" y1="100" x2="200" y2="100" stroke="#1C6EFF" strokeWidth="0.5" />
      </svg>
      {/* 六边形集群 */}
      <svg className="absolute top-[2%] right-[2%] w-32 h-32 opacity-[0.14]" viewBox="0 0 180 180" fill="none">
        <polygon points="90,10 155,47 155,122 90,160 25,122 25,47" stroke="#7C3AED" strokeWidth="0.8" />
        <polygon points="90,35 130,55 130,105 90,125 50,105 50,55" stroke="#7C3AED" strokeWidth="0.8" />
        <polygon points="90,55 110,66 110,94 90,105 70,94 70,66" stroke="#7C3AED" strokeWidth="0.8" />
        <circle cx="90" cy="10" r="3" fill="#7C3AED" fillOpacity="0.3" />
        <circle cx="155" cy="47" r="3" fill="#7C3AED" fillOpacity="0.3" />
        <circle cx="25" cy="122" r="3" fill="#7C3AED" fillOpacity="0.3" />
      </svg>
      {/* 波浪线条 */}
      <svg className="absolute top-[30%] right-[0.5%] w-16 h-44 opacity-[0.14]" viewBox="0 0 80 200" fill="none">
        <path d="M15,0 Q55,33 15,67 Q-25,100 15,133 Q55,167 15,200" stroke="#1C6EFF" strokeWidth="1" />
        <path d="M30,0 Q70,33 30,67 Q-10,100 30,133 Q70,167 30,200" stroke="#1C6EFF" strokeWidth="0.8" />
        <path d="M45,0 Q85,33 45,67 Q5,100 45,133 Q85,167 45,200" stroke="#1C6EFF" strokeWidth="0.6" />
      </svg>
      {/* 三角网格 */}
      <svg className="absolute bottom-[8%] left-[1.5%] w-36 h-28 opacity-[0.12]" viewBox="0 0 180 140" fill="none">
        <polygon points="10,130 60,20 110,130" stroke="#059669" strokeWidth="0.8" />
        <polygon points="50,130 100,20 150,130" stroke="#059669" strokeWidth="0.8" />
        <line x1="60" y1="20" x2="100" y2="20" stroke="#059669" strokeWidth="0.6" />
        <circle cx="60" cy="20" r="3" fill="#059669" fillOpacity="0.3" />
        <circle cx="100" cy="20" r="3" fill="#059669" fillOpacity="0.3" />
      </svg>

      {/* ── Hero 区域 ─────────────────────────────────────── */}
      <section className="relative z-10">
        <div className="relative max-w-[1120px] mx-auto px-8 pt-16 pb-14">
          {/* 标签 */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] bg-white/70 backdrop-blur-sm border border-[#1C6EFF]/15 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1C6EFF]" />
            <span className="text-[12px] text-[#1C6EFF] font-medium tracking-wide">SASE 零信任体验愿景</span>
          </div>

          {/* 主标题 */}
          <h1 className="text-[36px] font-semibold text-[#1F2937] leading-[1.2] tracking-tight">
            简单专业，自然办公
          </h1>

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
          title="体验愿景怎么推导的？"
        />

        <div className="mt-8 flex items-start justify-center gap-6">
          {[
            { label: '产品定位', sub: 'SASE零信任', icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor"/><path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>
            )},
            { label: '产线与团队目标', sub: '设计驱动', icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="currentColor"/></svg>
            )},
            { label: '目标用户特征', sub: '管理员/员工', icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/></svg>
            )},
            { label: '产品形态', sub: '线上/线下', icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8h16v10z" fill="currentColor"/><path d="M12 10.5a2.5 2.5 0 000 5 2.5 2.5 0 000-5z" fill="currentColor"/></svg>
            )},
            { label: '友商对比', sub: '竞品分析', icon: (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4zm2 2H5V5h14v14zM19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" fill="currentColor"/></svg>
            )},
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center w-[140px]">
              <div className="w-[52px] h-[52px] rounded-full bg-gradient-to-br from-[#1C6EFF]/10 to-[#4F46E5]/10 flex items-center justify-center text-[#1C6EFF]">
                {item.icon}
              </div>
              <span className="mt-2 text-[13px] font-semibold text-[#2F3540]">{item.label}</span>
              <span className="text-[11px] text-[#6F7785] mt-0.5">{item.sub}</span>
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
  keywords: { title: string; desc: string; icon: React.ReactNode }[];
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
          <div key={kw.title} className="flex gap-3">
            <div className="shrink-0 mt-0.5">{kw.icon}</div>
            <div>
              <h4 className="text-[13px] font-semibold mb-1" style={{ color: accentColor }}>
                {kw.title}
              </h4>
              <p className="text-[12px] text-[#6F7785] leading-[1.7]">{kw.desc}</p>
            </div>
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
