import { NextRequest, NextResponse } from "next/server";

// 场景映射：根据用户输入的自然语言匹配预设场景
const SCENARIO_MAP: Record<string, Array<{
  fieldKey: string;
  fieldLabel: string;
  fieldType: string;
  operator: string;
  value: string;
  options?: string[];
}>> = {
  "爆破攻击场景": [
    {
      fieldKey: "terminalAnalysis",
      fieldLabel: "终端分析",
      fieldType: "select",
      operator: "in",
      value: "首次登录终端",
      options: ["首次登录终端", "常用终端", "非受控终端", "测试设备", "访客设备"],
    },
    {
      fieldKey: "locationAnalysis",
      fieldLabel: "登录归属地分析",
      fieldType: "select",
      operator: "in",
      value: "首次登录地点",
      options: ["首次登录地点", "常用地点", "异地", "境外"],
    },
    {
      fieldKey: "subType",
      fieldLabel: "操作子类型",
      fieldType: "select",
      operator: "in",
      value: "首次认证爆破",
      options: ["首次认证爆破", "持续认证爆破", "访问蜜罐", "登录", "文件下载", "文件上传", "文件删除", "远程登录", "策略修改"],
    },
    {
      fieldKey: "result",
      fieldLabel: "结果",
      fieldType: "select",
      operator: "in",
      value: "成功",
      options: ["成功", "失败", "部分成功", "已阻断"],
    },
  ],
  "终端失陷场景": [
    {
      fieldKey: "terminalAnalysis",
      fieldLabel: "终端分析",
      fieldType: "select",
      operator: "in",
      value: "常用终端",
      options: ["首次登录终端", "常用终端", "非受控终端", "测试设备", "访客设备"],
    },
    {
      fieldKey: "locationAnalysis",
      fieldLabel: "登录归属地分析",
      fieldType: "select",
      operator: "in",
      value: "常用地点",
      options: ["首次登录地点", "常用地点", "异地", "境外"],
    },
    {
      fieldKey: "subType",
      fieldLabel: "操作子类型",
      fieldType: "select",
      operator: "in",
      value: "访问蜜罐",
      options: ["首次认证爆破", "持续认证爆破", "访问蜜罐", "登录", "文件下载", "文件上传", "文件删除", "远程登录", "策略修改"],
    },
  ],
  "账号失陷场景": [
    {
      fieldKey: "terminalAnalysis",
      fieldLabel: "终端分析",
      fieldType: "select",
      operator: "in",
      value: "首次登录终端",
      options: ["首次登录终端", "常用终端", "非受控终端", "测试设备", "访客设备"],
    },
    {
      fieldKey: "locationAnalysis",
      fieldLabel: "登录归属地分析",
      fieldType: "select",
      operator: "in",
      value: "首次登录地点",
      options: ["首次登录地点", "常用地点", "异地", "境外"],
    },
  ],
  "出差场景": [
    {
      fieldKey: "terminalAnalysis",
      fieldLabel: "终端分析",
      fieldType: "select",
      operator: "in",
      value: "常用终端",
      options: ["首次登录终端", "常用终端", "非受控终端", "测试设备", "访客设备"],
    },
    {
      fieldKey: "locationAnalysis",
      fieldLabel: "登录归属地分析",
      fieldType: "select",
      operator: "in",
      value: "首次登录地点",
      options: ["首次登录地点", "常用地点", "异地", "境外"],
    },
    {
      fieldKey: "subType",
      fieldLabel: "操作子类型",
      fieldType: "select",
      operator: "in",
      value: "登录",
      options: ["首次认证爆破", "持续认证爆破", "访问蜜罐", "登录", "文件下载", "文件上传", "文件删除", "远程登录", "策略修改"],
    },
    {
      fieldKey: "result",
      fieldLabel: "结果",
      fieldType: "select",
      operator: "in",
      value: "成功",
      options: ["成功", "失败", "部分成功", "已阻断"],
    },
  ],
};

// 关键词匹配规则
const KEYWORD_RULES: Array<{
  keywords: string[];
  scenario: string;
}> = [
  { keywords: ["爆破", "爆破攻击"], scenario: "爆破攻击场景" },
  { keywords: ["终端失陷", "蜜罐"], scenario: "终端失陷场景" },
  { keywords: ["账号失陷", "正常登录上线"], scenario: "账号失陷场景" },
  { keywords: ["出差"], scenario: "出差场景" },
];

function matchScenario(query: string): string | null {
  // 1. 精确匹配场景名称
  for (const scenarioKey of Object.keys(SCENARIO_MAP)) {
    if (query.includes(scenarioKey)) {
      return scenarioKey;
    }
  }

  // 2. 关键词匹配
  for (const rule of KEYWORD_RULES) {
    if (rule.keywords.some((kw) => query.includes(kw))) {
      return rule.scenario;
    }
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    if (!query || typeof query !== "string" || query.trim() === "") {
      return NextResponse.json(
        { error: "请输入查询语句" },
        { status: 400 }
      );
    }

    const scenarioKey = matchScenario(query.trim());

    if (!scenarioKey) {
      return NextResponse.json({
        conditions: [],
        message: "未匹配到已知场景，请尝试更具体的描述",
      });
    }

    const conditions = SCENARIO_MAP[scenarioKey];

    return NextResponse.json({ conditions, scenario: scenarioKey });
  } catch (error) {
    console.error("[AI Search API Error]", error);
    return NextResponse.json(
      { error: "AI搜索服务异常，请稍后重试" },
      { status: 500 }
    );
  }
}
