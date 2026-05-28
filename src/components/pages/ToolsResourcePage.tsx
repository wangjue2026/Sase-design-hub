'use client';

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

function SaseExperienceTargetPage() {
  return (
    <div className="h-full overflow-auto p-6">
      <div className="max-w-3xl mx-auto space-y-5">

        {/* 页面标题 */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-[2px] bg-[#1C6EFF] flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <h1 className="text-[16px] font-semibold text-[#2F3540]">SASE零信任体验目标Skill</h1>
        </div>

        {/* 一、技能介绍 */}
        <SectionCard
          index="一"
          title="技能介绍"
        >
          <p className="text-[12px] text-[#2F3540] leading-[20px]">
            在通用体验目标技能的基础上，融入SASE零信任的业务属性（包括产品定位、管理员/企业员工体验愿景、各主场景的体验基准），从而帮助大家输出更贴合SASE业务的体验目标。
          </p>
        </SectionCard>

        {/* 二、使用流程 */}
        <SectionCard
          index="二"
          title="使用流程"
        >
          <p className="text-[12px] text-[#2F3540] leading-[20px]">
            将以下技能信息发给AI，根据AI提供的输入格式，补充信息即可。
          </p>
        </SectionCard>

        {/* 三、体验目标技能 */}
        <SectionCard
          index="三"
          title="体验目标技能"
          subtitle="复制以下内容给AI"
        >
          <div className="space-y-4">
            {/* 角色定义 */}
            <SubSection title="角色定义">
              <p className="text-[12px] text-[#2F3540] leading-[20px]">
                你是一位深耕 B 端及网络安全领域的资深交互设计专家，擅长将模糊的产品诉求转化为可衡量、有画面感的体验目标。
              </p>
            </SubSection>

            {/* 执行逻辑 */}
            <SubSection title="执行逻辑（CoT 思考链路）">
              <div className="space-y-2">
                <LogicStep step={1} label="意图定锚" description={'深度分析输入的场景与痛点，目标必须咬住\u201c用户完成某个 Job 时的体验改善\u201d，并与业务/技术指标建立强因果关系。'} />
                <LogicStep step={2} label="维度映射" description="从「快 / 准 / 省 / 稳 / 易理解 / 品质感 / 信任感 / 专业 / 掌控感」中精准选取 1-3 个最贴切的维度进行深层拆解。" />
                <LogicStep step={3} label="强制对比" description="将拆解后的维度转化为【可衡量、可验证】的指标，采用 A（对比现状/老版/标杆）→ B（未来预期）的量化或能力对比句式。" />
                <LogicStep step={4} label="叙事渲染" description={'（内部思考，不输出）构思具备\u201cWow\u201d属性的画面感剧本，确保非设计专业听众共鸣。'} />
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
                <div className="space-y-3">
                  {/* 管理员 */}
                  <div className="bg-[#F7F9FC] rounded-[2px] p-3">
                    <p className="text-[12px] font-semibold text-[#1C6EFF] mb-2">管理员</p>
                    <div className="space-y-1.5">
                      <VisionItem label="简单高效" description="将复杂性交给系统，操作快速高效" />
                      <VisionItem label="专业统一" description="贴合场景的专业逻辑，多场景操作统一" />
                      <VisionItem label="自然丝滑" description="符合直觉，跨页面丝滑衔接" />
                    </div>
                  </div>
                  {/* 企业员工 */}
                  <div className="bg-[#F7F9FC] rounded-[2px] p-3">
                    <p className="text-[12px] font-semibold text-[#12A679] mb-2">企业员工</p>
                    <div className="space-y-1.5">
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
                      <tr className="bg-[#F7F9FC]">
                        <th className="text-left py-2 px-3 font-semibold text-[#2F3540] border-b border-[#D3D7DE] w-[120px]">主场景</th>
                        <th className="text-left py-2 px-3 font-semibold text-[#2F3540] border-b border-[#D3D7DE]">必须符合的设计策略</th>
                      </tr>
                    </thead>
                    <tbody>
                      <TableRow scene="部署类" strategy="前置化预检、向导化路径、极简输入" />
                      <TableRow scene="策略配置" strategy="所见即所得、默认安全、批量高效" />
                      <TableRow scene="运维排障" strategy="快速定位、根因可溯、一键修复" />
                      <TableRow scene="安全运营" strategy="结论先行、层级化展开、价值自证" />
                      <TableRow scene="接入认证" strategy="无感接入、场景化引导、自助排障" />
                    </tbody>
                  </table>
                </div>
              </div>
            </SubSection>
          </div>
        </SectionCard>

      </div>
    </div>
  );
}

/* ========== 子组件 ========== */

function SectionCard({ index, title, subtitle, children }: {
  index: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-[2px] border border-[#D3D7DE] p-4">
      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-[14px] font-semibold text-[#1C6EFF]">{index}、</span>
        <h2 className="text-[14px] font-semibold text-[#2F3540]">{title}</h2>
        {subtitle && (
          <span className="text-[12px] text-[#6F7785]">（{subtitle}）</span>
        )}
      </div>
      {children}
    </div>
  );
}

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
      <svg className="w-3.5 h-3.5 shrink-0 mt-[3px] text-[#CF171D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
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
      <td className="py-2 px-3 text-[#2F3540] font-medium">{scene}</td>
      <td className="py-2 px-3 text-[#2F3540]">{strategy}</td>
    </tr>
  );
}
