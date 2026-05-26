'use client';

import { ShieldCheck, CircleCheckBig, RotateCcw, Activity, ArrowUpCircle, KeyRound, Target, Eye } from 'lucide-react';

// 设计策略数据
const designStrategies = [
  {
    title: '影响与风险透明',
    icon: Eye,
    description: '在执行高风险维护前，必须清晰、前置地告知影响范围及预计中断时长，防范业务事故。',
  },
  {
    title: '进度可见与即时反馈',
    icon: CircleCheckBig,
    description: '长周期任务状态全程可视。发生异常立即同步故障点，并提供修复或回滚建议，赋予绝对掌控感。',
  },
  {
    title: '自愈可靠性',
    icon: RotateCcw,
    description: '所有系统级操作必须具备一键回滚或快照保护机制，兜底操作风险。',
  },
];

// 子场景体验目标数据
const subScenarios = [
  {
    name: '平台监控与集群管理',
    icon: Activity,
    goal: '核心组件运行状态360°监控，容量预警应早于业务大面积受损，支持一键无损扩容。',
    interpretations: [
      { keyword: '简单高效', description: '解读内容待填充' },
      { keyword: '专业统一', description: '解读内容待填充' },
      { keyword: '自然丝滑', description: '解读内容待填充' },
    ],
  },
  {
    name: '系统升级',
    icon: ArrowUpCircle,
    goal: '升级过程业务零中断感知，提供细粒度的前置环境校验与秒级灾备回滚能力。',
    interpretations: [
      { keyword: '简单高效', description: '解读内容待填充' },
      { keyword: '专业统一', description: '解读内容待填充' },
      { keyword: '自然丝滑', description: '解读内容待填充' },
    ],
  },
  {
    name: '系统级授权/证书管理',
    icon: KeyRound,
    goal: '到期风险前置强提醒，更新替换流程平滑，一键分发至全网边缘节点。',
    interpretations: [
      { keyword: '简单高效', description: '解读内容待填充' },
      { keyword: '专业统一', description: '解读内容待填充' },
      { keyword: '自然丝滑', description: '解读内容待填充' },
    ],
  },
];

