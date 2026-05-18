import { NextRequest, NextResponse } from "next/server";
import { LLMClient, Config, HeaderUtils } from "coze-coding-dev-sdk";

const ALL_FIELDS = [
  { key: "user", label: "用户名", fieldKey: "actor.name", type: "input" },
  { key: "displayName", label: "显示名称", fieldKey: "actor.displayName", type: "input" },
  { key: "organization", label: "组织架构路径", fieldKey: "actor.groupPath", type: "input" },
  { key: "userDirectory", label: "用户目录", fieldKey: "actor.domain", type: "select", options: ["本地用户目录", "企业微信", "钉钉"] },
  { key: "authServer", label: "认证服务器", fieldKey: "actor.loginDomain", type: "select", options: ["AD域服务器", "LDAP认证", "OAuth2.0"] },
  { key: "terminalName", label: "终端名称", fieldKey: "src.dvc.hostname", type: "input" },
  { key: "macAddress", label: "MAC地址", fieldKey: "src.dvc.mac", type: "input" },
  { key: "terminalId", label: "终端标识", fieldKey: "src.dvc.id", type: "input" },
  { key: "terminalAnalysis", label: "终端标签", fieldKey: "src.dvc.tags", type: "select", options: ["受控终端", "非受控终端", "测试设备", "访客设备"] },
  { key: "clientIp", label: "源IP地址", fieldKey: "src.ip", type: "input" },
  { key: "ipAnalysis", label: "IP标签", fieldKey: "src.ipTags", type: "select", options: ["内网IP", "办公网IP", "VPN用户", "离职员工"] },
  { key: "ipLocation", label: "IP归属地", fieldKey: "src.geo._addr", type: "input" },
  { key: "ipCountry", label: "国家/地区", fieldKey: "src.geo.country", type: "select", options: ["中国大陆", "中国香港", "美国", "新加坡", "日本"] },
  { key: "ipCity", label: "城市位置", fieldKey: "src.geo.city", type: "select", options: ["深圳", "北京", "上海", "广州", "杭州"] },
  { key: "mainType", label: "主操作类型", fieldKey: "event.mainType", type: "select", options: ["文件操作", "系统登录", "配置变更", "网络访问"] },
  { key: "subType", label: "子操作类型", fieldKey: "event.subType", type: "select", options: ["文件下载", "文件上传", "文件删除", "远程登录", "策略修改"] },
  { key: "targetType", label: "目标对象类型", fieldKey: "target.type", type: "input" },
  { key: "targetName", label: "目标对象名称", fieldKey: "target.name", type: "input" },
  { key: "targetId", label: "目标对象ID", fieldKey: "target.id", type: "input" },
  { key: "riskLevel", label: "风险等级", fieldKey: "security.riskLevel", type: "select", options: ["严重", "高危", "中危", "低危", "提示"] },
  { key: "isRisk", label: "安全标记", fieldKey: "_isRisk", type: "select", options: ["是", "否"] },
  { key: "result", label: "操作结果", fieldKey: "event.result", type: "select", options: ["成功", "失败", "部分成功", "已阻断"] },
  { key: "aclName", label: "策略名称", fieldKey: "acl.name", type: "input" },
  { key: "aclCode", label: "策略编号", fieldKey: "acl.code", type: "input" },
  { key: "eventId", label: "日志编号", fieldKey: "event.id", type: "input" },
  { key: "sessionId", label: "会话追踪ID", fieldKey: "actor.sTraceId", type: "input" },
  { key: "dataSource", label: "数据来源", fieldKey: "vendor._datasource", type: "select", options: ["防火墙", "VPN网关", "身份认证", "终端管理", "应用代理"] },
];

const SYSTEM_PROMPT = `你是一个零信任安全审计系统的智能搜索助手。用户会用自然语言描述他们的查询需求，你需要将其解析为结构化的筛选条件。

可用的筛选字段如下：
${ALL_FIELDS.map((f) => `- key: "${f.key}", 标签: "${f.label}", 类型: ${f.type}${f.options ? `, 可选值: [${f.options.map((o) => `"${o}"`).join(", ")}]` : ""}`).join("\n")}

运算符选项：=（等于）、!=（不等于）、in（包含）、not in（不包含）、is null（为空）、is not null（不为空）

请严格按照以下JSON格式返回结果，不要包含任何其他文字：
{
  "conditions": [
    {
      "fieldKey": "字段的key值",
      "operator": "运算符",
      "value": "筛选值"
    }
  ]
}

注意事项：
1. fieldKey 必须是上面列出的可用字段之一
2. 对于 select 类型的字段，value 必须是该字段的可选值之一
3. 如果用户的描述无法匹配到具体字段，可以跳过
4. 运算符选择要合理，例如精确匹配用"="，包含关系用"in"
5. 只返回JSON，不要有其他说明文字`;

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    if (!query || typeof query !== "string" || query.trim() === "") {
      return NextResponse.json(
        { error: "请输入查询语句" },
        { status: 400 }
      );
    }

    const customHeaders = HeaderUtils.extractForwardHeaders(request.headers);
    const config = new Config();
    const client = new LLMClient(config, customHeaders);

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: query.trim() },
    ];

    const response = await client.invoke(messages, {
      model: "doubao-seed-2-0-lite-260215",
      temperature: 0.2,
    });

    // 解析LLM返回的JSON
    let parsed;
    try {
      // 尝试提取JSON内容（可能被markdown代码块包裹）
      const content = response.content.trim();
      const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/);
      const jsonStr = jsonMatch ? jsonMatch[1].trim() : content;
      parsed = JSON.parse(jsonStr);
    } catch {
      return NextResponse.json(
        { error: "AI解析失败，请换一种描述方式" },
        { status: 500 }
      );
    }

    // 验证并映射返回的条件
    const conditions = (parsed.conditions || []).filter(
      (cond: { fieldKey?: string; operator?: string; value?: string }) => {
        const field = ALL_FIELDS.find((f) => f.key === cond.fieldKey);
        if (!field) return false;
        // 对select类型字段验证value是否在选项中
        if (field.type === "select" && field.options) {
          if (cond.value && !field.options.includes(cond.value)) {
            return false;
          }
        }
        return true;
      }
    );

    // 附加字段标签信息
    const enrichedConditions = conditions.map(
      (cond: { fieldKey: string; operator: string; value: string }) => {
        const field = ALL_FIELDS.find((f) => f.key === cond.fieldKey)!;
        return {
          fieldKey: cond.fieldKey,
          fieldLabel: field.label,
          fieldType: field.type,
          operator: cond.operator,
          value: cond.value,
          options: field.options,
        };
      }
    );

    return NextResponse.json({ conditions: enrichedConditions });
  } catch (error) {
    console.error("[AI Search API Error]", error);
    return NextResponse.json(
      { error: "AI搜索服务异常，请稍后重试" },
      { status: 500 }
    );
  }
}
