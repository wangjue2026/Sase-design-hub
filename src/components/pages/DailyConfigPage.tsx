'use client';

import { Settings, CheckCircle2, Target, MessageSquare, Shield, Layers, GitBranch, Upload, KeyRound } from 'lucide-react';

// 设计策略数据
const designStrategies = [
  {
    title: '语义化降维',
    icon: MessageSquare,
    description: '将复杂的底层逻辑封装为直观的业务场景语言，使用户交互始终聚焦于"业务意图"而非"配置实现"。',
  },
  {
    title: '预期确定性',
    icon: Shield,
    description: '在操作生效前提供即时的"影响面预估"，确保用户对每一项变更的后果具备充分的知情权与安全感。',
  },
  {
    title: '高频动作接管',
    icon: Layers,
    description: '对批量、重复或规律性的机械操作进行智能聚合与自动化处理，将用户从低价值的劳动中释放。',
  },
];

// 典型子场景体验目标
const scenarioTargets = [
  {
    label: '公共对象管理（时间计划/进程库等）',
    icon: Settings,
    target: '管理员通过批量导入导出，分钟级完成成百上千个网络对象、时间计划、进程库等的创建与维护；并在统一视图下随时看清每个对象被哪些策略引用，改动或删除前影响范围一目了然、无连带误伤。',
    interpretations: [
      {
        keyword: '简单高效',
        desc: '成百上千个对象靠批量分钟级完成，维护代价不随规模上涨，复杂性交给系统。',
      },
      {
        keyword: '专业统一',
        desc: '各类对象的批量维护与"被谁引用"的呈现走同一套方式，口径规范一致、判断有据可依。',
      },
      {
        keyword: '自然丝滑',
        desc: '改动前即在统一视图看清引用关系，无需跳转各策略逐条翻查，衔接顺畅无断点。',
      },
    ],
  },
  {
    label: '应用/用户/终端管理',
    icon: Settings,
    target: '统一增删改查交互范式，支持大规模数据的极速检索与平滑分页。',
    interpretations: [
      {
        keyword: '简单高效',
        desc: '解读内容待填充',
      },
      {
        keyword: '专业统一',
        desc: '解读内容待填充',
      },
      {
        keyword: '自然丝滑',
        desc: '解读内容待填充',
      },
    ],
  },
  {
    label: '策略配置',
    icon: GitBranch,
    target: '逻辑表达可视化，支持条件组互斥预判，实现千级复杂安全策略下发零冲突。',
    interpretations: [
      {
        keyword: '简单高效',
        desc: '解读内容待填充',
      },
      {
        keyword: '专业统一',
        desc: '解读内容待填充',
      },
      {
        keyword: '自然丝滑',
        desc: '解读内容待填充',
      },
    ],
  },
  {
    label: '拓扑编排',
    icon: Layers,
    target: '提供所见即所得的白板体验，支持拖拽式组网与节点连通性的实时自检。',
    interpretations: [
      {
        keyword: '简单高效',
        desc: '解读内容待填充',
      },
      {
        keyword: '专业统一',
        desc: '解读内容待填充',
      },
      {
        keyword: '自然丝滑',
        desc: '解读内容待填充',
      },
    ],
  },
  {
    label: '批量导入导出/数据同步',
    icon: Upload,
    target: '提供清晰的进度感知与错误数据定点高亮，支持断点续传与部分成功回执。',
    interpretations: [
      {
        keyword: '简单高效',
        desc: '解读内容待填充',
      },
      {
        keyword: '专业统一',
        desc: '解读内容待填充',
      },
      {
        keyword: '自然丝滑',
        desc: '解读内容待填充',
      },
    ],
  },
  {
    label: '授权管理与审批',
    icon: KeyRound,
    target: '影响面透明化，审批流转必须附带详尽的上下文，支持批量快捷审批闭环。',
    interpretations: [
      {
        keyword: '简单高效',
        desc: '解读内容待填充',
      },
      {
        keyword: '专业统一',
        desc: '解读内容待填充',
      },
      {
        keyword: '自然丝滑',
        desc: '解读内容待填充',
      },
    ],
  },
];