export default function OpsPage() {
  return (
    <div className="flex flex-col h-full relative">
      {/* 固定背景 - 复用体验愿景背景 */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {/* 主渐变底色 */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #F5F7FB 0%, #F8F9FC 50%, #FAFBFD 100%)' }} />
        {/* 叠加径向渐变 */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 20% 50%, rgba(240, 245, 255, 0.5) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(245, 240, 255, 0.4) 0%, transparent 40%)' }} />
        {/* 大型装饰性光斑 */}
        <div className="absolute w-[600px] h-[600px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(100, 140, 255, 0.04) 0%, transparent 70%)', top: '-10%', left: '10%' }} />
        <div className="absolute w-[500px] h-[500px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(140, 100, 255, 0.03) 0%, transparent 70%)', top: '30%', right: '-5%' }} />
        <div className="absolute w-[400px] h-[400px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(80, 200, 160, 0.02) 0%, transparent 70%)', bottom: '10%', left: '20%' }} />
        <div className="absolute w-[300px] h-[300px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(200, 180, 100, 0.02) 0%, transparent 70%)', bottom: '5%', right: '15%' }} />
        {/* 点阵网格 */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(100, 120, 180, 0.10) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        {/* 同心圆 */}
        <svg className="absolute" style={{ left: '5%', top: '8%', width: '160px', height: '160px', opacity: 0.10 }} viewBox="0 0 160 160"><circle cx="80" cy="80" r="75" fill="none" stroke="#6C8FFF" strokeWidth="0.5" strokeDasharray="4 4" /><circle cx="80" cy="80" r="55" fill="none" stroke="#6C8FFF" strokeWidth="0.5" strokeDasharray="4 4" /><circle cx="80" cy="80" r="35" fill="none" stroke="#6C8FFF" strokeWidth="0.5" strokeDasharray="4 4" /><circle cx="80" cy="80" r="3" fill="#6C8FFF" opacity="0.5" /></svg>
        {/* 六边形 */}
        <svg className="absolute" style={{ right: '8%', top: '15%', width: '140px', height: '140px', opacity: 0.09 }} viewBox="0 0 140 140"><polygon points="70,10 130,40 130,100 70,130 10,100 10,40" fill="none" stroke="#7C5CFC" strokeWidth="0.8" strokeDasharray="6 4" /><polygon points="70,30 110,50 110,90 70,110 30,90 30,50" fill="none" stroke="#7C5CFC" strokeWidth="0.5" strokeDasharray="4 4" /><circle cx="70" cy="10" r="2.5" fill="#7C5CFC" opacity="0.6" /><circle cx="130" cy="40" r="2.5" fill="#7C5CFC" opacity="0.6" /><circle cx="130" cy="100" r="2.5" fill="#7C5CFC" opacity="0.6" /><circle cx="70" cy="130" r="2.5" fill="#7C5CFC" opacity="0.6" /><circle cx="10" cy="100" r="2.5" fill="#7C5CFC" opacity="0.6" /><circle cx="10" cy="40" r="2.5" fill="#7C5CFC" opacity="0.6" /></svg>
        {/* 波浪线 */}
        <svg className="absolute" style={{ left: '15%', bottom: '12%', width: '200px', height: '60px', opacity: 0.09 }} viewBox="0 0 200 60"><path d="M0,30 Q25,10 50,30 T100,30 T150,30 T200,30" fill="none" stroke="#6C8FFF" strokeWidth="0.8" /><circle cx="50" cy="30" r="2" fill="#6C8FFF" opacity="0.5" /><circle cx="100" cy="30" r="2" fill="#6C8FFF" opacity="0.5" /><circle cx="150" cy="30" r="2" fill="#6C8FFF" opacity="0.5" /></svg>
        {/* 三角形网格 */}
        <svg className="absolute" style={{ right: '20%', bottom: '20%', width: '120px', height: '100px', opacity: 0.08 }} viewBox="0 0 120 100"><polygon points="60,10 110,90 10,90" fill="none" stroke="#7C5CFC" strokeWidth="0.5" strokeDasharray="3 3" /><line x1="35" y1="50" x2="85" y2="50" stroke="#7C5CFC" strokeWidth="0.3" strokeDasharray="2 3" /><line x1="60" y1="10" x2="35" y2="50" stroke="#7C5CFC" strokeWidth="0.3" strokeDasharray="2 3" /></svg>
        {/* 电路板图案 */}
        <svg className="absolute" style={{ left: '60%', top: '55%', width: '100px', height: '80px', opacity: 0.07 }} viewBox="0 0 100 80"><line x1="10" y1="40" x2="40" y2="40" stroke="#6C8FFF" strokeWidth="0.5" /><line x1="40" y1="40" x2="40" y2="20" stroke="#6C8FFF" strokeWidth="0.5" /><line x1="40" y1="20" x2="70" y2="20" stroke="#6C8FFF" strokeWidth="0.5" /><line x1="70" y1="20" x2="70" y2="60" stroke="#6C8FFF" strokeWidth="0.5" /><line x1="70" y1="60" x2="90" y2="60" stroke="#6C8FFF" strokeWidth="0.5" /><circle cx="10" cy="40" r="2" fill="#6C8FFF" opacity="0.5" /><circle cx="40" cy="40" r="2" fill="#6C8FFF" opacity="0.5" /><circle cx="40" cy="20" r="2" fill="#6C8FFF" opacity="0.5" /><circle cx="70" cy="20" r="2" fill="#6C8FFF" opacity="0.5" /><circle cx="70" cy="60" r="2" fill="#6C8FFF" opacity="0.5" /><circle cx="90" cy="60" r="2" fill="#6C8FFF" opacity="0.5" /></svg>
        {/* 星座粒子 */}
        <svg className="absolute" style={{ left: '35%', top: '65%', width: '140px', height: '100px', opacity: 0.08 }} viewBox="0 0 140 100"><circle cx="20" cy="30" r="1.5" fill="#7C5CFC" opacity="0.5" /><circle cx="50" cy="60" r="1.5" fill="#6C8FFF" opacity="0.5" /><circle cx="90" cy="20" r="1.5" fill="#7C5CFC" opacity="0.5" /><circle cx="120" cy="70" r="1.5" fill="#6C8FFF" opacity="0.5" /><line x1="20" y1="30" x2="50" y2="60" stroke="#7C5CFC" strokeWidth="0.3" opacity="0.4" /><line x1="50" y1="60" x2="90" y2="20" stroke="#6C8FFF" strokeWidth="0.3" opacity="0.4" /><line x1="90" y1="20" x2="120" y2="70" stroke="#7C5CFC" strokeWidth="0.3" opacity="0.4" /></svg>
        {/* 浮动小圆点 */}
        <div className="absolute w-1.5 h-1.5 rounded-full bg-[#6C8FFF]/20" style={{ left: '25%', top: '25%' }} />
        <div className="absolute w-1 h-1 rounded-full bg-[#7C5CFC]/20" style={{ left: '55%', top: '35%' }} />
        <div className="absolute w-1.5 h-1.5 rounded-full bg-[#6C8FFF]/20" style={{ left: '75%', top: '65%' }} />
        <div className="absolute w-1 h-1 rounded-full bg-[#7C5CFC]/20" style={{ left: '40%', top: '80%' }} />
      </div>

      {/* 内容层 */}
      <div className="relative z-10 flex-1 overflow-auto p-3">
      <div className="max-w-[1120px] mx-auto">
        {/* 标题栏 */}
        <div className="relative overflow-hidden rounded-[2px] bg-white/80 backdrop-blur-sm border border-[#E8EBF0] p-5 mb-4">
          <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ background: 'linear-gradient(to bottom, #7C5CFC, #A78BFA)' }} />
          <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full" style={{ background: 'radial-gradient(circle, rgba(124, 92, 252, 0.03) 0%, transparent 70%)' }} />
          <div className="absolute -right-4 -top-4 w-20 h-20 rounded-full" style={{ background: 'radial-gradient(circle, rgba(124, 92, 252, 0.02) 0%, transparent 70%)' }} />
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-7 h-7 rounded-md bg-[#7C5CFC]/[0.08]">
              <ShieldCheck className="w-4 h-4 text-[#7C5CFC]" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-[15px] font-semibold text-[#2F3540]">05. 系统运维</h2>
                <span className="text-[11px] text-[#9CA3AF] tracking-wider font-normal">STRATEGIES</span>
              </div>
            </div>
          </div>
        </div>

        {/* 必须符合的设计策略 */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-[#6F7785]" />
            <h3 className="text-[14px] font-semibold text-[#2F3540]">必须符合的设计策略</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {designStrategies.map((strategy) => {
              const IconComp = strategy.icon;
              return (
                <div key={strategy.title} className="relative overflow-hidden bg-white border border-[#E8EBF0] rounded-[2px] p-4">
                  <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full" style={{ background: 'radial-gradient(circle, rgba(124, 92, 252, 0.04) 0%, transparent 70%)' }} />
                  <div className="flex items-center gap-2 mb-2.5">
                    <div className="flex items-center justify-center w-7 h-7 rounded-md bg-[#F3F0FF]">
                      <IconComp className="w-4 h-4 text-[#7C5CFC]" />
                    </div>
                    <span className="text-[13px] font-semibold text-[#2F3540]">{strategy.title}</span>
                  </div>
                  <p className="text-[12px] leading-[20px] text-[#6F7785]">{strategy.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 典型子场景体验目标 */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-[#6F7785]" />
            <h3 className="text-[14px] font-semibold text-[#2F3540]">典型子场景体验目标</h3>
          </div>
          <div className="space-y-3">
            {subScenarios.map((scenario) => {
              const IconComp = scenario.icon;
              return (
                <div key={scenario.name} className="relative overflow-hidden bg-white border border-[#E8EBF0] rounded-[2px] p-4">
                  <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full" style={{ background: 'radial-gradient(circle, rgba(124, 92, 252, 0.03) 0%, transparent 70%)' }} />
                  <div className="absolute -right-4 -top-6 w-16 h-16 rounded-full border border-[#7C5CFC]/[0.06]" />
                  {/* 场景名称 */}
                  <div className="flex items-center gap-2 mb-2.5">
                    <div className="flex items-center justify-center w-7 h-7 rounded-md bg-[#F3F0FF]">
                      <IconComp className="w-4 h-4 text-[#7C5CFC]" />
                    </div>
                    <span className="text-[13px] font-semibold text-[#2F3540]">{scenario.name}</span>
                  </div>
                  {/* 体验目标 */}
                  <div className="mb-3">
                    <div className="text-[11px] text-[#9CA3AF] mb-1.5">体验目标</div>
                    <div className="bg-[#F5F3FF] rounded-[2px] px-3 py-2">
                      <p className="text-[12px] leading-[20px] text-[#2F3540] font-medium">{scenario.goal}</p>
                    </div>
                  </div>
                  {/* 体验目标解读 */}
                  <div className="bg-[#FAFAFA] rounded-[2px] p-3">
                    <div className="text-[11px] text-[#9CA3AF] mb-2">体验目标解读</div>
                    <div className="space-y-2.5">
                      {scenario.interpretations.map((interp) => (
                        <div key={interp.keyword} className="flex items-start gap-2">
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-[2px] bg-[#F0EDFF] text-[10px] font-medium text-[#7C5CFC] whitespace-nowrap">{interp.keyword}</span>
                          <span className="text-[12px] leading-[20px] text-[#6F7785]">{interp.description}</span>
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
  );
}
