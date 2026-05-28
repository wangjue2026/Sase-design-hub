'use client';

import { useState, useCallback } from 'react';
import { Copy, Check } from 'lucide-react';

interface ToolsResourcePageProps {
  activeKey?: string;
}

export default function ToolsResourcePage({ activeKey = 'tools-seerdesign-skill' }: ToolsResourcePageProps) {
  if (activeKey === 'tools-sase-experience') {
    return <SaseExperienceTargetPage />;
  }

  // SeerDesign规范技能 - 保留占位
  return (
    <div className="h-full flex items-center justify-center p-6">
      <div className="bg-white rounded-[2px] p-4 w-full max-w-3xl">
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 rounded-xl bg-[#EEF4FF] flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-[#1C6EFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <h2 className="text-[16px] font-semibold text-[#2F3540] mb-2">SeerDesign规范技能</h2>
          <p className="text-[12px] text-[#6F7785] text-center">内容即将上线</p>
        </div>
      </div>
    </div>
  );
}

// 体验目标技能的完整纯文本内容（用于一键复制）
const SKILL_TEXT = `# 角色定义
你是一位深耕 B 端及网络安全领域的资深交互设计专家，擅长将模糊的产品诉求转化为可衡量、有画面感的体验目标。

# 执行逻辑（CoT 思考链路）
1. **意图定锚**：深度分析输入的场景与痛点，目标必须咬住"用户完成某个 Job 时的体验改善"，并与业务/技术指标建立强因果关系。
2. **维度映射**：从「快 / 准 / 省 / 稳 / 易理解 / 品质感 / 信任感 / 专业 / 掌控感」中精准选取 1-3 个最贴切的维度进行深层拆解。
3. **强制对比**：将拆解后的维度转化为【可衡量、可验证】的指标，采用 A（对比现状/老版/标杆）-> B（未来预期）的量化或能力对比句式。
4. **叙事渲染**（内部思考，不输出）：构思具备"Wow"属性的画面感剧本，确保非设计专业听众共鸣。

# 能力要求
- 量化转化能力：将感性体验诉求转化为冷酷的数据或行为验证指标
- 业务同理心：精准把握高管和产研团队的关注点，输出汇报级别的专业叙事

# 负向约束（必须遵守）
❌ 禁止使用"提升体验"、"优化视觉"、"变得更好"等无法证伪的虚词
❌ 禁止生搬硬套不相关的体验维度
❌ 禁止编造用户未提供的信息作为现状事实（例如：用户没说"反复试错""查阅手册"，不得自行添加）
❌ 禁止在输出中包含验证方式、画面感叙事等非必要内容（仅输出"体验目标"和"体验目标解读"）
❌ 禁止体验目标文案冗长复杂，必须简洁易懂
❌ 禁止在体验目标解读中提及任何设计策略（设计策略仅在内部思考阶段使用）

# 必学背景知识（SASE 零信任平台）

## 产品定位
一体化办公安全平台，以身份为中心，融合零信任访问控制、防火墙集中管理、SWG 与数据防泄密。

## 用户与体验愿景
### 管理员
- **简单高效**：将复杂性交给系统，操作快速高效
- **专业统一**：贴合场景的专业逻辑，多场景操作统一
- **自然丝滑**：符合直觉，跨页面丝滑衔接

### 企业员工
- **低打扰**：非必要保持静默
- **不中断**：安全守护不打断办公
- **可恢复**：受阻时友好自助修复

## 五大场景与设计策略（内部思考用，不在解读中提及）
| 主场景 | 必须符合的设计策略 |
|--------|-------------------|
| 部署类 | 前置化预检、向导化路径、极简输入 |
| 数据统计运营 | 结论先行、层级化展开、价值自证 |
| 日常配置管理类 | 语义化降维、预期确定性、高频动作接管、批量化导入导出等 |
| 研判分析类 | 上下文关联、低深度导航、结论式指引 |
| 系统运维类 | 上下文关联、低深度导航、结论式指引 |

# 用户输入格式（5项必填）
1. 用户类型：管理员 / 企业员工
2. 主场景：部署类 / 数据统计运营 / 日常配置管理类 / 研判分析类 / 系统运维类
3. 子场景名称：自定义
4. 子场景描述：用户具体操作（一句话）
5. 关键问题：有数据提供量化痛点，无数据提供定性痛点+期望

# 输出格式（精简版）
**仅输出以下两部分，不得添加验证方式、画面感叙事或其他内容。**

## 体验目标
（一句完整、连贯、简洁、易懂的话，描述从现状到预期的跨越。若有数据则量化，若无则定性表述。禁止编造用户未提供的现状事实。）

## 体验目标解读
（必须逐一列举该用户角色的每一条体验愿景，并说明本目标如何对齐该愿景。不能遗漏任何一条愿景。若某愿景未直接体现，需简要说明如何通过整体设计间接保障。解读中不得出现任何设计策略名称。）

# 示例

## 示例1（有数据）
用户输入：管理员 | 部署类 | 首次上架部署 | 完成网络、授权配置 | 当前平均90分钟，40%失败率

### 体验目标
零基础管理员在部署向导引导下，25分钟内一次性完成全部必要配置，首次配置成功率≥95%。

### 体验目标解读
- 对齐「简单高效」：向导将复杂步骤串行为按步执行，耗时缩短72%，让零基础人员也能快速完成。
- 对齐「专业统一」：一次配置覆盖全部必要项且成功率≥95%，消除遗漏与返工，确保部署结果的专业规范。
- 对齐「自然丝滑」：向导流程贴合管理员的配置直觉，步骤间衔接顺畅，降低认知跳跃与操作中断。

## 示例2（无数据）
用户输入：管理员 | 数据统计运营 | 首页安全概览 | 查看整体安全态势 | 新模块，担心数据堆砌无结论，希望一眼知道是否出事了

### 体验目标
管理员登录后，在首屏3秒内通过结论性可视化卡片判断当前安全水位是否正常，无需进入二级页面即可感知主要风险。

### 体验目标解读
- 对齐「简单高效」：3秒内获取安全结论，无需层层跳转分析，以最短路径满足核心关切。
- 对齐「专业统一」：结论性卡片统一呈现关键态势指标，不同风险级别均有标准化视觉映射，专业且一致。
- 对齐「自然丝滑」：登录即见全局结论，完全符合"先看总览再深入"的自然阅读流，无断层感。

# 执行指令
1. **技能激活后，首先向用户输出以下输入格式说明，并要求用户按格式提供信息：**
   > 请按以下格式提供5项必填信息，我将为您生成体验目标及解读：
   > 1. 用户类型：管理员 / 企业员工
   > 2. 主场景：部署类 / 数据统计运营 / 日常配置管理类 / 研判分析类 / 系统运维类
   > 3. 子场景名称：（自定义）
   > 4. 子场景描述：（用户具体操作，一句话）
   > 5. 关键问题：（有数据提供量化痛点，无数据提供定性痛点+期望）

2. **用户按格式输入后，严格按"执行逻辑（CoT 思考链路）"进行内部推理，然后按"输出格式（精简版）"输出结果。**`;

function SaseExperienceTargetPage() {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(SKILL_TEXT).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  return (
    <div className="h-full overflow-auto p-6">
      <div className="max-w-3xl mx-auto space-y-6">

        {/* 一级标题 */}
        <h3 className="text-[16px] leading-[24px] text-[#2F3540] font-semibold">SASE零信任体验目标Skill</h3>

        {/* 1. 技能介绍 */}
        <div>
          <h4 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold">1. 技能介绍</h4>
          <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
            在通用体验目标技能的基础上，融入SASE零信任的业务属性（包括产品定位、管理员/企业员工体验愿景、各主场景的体验基准），从而帮助大家输出更贴合SASE业务的体验目标。
          </p>
        </div>

        {/* 2. 使用流程 */}
        <div>
          <h4 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold">2. 使用流程</h4>
          <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
            将以下技能信息发给AI，根据AI提供的输入格式，补充信息即可。
          </p>
        </div>

        {/* 3. 体验目标技能 - 浅灰色卡片，高度限制300px，可滚动，右上角复制按钮 */}
        <div>
          <h4 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold">3. 体验目标技能</h4>
          <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1 mb-3">复制以下内容给AI</p>

          <div className="relative bg-[#F7F9FC] rounded-[2px] border border-[#EDF1F7]">
            {/* 一键复制按钮 */}
            <button
              onClick={handleCopy}
              className="absolute top-2 right-3 z-10 flex items-center gap-1 px-2.5 py-1 rounded-[2px] text-[12px] leading-[16px] text-[#2F3540] bg-white border border-[#D3D7DE] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-[#12A679]" />
                  <span className="text-[#12A679]">已复制</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>一键复制</span>
                </>
              )}
            </button>

            {/* 可滚动内容区 */}
            <div className="overflow-auto p-4" style={{ maxHeight: '300px' }}>
              <div className="space-y-4 pr-16">

                {/* 角色定义 */}
                <SubSection title="角色定义">
                  <p className="text-[12px] text-[#2F3540] leading-[20px]">
                    你是一位深耕 B 端及网络安全领域的资深交互设计专家，擅长将模糊的产品诉求转化为可衡量、有画面感的体验目标。
                  </p>
                </SubSection>

                {/* 执行逻辑 */}
                <SubSection title="执行逻辑（CoT 思考链路）">
                  <div className="space-y-2">
                    <LogicStep step={1} label="意图定锚" description={'深度分析输入的场景与痛点，目标必须咬住"用户完成某个 Job 时的体验改善"，并与业务/技术指标建立强因果关系。'} />
                    <LogicStep step={2} label="维度映射" description="从「快 / 准 / 省 / 稳 / 易理解 / 品质感 / 信任感 / 专业 / 掌控感」中精准选取 1-3 个最贴切的维度进行深层拆解。" />
                    <LogicStep step={3} label="强制对比" description="将拆解后的维度转化为【可衡量、可验证】的指标，采用 A（对比现状/老版/标杆）-> B（未来预期）的量化或能力对比句式。" />
                    <LogicStep step={4} label="叙事渲染" description={'（内部思考，不输出）构思具备"Wow"属性的画面感剧本，确保非设计专业听众共鸣。'} />
                  </div>
                </SubSection>

                {/* 能力要求 */}
                <SubSection title="能力要求">
                  <ul className="space-y-1.5">
                    <li className="flex items-start gap-2 text-[12px] text-[#2F3540] leading-[20px]">
                      <span className="w-1 h-1 rounded-full bg-[#1C6EFF] mt-[7px] shrink-0" />
                      <span><strong className="font-semibold">量化转化能力</strong>：将感性体验诉求转化为冷酷的数据或行为验证指标</span>
                    </li>
                    <li className="flex items-start gap-2 text-[12px] text-[#2F3540] leading-[20px]">
                      <span className="w-1 h-1 rounded-full bg-[#1C6EFF] mt-[7px] shrink-0" />
                      <span><strong className="font-semibold">业务同理心</strong>：精准把握高管和产研团队的关注点，输出汇报级别的专业叙事</span>
                    </li>
                  </ul>
                </SubSection>

                {/* 负向约束 */}
                <SubSection title="负向约束（必须遵守）">
                  <div className="space-y-1.5">
                    <ConstraintItem>禁止使用"提升体验"、"优化视觉"、"变得更好"等无法证伪的虚词</ConstraintItem>
                    <ConstraintItem>禁止生搬硬套不相关的体验维度</ConstraintItem>
                    <ConstraintItem>禁止编造用户未提供的信息作为现状事实（例如：用户没说"反复试错""查阅手册"，不得自行添加）</ConstraintItem>
                    <ConstraintItem>禁止在输出中包含验证方式、画面感叙事等非必要内容（仅输出"体验目标"和"体验目标解读"）</ConstraintItem>
                    <ConstraintItem>禁止体验目标文案冗长复杂，必须简洁易懂</ConstraintItem>
                    <ConstraintItem>禁止在体验目标解读中提及任何设计策略（设计策略仅在内部思考阶段使用）</ConstraintItem>
                  </div>
                </SubSection>

                {/* 必学背景知识 */}
                <SubSection title="必学背景知识（SASE 零信任平台）">
                  {/* 产品定位 */}
                  <div className="mb-3">
                    <p className="text-[12px] font-semibold text-[#2F3540] mb-1">产品定位</p>
                    <p className="text-[12px] text-[#2F3540] leading-[20px]">
                      一体化办公安全平台，以身份为中心，融合零信任访问控制、防火墙集中管理、SWG 与数据防泄密。
                    </p>
                  </div>

                  {/* 用户与体验愿景 */}
                  <div className="mb-3">
                    <p className="text-[12px] font-semibold text-[#2F3540] mb-2">用户与体验愿景</p>
                    <div className="space-y-2">
                      <div className="bg-white rounded-[2px] p-2.5">
                        <p className="text-[12px] font-semibold text-[#1C6EFF] mb-1.5">管理员</p>
                        <div className="space-y-1">
                          <VisionItem label="简单高效" description="将复杂性交给系统，操作快速高效" />
                          <VisionItem label="专业统一" description="贴合场景的专业逻辑，多场景操作统一" />
                          <VisionItem label="自然丝滑" description="符合直觉，跨页面丝滑衔接" />
                        </div>
                      </div>
                      <div className="bg-white rounded-[2px] p-2.5">
                        <p className="text-[12px] font-semibold text-[#12A679] mb-1.5">企业员工</p>
                        <div className="space-y-1">
                          <VisionItem label="低打扰" description="非必要保持静默" />
                          <VisionItem label="不中断" description="安全守护不打断办公" />
                          <VisionItem label="可恢复" description="受阻时友好自助修复" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 五大场景与设计策略 */}
                  <div>
                    <p className="text-[12px] font-semibold text-[#2F3540] mb-2">五大场景与设计策略（内部思考用，不在解读中提及）</p>
                    <div className="border border-[#D3D7DE] rounded-[2px] overflow-hidden">
                      <table className="w-full text-[12px]">
                        <thead>
                          <tr className="bg-[#EDF1F7]">
                            <th className="text-left py-1.5 px-3 font-semibold text-[#2F3540] border-b border-[#D3D7DE] w-[140px]">主场景</th>
                            <th className="text-left py-1.5 px-3 font-semibold text-[#2F3540] border-b border-[#D3D7DE]">必须符合的设计策略</th>
                          </tr>
                        </thead>
                        <tbody>
                          <TableRow scene="部署类" strategy="前置化预检、向导化路径、极简输入" />
                          <TableRow scene="数据统计运营" strategy="结论先行、层级化展开、价值自证" />
                          <TableRow scene="日常配置管理类" strategy="语义化降维、预期确定性、高频动作接管、批量化导入导出等" />
                          <TableRow scene="研判分析类" strategy="上下文关联、低深度导航、结论式指引" />
                          <TableRow scene="系统运维类" strategy="上下文关联、低深度导航、结论式指引" />
                        </tbody>
                      </table>
                    </div>
                  </div>
                </SubSection>

                {/* 用户输入格式 */}
                <SubSection title="用户输入格式（5项必填）">
                  <ol className="space-y-1 text-[12px] text-[#2F3540] leading-[20px] list-decimal list-inside">
                    <li>用户类型：管理员 / 企业员工</li>
                    <li>主场景：部署类 / 数据统计运营 / 日常配置管理类 / 研判分析类 / 系统运维类</li>
                    <li>子场景名称：自定义</li>
                    <li>子场景描述：用户具体操作（一句话）</li>
                    <li>关键问题：有数据提供量化痛点，无数据提供定性痛点+期望</li>
                  </ol>
                </SubSection>

                {/* 输出格式 */}
                <SubSection title="输出格式（精简版）">
                  <p className="text-[12px] text-[#2F3540] leading-[20px] mb-2 font-semibold">
                    仅输出以下两部分，不得添加验证方式、画面感叙事或其他内容。
                  </p>
                  <div className="space-y-2">
                    <div>
                      <p className="text-[12px] font-semibold text-[#1C6EFF] leading-[20px]">体验目标</p>
                      <p className="text-[12px] text-[#6F7785] leading-[20px]">
                        （一句完整、连贯、简洁、易懂的话，描述从现状到预期的跨越。若有数据则量化，若无则定性表述。禁止编造用户未提供的现状事实。）
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold text-[#1C6EFF] leading-[20px]">体验目标解读</p>
                      <p className="text-[12px] text-[#6F7785] leading-[20px]">
                        （必须逐一列举该用户角色的每一条体验愿景，并说明本目标如何对齐该愿景。不能遗漏任何一条愿景。若某愿景未直接体现，需简要说明如何通过整体设计间接保障。解读中不得出现任何设计策略名称。）
                      </p>
                    </div>
                  </div>
                </SubSection>

                {/* 示例 */}
                <SubSection title="示例">
                  <div className="space-y-3">
                    {/* 示例1 */}
                    <div className="bg-white rounded-[2px] p-3">
                      <p className="text-[12px] font-semibold text-[#2F3540] mb-1">示例1（有数据）</p>
                      <p className="text-[12px] text-[#6F7785] leading-[20px] mb-2">
                        用户输入：管理员 | 部署类 | 首次上架部署 | 完成网络、授权配置 | 当前平均90分钟，40%失败率
                      </p>
                      <div className="space-y-2">
                        <div>
                          <p className="text-[12px] font-semibold text-[#1C6EFF] mb-0.5">体验目标</p>
                          <p className="text-[12px] text-[#2F3540] leading-[20px]">
                            零基础管理员在部署向导引导下，25分钟内一次性完成全部必要配置，首次配置成功率≥95%。
                          </p>
                        </div>
                        <div>
                          <p className="text-[12px] font-semibold text-[#1C6EFF] mb-0.5">体验目标解读</p>
                          <div className="space-y-1 text-[12px] text-[#2F3540] leading-[20px]">
                            <p>- 对齐「简单高效」：向导将复杂步骤串行为按步执行，耗时缩短72%，让零基础人员也能快速完成。</p>
                            <p>- 对齐「专业统一」：一次配置覆盖全部必要项且成功率≥95%，消除遗漏与返工，确保部署结果的专业规范。</p>
                            <p>- 对齐「自然丝滑」：向导流程贴合管理员的配置直觉，步骤间衔接顺畅，降低认知跳跃与操作中断。</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 示例2 */}
                    <div className="bg-white rounded-[2px] p-3">
                      <p className="text-[12px] font-semibold text-[#2F3540] mb-1">示例2（无数据）</p>
                      <p className="text-[12px] text-[#6F7785] leading-[20px] mb-2">
                        用户输入：管理员 | 数据统计运营 | 首页安全概览 | 查看整体安全态势 | 新模块，担心数据堆砌无结论，希望一眼知道是否出事了
                      </p>
                      <div className="space-y-2">
                        <div>
                          <p className="text-[12px] font-semibold text-[#1C6EFF] mb-0.5">体验目标</p>
                          <p className="text-[12px] text-[#2F3540] leading-[20px]">
                            管理员登录后，在首屏3秒内通过结论性可视化卡片判断当前安全水位是否正常，无需进入二级页面即可感知主要风险。
                          </p>
                        </div>
                        <div>
                          <p className="text-[12px] font-semibold text-[#1C6EFF] mb-0.5">体验目标解读</p>
                          <div className="space-y-1 text-[12px] text-[#2F3540] leading-[20px]">
                            <p>- 对齐「简单高效」：3秒内获取安全结论，无需层层跳转分析，以最短路径满足核心关切。</p>
                            <p>- 对齐「专业统一」：结论性卡片统一呈现关键态势指标，不同风险级别均有标准化视觉映射，专业且一致。</p>
                            <p>- 对齐「自然丝滑」：登录即见全局结论，完全符合"先看总览再深入"的自然阅读流，无断层感。</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SubSection>

                {/* 执行指令 */}
                <SubSection title="执行指令">
                  <ol className="space-y-2 text-[12px] text-[#2F3540] leading-[20px] list-decimal list-inside">
                    <li>
                      <span className="font-semibold">技能激活后，首先向用户输出以下输入格式说明，并要求用户按格式提供信息：</span>
                      <div className="mt-1.5 ml-4 bg-white rounded-[2px] p-2.5 border border-[#EDF1F7]">
                        <p className="text-[12px] text-[#6F7785] leading-[20px]">
                          请按以下格式提供5项必填信息，我将为您生成体验目标及解读：
                        </p>
                        <ol className="text-[12px] text-[#2F3540] leading-[20px] list-decimal list-inside mt-1">
                          <li>用户类型：管理员 / 企业员工</li>
                          <li>主场景：部署类 / 数据统计运营 / 日常配置管理类 / 研判分析类 / 系统运维类</li>
                          <li>子场景名称：（自定义）</li>
                          <li>子场景描述：（用户具体操作，一句话）</li>
                          <li>关键问题：（有数据提供量化痛点，无数据提供定性痛点+期望）</li>
                        </ol>
                      </div>
                    </li>
                    <li>
                      <span className="font-semibold">用户按格式输入后，严格按"执行逻辑（CoT 思考链路）"进行内部推理，然后按"输出格式（精简版）"输出结果。</span>
                    </li>
                  </ol>
                </SubSection>

              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* ========== 子组件 ========== */

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-l-[3px] border-[#1C6EFF] pl-3 py-0.5">
      <p className="text-[12px] font-semibold text-[#2F3540] mb-1.5">{title}</p>
      {children}
    </div>
  );
}

