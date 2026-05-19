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

// 判断是否为中文人名（包含2-4个中文字符，可能混入少量英文名部分）
function isChineseName(text: string): boolean {
  // 匹配2个及以上连续中文字符
  const chineseMatch = text.match(/[\u4e00-\u9fa5]{2,}/);
  if (!chineseMatch) return false;
  // 中文部分占主体
  const chineseChars = text.match(/[\u4e00-\u9fa5]/g) || [];
  return chineseChars.length >= 2 && chineseChars.length >= text.replace(/\s/g, "").length * 0.5;
}

// 判断是否为用户名格式（纯数字工号、英文账号）
function isUsernameFormat(text: string): boolean {
  const trimmed = text.trim();
  // 纯数字（工号）
  if (/^\d{3,}$/.test(trimmed)) return true;
  // 英文+数字+下划线+点 组合（如admin、user01、zhang.san）
  if (/^[a-zA-Z][a-zA-Z0-9_.]{1,}$/.test(trimmed)) return true;
  return false;
}

// 提取用户名/显示名称
function extractUserIdentifier(query: string): { fieldKey: string; fieldLabel: string; value: string } | null {
  // 移除"的行为"、"行为"等后缀
  const cleaned = query.replace(/的?行为$/g, "").trim();
  if (!cleaned || cleaned === query.replace(/的?行为$/g, "").trim() === "") return null;

  const text = cleaned;

  // 如果是"xxx的行为"格式，不做筛选关联
  if (/的行为$/.test(query)) return null;

  // 中文人名 → 显示名称
  if (isChineseName(text)) {
    return {
      fieldKey: "displayName",
      fieldLabel: "显示名称",
      value: text,
    };
  }

  // 工号/英文名 → 用户名
  if (isUsernameFormat(text)) {
    return {
      fieldKey: "user",
      fieldLabel: "用户名",
      value: text,
    };
  }

  // 混合输入中含中文 → 显示名称
  if (/[\u4e00-\u9fa5]/.test(text)) {
    return {
      fieldKey: "displayName",
      fieldLabel: "显示名称",
      value: text,
    };
  }

  // 纯英文/数字 → 用户名
  if (/^[a-zA-Z0-9_.@]+$/.test(text)) {
    return {
      fieldKey: "user",
      fieldLabel: "用户名",
      value: text,
    };
  }

  return null;
}

function matchScenario(query: string): { scenario: string | null; userCondition?: { fieldKey: string; fieldLabel: string; value: string } | null } {
  // 0. "xxx的行为"不做筛选关联
  if (/的行为$/.test(query)) {
    return { scenario: null, userCondition: null };
  }

  // 收集所有需要移除的场景相关词
  const scenarioKeywords: string[] = [];
  for (const scenarioKey of Object.keys(SCENARIO_MAP)) {
    scenarioKeywords.push(scenarioKey);
  }
  for (const rule of KEYWORD_RULES) {
    scenarioKeywords.push(...rule.keywords);
  }
  // 按长度降序排列，优先移除长词
  scenarioKeywords.sort((a, b) => b.length - a.length);

  // 场景后缀词（移除场景关键词后可能残留的词）
  const scenarioSuffixes = ["场景", "攻击"];

  // 1. 精确匹配场景名称
  for (const scenarioKey of Object.keys(SCENARIO_MAP)) {
    if (query.includes(scenarioKey)) {
      let remaining = query.replace(scenarioKey, "");
      // 移除残留的场景后缀词
      for (const suffix of scenarioSuffixes) {
        remaining = remaining.replace(new RegExp(suffix, "g"), "");
      }
      const userCond = extractUserIdentifier(remaining.trim());
      return { scenario: scenarioKey, userCondition: userCond };
    }
  }

  // 2. 关键词匹配
  for (const rule of KEYWORD_RULES) {
    if (rule.keywords.some((kw) => query.includes(kw))) {
      let remaining = query;
      for (const kw of scenarioKeywords) {
        remaining = remaining.replace(new RegExp(kw, "g"), "");
      }
      for (const suffix of scenarioSuffixes) {
        remaining = remaining.replace(new RegExp(suffix, "g"), "");
      }
      const userCond = extractUserIdentifier(remaining.trim());
      return { scenario: rule.scenario, userCondition: userCond };
    }
  }

  // 3. 未匹配场景，但可能是用户名/显示名称搜索
  const userCond = extractUserIdentifier(query.trim());
  if (userCond) {
    return { scenario: null, userCondition: userCond };
  }

  return { scenario: null };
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

    const { scenario: scenarioKey, userCondition } = matchScenario(query.trim());

    const conditions: Array<{
      fieldKey: string;
      fieldLabel: string;
      fieldType: string;
      operator: string;
      value: string;
      options?: string[];
    }> = [];

    // 添加用户名/显示名称筛选条件
    if (userCondition) {
      conditions.push({
        fieldKey: userCondition.fieldKey,
        fieldLabel: userCondition.fieldLabel,
        fieldType: "input",
        operator: "contains",
        value: userCondition.value,
      });
    }

    // 添加场景筛选条件
    if (scenarioKey) {
      conditions.push(...SCENARIO_MAP[scenarioKey]);
    }

    if (conditions.length === 0) {
      return NextResponse.json({
        conditions: [],
        message: "未匹配到已知场景，请尝试更具体的描述",
      });
    }

    return NextResponse.json({ conditions, scenario: scenarioKey || undefined });
  } catch (error) {
    console.error("[AI Search API Error]", error);
    return NextResponse.json(
      { error: "AI搜索服务异常，请稍后重试" },
      { status: 500 }
    );
  }
}
