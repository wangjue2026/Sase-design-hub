'use client';

import { Brain, Link2, Navigation, Shield, Search, Terminal, Target } from 'lucide-react';

// 设计策略数据
const designStrategies = [
  {
    title: '上下文关联',
    icon: Link2,
    description: '所有告警或异常必须携带相关的历史环境、拓扑路径和身份画像，拒绝孤立信息碎片。',
  },
  {
    title: '低深度导航',
    icon: Navigation,
    description: '从发现异常到定位根因的交互深度应极致收敛，减少跨页面跳转造成的信息损耗与思维打断。',
  },
  {
    title: '结论式指引',
    icon: Shield,
    description: '不只抛出异常，必须同步给出具备确定性的处置动作或专家级封堵建议。',
  },
];

// 典型子场景体验目标
const scenarioTargets = [
  {
    label: 'AI风险研判',
    icon: Brain,
    target: '管理员通过端网结合的集中研判面板，实现对企业内全部主流、隐蔽及变种 GenAI 应用的100%识别，并在单页面内全量追溯员工聊天对话与文件上传的交互行为，达成安全底线下的 GenAI 运行状况精准审计。',
    interpretations: [
      { keyword: '简单高效', content: '官方应用与代理隐蔽访问在统一面板集中呈现，管理员无需跨系统比对，即可快速、全量掌控交互行为和溯源信息。' },
      { keyword: '专业统一', content: '对国内、海外以及各类变种 Agent 建立标准化的识别与归类维度，多维度的全量交互行为审计逻辑保持高度专业性与一致性。' },
      { keyword: '自然丝滑', content: '从"揪出隐蔽应用"到"100%可视可控溯源"的研判过程衔接顺畅，消除由于多渠道、多应用类型带来的认知阻断，支撑全局治理无缝闭环。' },
    ],
  },
  {
    label: '日志溯源排障',
    icon: Search,
    target: '提供类IDE的极致查询体验，支持语法高亮、快捷智能过滤与多维度交叉下钻。',
    interpretations: [
      { keyword: '简单高效', content: '解读内容待填充' },
      { keyword: '专业统一', content: '解读内容待填充' },
      { keyword: '自然丝滑', content: '解读内容待填充' },
    ],
  },
];

export default function AnalysisPage() {
  return (
    <div className="flex flex-col h-full relative">
      {/* 固定背景 */}
      <div className="fixed inset-0 z-0 pointer-events-none" style={{
        background: `
          radial-gradient(ellipse 800px 600px at 15% 20%, rgba(124, 92, 252, 0.03) 0%, transparent 70%),
          radial-gradient(ellipse 600px 500px at 85% 60%, rgba(99, 102, 241, 0.03) 0%, transparent 70%),
          radial-gradient(ellipse 700px 500px at 50% 80%, rgba(139, 92, 246, 0.03) 0%, transparent 70%),
          radial-gradient(ellipse 500px 400px at 70% 15%, rgba(168, 85, 247, 0.02) 0%, transparent 70%),
          linear-gradient(135deg, #F5F7FB 0%, #F8F9FC 50%, #FAFBFD 100%)
        `
      }} />

      {/* 内容层 */}
      <div className="flex-1 overflow-auto p-3 relative z-10">
        <div className="max-w-[1120px] mx-auto">
        {/* 标题栏 */}
        <div className="mb-6 bg-white/80 backdrop-blur-sm border border-[#E8EBF0] rounded-[2px] px-6 py-4 flex items-center gap-3 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b from-[#7C5CFC] to-[#A78BFA]" />
          <div className="w-8 h-8 rounded-md bg-[#7C5CFC]/[0.08] flex items-center justify-center flex-shrink-0">
            <Terminal className="w-4.5 h-4.5 text-[#7C5CFC]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-[#2F3540] leading-[26px]">04. 研判分析</h2>
            <span className="text-[11px] text-[#9CA3AF] tracking-wider">STRATEGIES</span>
          </div>
          {/* 装饰光晕 */}
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#7C5CFC]/[0.03] rounded-full blur-3xl" />
          <div className="absolute -right-5 -bottom-8 w-24 h-24 bg-[#6C8FFF]/[0.02] rounded-full blur-2xl" />
        </div>

        {/* 必须符合的设计策略 */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-[#7C5CFC]/[0.08] flex items-center justify-center">
              <Shield className="w-3.5 h-3.5 text-[#7C5CFC]" />
            </div>
            <h3 className="text-[15px] font-semibold text-[#2F3540]">必须符合的设计策略</h3>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {designStrategies.map((strategy) => (
              <div key={strategy.title} className="bg-white border border-[#E8EBF0] rounded-[2px] p-5 relative overflow-hidden">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-7 h-7 rounded-md bg-[#F3F0FF] flex items-center justify-center flex-shrink-0">
                    <strategy.icon className="w-4 h-4 text-[#7C5CFC]" />
                  </div>
                  <span className="text-[14px] font-semibold text-[#2F3540]">{strategy.title}</span>
                </div>
                <p className="text-[13px] text-[#6F7785] leading-[20px]">{strategy.description}</p>
                {/* 装饰光晕 */}
                <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-[#7C5CFC]/[0.06] rounded-full blur-2xl" />
              </div>
            ))}
          </div>
        </div>

        {/* 典型子场景体验目标 */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-[#7C5CFC]/[0.08] flex items-center justify-center">
              <Target className="w-3.5 h-3.5 text-[#7C5CFC]" />
            </div>
            <h3 className="text-[15px] font-semibold text-[#2F3540]">典型子场景体验目标</h3>
          </div>
          <div className="space-y-4">
            {scenarioTargets.map((scenario) => (
              <div key={scenario.label} className="bg-white border border-[#E8EBF0] rounded-[2px] p-5 relative overflow-hidden">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-7 h-7 rounded-md bg-[#F3F0FF] flex items-center justify-center flex-shrink-0">
                    <scenario.icon className="w-4 h-4 text-[#7C5CFC]" />
                  </div>
                  <span className="text-[14px] font-semibold text-[#2F3540]">{scenario.label}</span>
                </div>
                <div className="text-[12px] text-[#9CA3AF] mb-1.5">体验目标</div>
                <div className="bg-[#F5F3FF] rounded-[2px] px-3 py-2 mb-4">
                  <p className="text-[13px] text-[#2F3540] leading-[20px]">{scenario.target}</p>
                </div>
                <div>
                  <div className="text-[12px] text-[#9CA3AF] mb-2">体验目标解读</div>
                  <div className="space-y-2.5">
                    {scenario.interpretations.map((interp) => (
                      <div key={interp.keyword} className="flex items-start gap-2">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-[2px] bg-[#F3F0FF] text-[#7C5CFC] text-[12px] font-medium flex-shrink-0">
                          {interp.keyword}
                        </span>
                        <span className="text-[13px] text-[#6F7785] leading-[20px]">{interp.content}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* 装饰光晕 */}
                <div className="absolute -right-8 -bottom-8 w-24 h-24 bg-[#7C5CFC]/[0.04] rounded-full blur-3xl" />
                <div className="absolute -right-4 -top-4 w-16 h-16 bg-[#6C8FFF]/[0.03] rounded-full blur-2xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