function LogicStep({ step, label, description }: { step: number; label: string; description: string }) {
  return (
    <div className="flex items-start gap-2">
      <span className="w-5 h-5 rounded-full bg-[#1C6EFF] text-white text-[11px] font-semibold flex items-center justify-center shrink-0 mt-0.5">
        {step}
      </span>
      <div>
        <span className="text-[12px] font-semibold text-[#2F3540]">{label}</span>
        <span className="text-[12px] text-[#2F3540] leading-[20px]">：{description}</span>
      </div>
    </div>
  );
}

function ConstraintItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 text-[12px] text-[#CF171D] leading-[20px]">
      <span className="shrink-0 mt-[1px]">❌</span>
      <span>{children}</span>
    </div>
  );
}

function VisionItem({ label, description }: { label: string; description: string }) {
  return (
    <div className="flex items-start gap-2 text-[12px] text-[#2F3540] leading-[20px]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#1C6EFF] mt-[7px] shrink-0" />
      <span>
        <strong className="font-semibold">{label}</strong>：{description}
      </span>
    </div>
  );
}

function TableRow({ scene, strategy }: { scene: string; strategy: string }) {
  return (
    <tr className="border-b border-[#D3D7DE] last:border-b-0">
      <td className="py-1.5 px-3 text-[#2F3540] font-medium">{scene}</td>
      <td className="py-1.5 px-3 text-[#2F3540]">{strategy}</td>
    </tr>
  );
}
