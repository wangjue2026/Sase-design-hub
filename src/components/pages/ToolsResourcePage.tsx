'use client';

import { useState, useRef } from 'react';
import { BookOpen, Lightbulb, AlertTriangle, GraduationCap, Copy, Check } from 'lucide-react';

/* ========== 体验目标技能完整文本 ========== */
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

export default function ToolsResourcePage() {
  const [copied, setCopied] = useState(false);
  const textRef = useRef<HTMLPreElement>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SKILL_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SKILL_TEXT;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col h-full relative">
      {/* 固定渐变背景 */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F5F7FB] via-[#F8F9FC] via-40% to-[#FAFBFD]" />
        <div className="absolute inset-0 bg-gradient-to-tl from-[#F3F1F9]/40 via-transparent to-[#F0F4FD]/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(28,110,255,0.03)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(124,58,237,0.02)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_80%,rgba(5,150,105,0.02)_0%,transparent_50%)]" />

        {/* 装饰光晕 */}
        <div className="absolute top-[-15%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#1C6EFF]/[0.04] blur-[120px]" />
        <div className="absolute top-[5%] right-[-12%] w-[500px] h-[500px] rounded-full bg-[#7C3AED]/[0.03] blur-[100px]" />
        <div className="absolute bottom-[-5%] left-[25%] w-[450px] h-[450px] rounded-full bg-[#059669]/[0.02] blur-[110px]" />

        {/* 点阵背景 */}
        <div className="absolute inset-0 opacity-[0.10]" style={{ backgroundImage: 'radial-gradient(circle, #1C6EFF 0.6px, transparent 0.6px)', backgroundSize: '28px 28px' }} />

        {/* 装饰 SVG */}
        <svg className="absolute top-[5%] left-[2%] w-48 h-48 opacity-[0.10]" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="95" stroke="#1C6EFF" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="72" stroke="#1C6EFF" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="49" stroke="#1C6EFF" strokeWidth="0.8" />
          <circle cx="100" cy="100" r="8" fill="#1C6EFF" fillOpacity="0.3" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="#1C6EFF" strokeWidth="0.5" />
          <line x1="0" y1="100" x2="200" y2="100" stroke="#1C6EFF" strokeWidth="0.5" />
        </svg>

        <svg className="absolute top-[3%] right-[3%] w-44 h-44 opacity-[0.10]" viewBox="0 0 180 180" fill="none">
          <polygon points="90,10 155,47 155,122 90,160 25,122 25,47" stroke="#7C3AED" strokeWidth="0.8" />
          <polygon points="90,35 130,55 130,105 90,125 50,105 50,55" stroke="#7C3AED" strokeWidth="0.8" />
          <circle cx="90" cy="10" r="3" fill="#7C3AED" fillOpacity="0.3" />
          <circle cx="155" cy="47" r="3" fill="#7C3AED" fillOpacity="0.3" />
        </svg>
      </div>

      <div className="flex-1 overflow-auto p-3 relative z-10">
        <div className="max-w-[1120px] mx-auto rounded-[2px] overflow-hidden">
          <div className="space-y-6">
            {/* 标题栏 */}
            <div className="relative overflow-hidden bg-white/80 backdrop-blur-sm rounded-[2px] px-5 py-4 flex items-center gap-3">
              <div className="absolute right-[-20px] top-[-20px] w-[120px] h-[120px] rounded-full bg-[#1C6EFF]/[0.03] blur-[40px]" />
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-[#1C6EFF] to-[#4FA1FF]/50 rounded-l-[2px]" />
              <div className="w-9 h-9 rounded-lg bg-[#1C6EFF]/[0.08] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-[#1C6EFF]" />
              </div>
              <div>
                <h2 className="text-[18px] font-semibold text-[#1A1A1A]">SASE零信任体验目标</h2>
                <p className="text-[13px] text-[#4D4D4D] mt-0.5">Experience objective skill for SASE zero-trust platform</p>
              </div>
            </div>

            {/* 1. 技能介绍 */}
            <div className="relative overflow-hidden rounded-[2px] bg-white border border-[#E8EBF0]">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-[#1C6EFF]/[0.04] blur-[20px]" />
              <div className="relative px-5 py-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-md bg-[#EEF4FF] flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-[#1C6EFF]" />
                  </div>
                  <h3 className="text-[14px] font-semibold text-[#2F3540]">1. 技能介绍</h3>
                </div>
                <p className="text-[13px] text-[#4D4D4D] leading-[22px]">
                  在通用体验目标技能的基础上，融入SASE零信任的业务属性（包括产品定位、管理员/企业员工体验愿景、各主场景的体验基准），从而帮助大家输出更贴合SASE业务的体验目标。
                </p>
              </div>
            </div>

            {/* 2. 使用流程 */}
            <div className="relative overflow-hidden rounded-[2px] bg-white border border-[#E8EBF0]">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-[#059669]/[0.04] blur-[20px]" />
              <div className="relative px-5 py-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-7 h-7 rounded-md bg-[#ECFDF5] flex items-center justify-center">
                    <Lightbulb className="w-4 h-4 text-[#059669]" />
                  </div>
                  <h3 className="text-[14px] font-semibold text-[#2F3540]">2. 使用流程</h3>
                </div>
                <p className="text-[13px] text-[#4D4D4D] leading-[22px]">
                  将以下技能信息发给AI，根据AI提供的输入格式，补充信息即可。
                </p>
              </div>
            </div>

            {/* 3. 体验目标技能 */}
            <div className="relative overflow-hidden rounded-[2px] bg-white border border-[#E8EBF0]">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-[#7C3AED]/[0.04] blur-[20px]" />
              <div className="relative px-5 py-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-md bg-[#F3F0FF] flex items-center justify-center">
                      <AlertTriangle className="w-4 h-4 text-[#7C3AED]" />
                    </div>
                    <h3 className="text-[14px] font-semibold text-[#2F3540]">3. 体验目标技能</h3>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 px-3 py-1 text-[12px] font-medium rounded-[2px] border border-[#D3D7DE] bg-white text-[#2F3540] hover:bg-[#EDF1F7] active:bg-[#D3D7DE] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-[#12A679]" />
                        <span className="text-[#12A679]">已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        一键复制
                      </>
                    )}
                  </button>
                </div>

                {/* 技能文本框 */}
                <div className="relative bg-[#F7F9FC] rounded-[2px] border border-[#EDF1F7] max-h-[300px] overflow-auto">

                  {/* 纯文本展示 */}
                  <pre
                    ref={textRef}
                    className="text-[12px] text-[#2F3540] leading-[20px] whitespace-pre-wrap break-words font-[family-name:pingfang_SC,helvetica_neue,arial,sans-serif] p-4 pt-2"
                  >
{SKILL_TEXT}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
