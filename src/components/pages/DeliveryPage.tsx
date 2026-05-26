'use client';

import { Rocket, CheckCircle2, Target, FileCheck, ShieldCheck, Layers, PackagePlus } from 'lucide-react';

// 设计策略数据
const designStrategies = [
  {
    title: '前置化预检',
    icon: FileCheck,
    description: '在用户发起上架流程前，主动呈现准入条件与必填项清单，避免因信息缺失导致反复驳回。通过预检机制减少无效提交，提升首次通过率。',
  },
  {
    title: '流程可视化',
    icon: Layers,
    description: '完整展示上架流程的每个阶段与当前进度，让用户始终清楚"我在哪里、接下来做什么"。减少用户因流程不透明产生的焦虑和等待感。',
  },
  {
    title: '异常即反馈',
    icon: ShieldCheck,
    description: '任何审核驳回、配置异常、发布失败等状况，第一时间以明确原因和可操作建议告知用户，而非静默等待。让用户能快速定位问题并采取行动。',
  },
];

// 典型子场景体验目标
const scenarioTargets = [
  {
    label: '首次上架部署',
    icon: Rocket,
    target: '管理员在单一部署向导内，跟随每步内嵌的情境化说明即可独立完成全部基础配置，无需离开界面查阅帮助文档，一次交付即就绪。',
    interpretations: [
      {
        keyword: '简单高效',
        desc: '随步骤出现的即时说明替代了从帮助文档中自学，将配置学习成本降至零，新手也能快速且独立地完成交付。',
      },
      {
        keyword: '专业统一',
        desc: '向导保障网络、授权、集群、分析中心对接等全部上线必配项按序完整覆盖，避免人工跳页导致的遗漏，确保初次部署即符合规范。',
      },
      {
        keyword: '自然丝滑',
        desc: '情境化指引与当前步骤内容严密对应，管理员的注意力始终聚焦于眼前任务，配置过程连贯无断点，直觉顺畅。',
      },
    ],
  },
  {
    label: '增购部署',
    icon: PackagePlus,
    target: '管理员导入增购授权后，系统立即呈现针对该增购模块的专属配置引导，无需从菜单中自行寻找入口或猜测步骤，即可依序完成部署。',
    interpretations: [
      {
        keyword: '简单高效',
        desc: '导入授权即刻触发下一步引导，消除"去哪配、配什么"的寻路与决策成本，以最短路径完成增购模块上线。',
      },
      {
        keyword: '专业统一',
        desc: '增购配置的引导逻辑与平台一贯的部署体验保持一致，管理员的已有认知可复用，不同扩容场景下的操作方式统一且专业。',
      },
      {
        keyword: '自然丝滑',
        desc: '从导入到配置完成的路径无缝衔接，符合"先触发、后引导"的操作直觉，流程自然连贯，无认知断点。',
      },
    ],
  },
];

export default function DeliveryPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto p-3">
          <div className="max-w-[1120px] mx-auto rounded-[2px] overflow-hidden">
            <div className="space-y-8">
              {/* 01. 标题栏 */}
              <div className="relative overflow-hidden bg-gradient-to-r from-[#D6E8FF] to-[#EEF6FF] rounded-[2px] px-5 py-4 flex items-center gap-3">
                {/* 装饰元素 */}
                <div className="absolute right-[-20px] top-[-20px] w-[120px] h-[120px] rounded-full bg-[#1C6EFF]/[0.06] blur-[40px]" />
                <div className="absolute right-[40px] bottom-[-30px] w-[80px] h-[80px] rounded-full bg-[#4F46E5]/[0.05] blur-[30px]" />
                <div className="w-10 h-10 rounded-lg bg-[#1C6EFF] flex items-center justify-center shrink-0">
                  <Rocket className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-[18px] font-semibold text-[#1A1A1A]">01. 交付上架</h2>
                  <p className="text-[13px] text-[#4D4D4D] mt-0.5">Initial deployment and configuration</p>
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
                        className="relative overflow-hidden rounded-[2px] bg-gradient-to-br from-white to-[#F8FAFF] border border-[#E8EBF0]"
                      >
                        {/* 左侧渐变装饰条 */}
                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#1C6EFF] to-[#6C8FFF]" />
                        {/* 右下角装饰光晕 */}
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-[#1C6EFF]/[0.04] blur-[20px]" />
                        <div className="relative pl-4 pr-4 py-5">
                          <div className="flex items-center gap-2 mb-3">
                            <div className="w-7 h-7 rounded-md bg-[#EEF4FF] flex items-center justify-center">
                              <Icon className="w-4 h-4 text-[#1C6EFF]" />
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
                        className="relative overflow-hidden rounded-[2px] bg-gradient-to-br from-white to-[#F8FAFF] border border-[#E8EBF0]"
                      >
                        {/* 左侧渐变装饰条 */}
                        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#1C6EFF] to-[#6C8FFF]" />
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