export default function DailyConfigPage() {
  return (
    <div className="flex flex-col h-full relative">
      {/* 固定背景 - 复用体验愿景背景样式，滚动时不移动 */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Rich Gradient Background - 偏白浅灰色调 */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#F5F7FB] via-[#F8F9FC] via-40% to-[#FAFBFD]" />
        <div className="absolute inset-0 bg-gradient-to-tl from-[#F3F1F9]/40 via-transparent to-[#F0F4FD]/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(28,110,255,0.03)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(124,58,237,0.02)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(5,150,105,0.02)_0%,transparent_50%)]" />

        {/* Large Decorative Blobs */}
        <div className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#1C6EFF]/[0.04] blur-[120px]" />
        <div className="absolute top-[5%] right-[-12%] w-[500px] h-[500px] rounded-full bg-[#7C3AED]/[0.03] blur-[100px]" />
        <div className="absolute bottom-[-5%] left-[25%] w-[450px] h-[450px] rounded-full bg-[#059669]/[0.02] blur-[110px]" />
        <div className="absolute top-[40%] right-[10%] w-[300px] h-[300px] rounded-full bg-[#F59E0B]/[0.02] blur-[90px]" />

        {/* Subtle Dot Grid */}
        <div className="absolute inset-0 opacity-[0.10]" style={{ backgroundImage: 'radial-gradient(circle, #1C6EFF 0.6px, transparent 0.6px)', backgroundSize: '28px 28px' }} />

        {/* Top-left: large concentric circles with crosshairs */}
        <svg className="absolute top-[5%] left-[2%] w-48 h-48 opacity-[0.10]" viewBox="0 0 200 200" fill="none">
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
        <svg className="absolute top-[3%] right-[3%] w-44 h-44 opacity-[0.10]" viewBox="0 0 180 180" fill="none">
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
        <svg className="absolute top-[35%] right-[1%] w-24 h-56 opacity-[0.10]" viewBox="0 0 80 200" fill="none">
          <path d="M15,0 Q55,33 15,67 Q-25,100 15,133 Q55,167 15,200" stroke="#1C6EFF" strokeWidth="1" />
          <path d="M30,0 Q70,33 30,67 Q-10,100 30,133 Q70,167 30,200" stroke="#1C6EFF" strokeWidth="0.8" />
          <path d="M45,0 Q85,33 45,67 Q5,100 45,133 Q85,167 45,200" stroke="#1C6EFF" strokeWidth="0.6" />
          <path d="M60,0 Q100,33 60,67 Q20,100 60,133 Q100,167 60,200" stroke="#1C6EFF" strokeWidth="0.4" />
        </svg>

        {/* Bottom-left: triangular mesh with data nodes */}
        <svg className="absolute bottom-[10%] left-[2%] w-44 h-36 opacity-[0.09]" viewBox="0 0 180 140" fill="none">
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
        <svg className="absolute bottom-[8%] right-[3%] w-40 h-32 opacity-[0.09]" viewBox="0 0 160 120" fill="none">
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
        <svg className="absolute top-[50%] left-[0%] w-20 h-48 opacity-[0.10]" viewBox="0 0 60 160" fill="none">
          <path d="M50,0 Q-5,40 50,80 Q105,120 50,160" stroke="#1C6EFF" strokeWidth="1.2" strokeDasharray="6 4" />
          <path d="M35,10 Q-15,50 35,90 Q85,130 35,160" stroke="#1C6EFF" strokeWidth="0.8" strokeDasharray="4 4" />
        </svg>

        {/* Top-center: scattered particles / constellation */}
        <svg className="absolute top-[12%] left-[30%] w-60 h-40 opacity-[0.09]" viewBox="0 0 240 160" fill="none">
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

      <div className="flex-1 overflow-auto p-3 relative z-10">
          <div className="max-w-[1120px] mx-auto rounded-[2px] overflow-hidden">
            <div className="space-y-8">
              {/* 03. 标题栏 */}
              <div className="relative overflow-hidden bg-white/80 backdrop-blur-sm rounded-[2px] px-5 py-4 flex items-center gap-3">
                {/* 装饰元素 */}
                <div className="absolute right-[-20px] top-[-20px] w-[120px] h-[120px] rounded-full bg-[#7C5CFC]/[0.03] blur-[40px]" />
                <div className="absolute right-[40px] bottom-[-30px] w-[80px] h-[80px] rounded-full bg-[#5B3FD4]/[0.02] blur-[30px]" />
                <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#7C5CFC] to-[#A78BFA]/50 rounded-l-[2px]" />
                <div className="w-9 h-9 rounded-lg bg-[#7C5CFC]/[0.08] flex items-center justify-center shrink-0">
                  <Settings className="w-5 h-5 text-[#7C5CFC]" />
                </div>
                <div>
                  <h2 className="text-[18px] font-semibold text-[#1A1A1A]">03. 日常配置管理</h2>
                  <p className="text-[13px] text-[#4D4D4D] mt-0.5">Strategies</p>
                </div>
              </div>

              {/* 必须符合的设计策略 */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-4 h-4 text-[#8C919A]" />
                  <h3 className="text-[14px] font-semibold text-[#2F3540]">必须符合的设计策略</h3>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {designStrategies.map((strategy) => {
                    const Icon = strategy.icon;
                    return (
                      <div
                        key={strategy.title}
                        className="relative overflow-hidden rounded-[2px] bg-white border border-[#E8EBF0]"
                      >
                        {/* 右下角装饰光晕 */}
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-[#7C5CFC]/[0.06] blur-[20px]" />
                        <div className="relative px-4 py-5">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-7 h-7 rounded-md bg-[#F3F0FF] flex items-center justify-center">
                              <Icon className="w-4 h-4 text-[#7C5CFC]" />
                            </div>
                            <h4 className="text-[14px] font-semibold text-[#1A1A1A]">{strategy.title}</h4>
                          </div>
                          <p className="text-[13px] text-[#4D4D4D] leading-[22px]">{strategy.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 典型子场景体验目标 */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Target className="w-4 h-4 text-[#8C919A]" />
                  <h3 className="text-[14px] font-semibold text-[#2F3540]">典型子场景体验目标</h3>
                </div>

                <div className="space-y-3">
                  {scenarioTargets.map((scenario) => {
                    const Icon = scenario.icon;
                    return (
                      <div
                        key={scenario.label}
                        className="relative overflow-hidden rounded-[2px] bg-white border border-[#E8EBF0]"
                      >
                        {/* 右下角装饰光晕 */}
                        <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-[#1C6EFF]/[0.03] blur-[25px]" />
                        {/* 右上角装饰圆弧 */}
                        <div className="absolute -right-3 -top-3 w-16 h-16 rounded-full border border-[#1C6EFF]/[0.06]" />

                        {/* 场景名称 */}
                        <div className="relative px-5 pt-4 pb-0">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-7 h-7 rounded-md bg-[#EEF4FF] flex items-center justify-center">
                              <Icon className="w-4 h-4 text-[#1C6EFF]" />
                            </div>
                            <span className="text-[14px] font-semibold text-[#2F3540]">{scenario.label}</span>
                          </div>
                        </div>

                        {/* 体验目标 */}
                        <div className="relative px-5 pb-3">
                          <span className="text-[12px] text-[#8C919A] font-medium mb-1.5 block">体验目标</span>
                          <div className="rounded-[2px] bg-[#F0F5FF] px-3 py-2">
                            <p className="text-[13px] text-[#2F3540] leading-[22px]">{scenario.target}</p>
                          </div>
                        </div>

                        {/* 体验目标解读 */}
                        <div className="relative px-5 pb-4 pt-1">
                          <span className="text-[12px] text-[#8C919A] font-medium">体验目标解读</span>
                          <div className="mt-2 space-y-2.5">
                            {scenario.interpretations.map((item) => (
                              <div key={item.keyword} className="flex items-start gap-2.5">
                                <span className="shrink-0 inline-flex items-center justify-center px-2 py-0.5 rounded-[2px] bg-[#EEF4FF] text-[12px] font-semibold text-[#1C6EFF] leading-[20px] whitespace-nowrap">
                                  {item.keyword}
                                </span>
                                <p className="text-[12px] text-[#6F7785] leading-[20px]">{item.desc}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}
