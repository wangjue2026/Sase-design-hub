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

// ==================== 内容特征识别 ====================

// 判断是否为IP地址（IPv4）
function isIPAddress(text: string): boolean {
  return /^(\d{1,3}\.){3}\d{1,3}$/.test(text.trim());
}

// 判断是否为MAC地址
function isMACAddress(text: string): boolean {
  const cleaned = text.trim().replace(/[:-]/g, "").toUpperCase();
  return /^[0-9A-F]{12}$/.test(cleaned) || /^([0-9A-F]{2}[:-]){5}[0-9A-F]{2}$/.test(text.trim().toUpperCase());
}

// 判断是否为中文人名（2-4个中文字符）
function isChineseName(text: string): boolean {
  const chineseMatch = text.match(/[\u4e00-\u9fa5]{2,4}/);
  if (!chineseMatch) return false;
  const chineseChars = text.match(/[\u4e00-\u9fa5]/g) || [];
  return chineseChars.length >= 2 && chineseChars.length >= text.replace(/\s/g, "").length * 0.5;
}

// 判断是否为用户名格式（纯数字工号、英文账号）
function isUsernameFormat(text: string): boolean {
  const trimmed = text.trim();
  // 纯数字（工号，3位以上）
  if (/^\d{3,}$/.test(trimmed)) return true;
  // 英文+数字+下划线+点 组合（如admin、user01、zhang.san）
  if (/^[a-zA-Z][a-zA-Z0-9_.]{1,}$/.test(trimmed)) return true;
  return false;
}

// 判断是否为中国地名（城市/省份）
function isChineseLocation(text: string): boolean {
  const provinces = ["北京", "天津", "上海", "重庆", "河北", "山西", "辽宁", "吉林", "黑龙江", "江苏", "浙江", "安徽", "福建", "江西", "山东", "河南", "湖北", "湖南", "广东", "海南", "四川", "贵州", "云南", "陕西", "甘肃", "青海", "台湾", "内蒙古", "广西", "西藏", "宁夏", "新疆", "香港", "澳门"];
  const cities = ["深圳", "广州", "杭州", "成都", "武汉", "南京", "苏州", "西安", "郑州", "长沙", "东莞", "沈阳", "青岛", "合肥", "佛山", "昆明", "福州", "哈尔滨", "济南", "大连", "长春", "厦门", "石家庄", "太原", "贵阳", "南宁", "兰州", "海口", "银川", "西宁", "拉萨", "乌鲁木齐", "呼和浩特"];
  const allLocations = [...provinces, ...cities];
  // 检查文本是否以地名开头或包含地名
  for (const loc of allLocations) {
    if (text.includes(loc)) return true;
  }
  // 检查"省"、"市"、"区"、"县"等后缀
  if (/[省市区县镇村路街道]/.test(text) && /[\u4e00-\u9fa5]/.test(text)) return true;
  return false;
}

// 判断是否为终端名称（通常包含英文/数字/中划线等，如 DESKTOP-XXX、PC-2024）
function isTerminalName(text: string): boolean {
  const trimmed = text.trim().toUpperCase();
  // DESKTOP-XXX, PC-XXX, WIN-XXX 等终端命名格式
  if (/^(DESKTOP|PC|WIN|LAPTOP|SERVER|MACBOOK|IMAC)-/i.test(trimmed)) return true;
  return false;
}

// 判断是否为UUID/终端标识格式
function isTerminalId(text: string): boolean {
  const trimmed = text.trim();
  // UUID格式
  if (/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(trimmed)) return true;
  return false;
}

// 判断是否为组织架构路径（如 /公司/部门/组）
function isOrgPath(text: string): boolean {
  if (/^\/.+\/.+/.test(text.trim())) return true;
  if (/公司|部门|组|中心|处|室|科|部|办|团队|事业/.test(text) && text.length > 3) return true;
  return false;
}

// 判断是否为策略编号格式（如 ACL-2024-001）
function isAclCode(text: string): boolean {
  if (/^ACL/i.test(text.trim())) return true;
  if (/^[A-Z]{2,4}-\d{4}/.test(text.trim())) return true;
  return false;
}

// 判断是否为日志编号/会话追踪ID
function isEventId(text: string): boolean {
  const trimmed = text.trim();
  // 较长的纯数字或字母数字混合ID
  if (/^[a-fA-F0-9]{16,}$/.test(trimmed)) return true;
  if (/^[A-Z]{2,4}-\d{10,}/.test(trimmed)) return true;
  return false;
}

// 选择类字段的选项匹配
const SELECT_FIELD_OPTIONS: Record<string, { fieldKey: string; fieldLabel: string; options: string[] }> = {
  userDirectory: {
    fieldKey: "userDirectory",
    fieldLabel: "用户目录",
    options: ["本地用户目录", "企业微信", "钉钉"],
  },
  authServer: {
    fieldKey: "authServer",
    fieldLabel: "认证服务器",
    options: ["AD域服务器", "LDAP认证", "OAuth2.0"],
  },
  terminalAnalysis: {
    fieldKey: "terminalAnalysis",
    fieldLabel: "终端分析",
    options: ["首次登录终端", "常用终端", "非受控终端", "测试设备", "访客设备"],
  },
  ipAnalysis: {
    fieldKey: "ipAnalysis",
    fieldLabel: "IP标签",
    options: ["内网IP", "办公网IP", "VPN用户", "离职员工"],
  },
  locationAnalysis: {
    fieldKey: "locationAnalysis",
    fieldLabel: "登录归属地分析",
    options: ["首次登录地点", "常用地点", "异地", "境外"],
  },
  ipCountry: {
    fieldKey: "ipCountry",
    fieldLabel: "国家/地区",
    options: ["中国大陆", "中国香港", "美国", "新加坡", "日本"],
  },
  ipCity: {
    fieldKey: "ipCity",
    fieldLabel: "城市位置",
    options: ["深圳", "北京", "上海", "广州", "杭州"],
  },
  mainType: {
    fieldKey: "mainType",
    fieldLabel: "主操作类型",
    options: ["文件操作", "系统登录", "配置变更", "网络访问"],
  },
  subType: {
    fieldKey: "subType",
    fieldLabel: "操作子类型",
    options: ["首次认证爆破", "持续认证爆破", "访问蜜罐", "登录", "文件下载", "文件上传", "文件删除", "远程登录", "策略修改"],
  },
  riskLevel: {
    fieldKey: "riskLevel",
    fieldLabel: "风险等级",
    options: ["严重", "高危", "中危", "低危", "提示"],
  },
  isRisk: {
    fieldKey: "isRisk",
    fieldLabel: "安全标记",
    options: ["是", "否"],
  },
  result: {
    fieldKey: "result",
    fieldLabel: "结果",
    options: ["成功", "失败", "部分成功", "已阻断"],
  },
  dataSource: {
    fieldKey: "dataSource",
    fieldLabel: "数据来源",
    options: ["防火墙", "VPN网关", "身份认证", "终端管理", "应用代理"],
  },
};

// ==================== 智能内容识别 ====================

interface RecognizedCondition {
  fieldKey: string;
  fieldLabel: string;
  fieldType: string;
  operator: string;
  value: string;
  options?: string[];
}

function recognizeContent(text: string): RecognizedCondition | null {
  const trimmed = text.trim();

  // 1. IP地址 → 源IP地址
  if (isIPAddress(trimmed)) {
    return {
      fieldKey: "clientIp",
      fieldLabel: "源IP地址",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 2. MAC地址 → MAC地址
  if (isMACAddress(trimmed)) {
    return {
      fieldKey: "macAddress",
      fieldLabel: "MAC地址",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 3. 终端标识(UUID) → 终端标识
  if (isTerminalId(trimmed)) {
    return {
      fieldKey: "terminalId",
      fieldLabel: "终端标识",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 4. 策略编号格式 → 策略编号
  if (isAclCode(trimmed)) {
    return {
      fieldKey: "aclCode",
      fieldLabel: "策略编号",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 5. 日志编号/会话ID → 日志编号
  if (isEventId(trimmed)) {
    return {
      fieldKey: "eventId",
      fieldLabel: "日志编号",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 6. 终端名称格式 → 终端名称
  if (isTerminalName(trimmed)) {
    return {
      fieldKey: "terminalName",
      fieldLabel: "终端名称",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 7. 组织架构路径 → 组织架构路径
  if (isOrgPath(trimmed)) {
    return {
      fieldKey: "organization",
      fieldLabel: "组织架构路径",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 8. 选择类字段选项匹配（优先匹配更具体的选项）
  for (const [, fieldDef] of Object.entries(SELECT_FIELD_OPTIONS)) {
    for (const option of fieldDef.options) {
      if (trimmed === option || trimmed.includes(option)) {
        return {
          fieldKey: fieldDef.fieldKey,
          fieldLabel: fieldDef.fieldLabel,
          fieldType: "select",
          operator: "in",
          value: option,
          options: fieldDef.options,
        };
      }
    }
  }

  // 9. 地名 → IP归属地
  if (isChineseLocation(trimmed)) {
    return {
      fieldKey: "ipLocation",
      fieldLabel: "IP归属地",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 10. 中文人名 → 显示名称
  if (isChineseName(trimmed)) {
    return {
      fieldKey: "displayName",
      fieldLabel: "用户",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 11. 工号/英文名 → 用户名
  if (isUsernameFormat(trimmed)) {
    return {
      fieldKey: "user",
      fieldLabel: "用户",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 12. 混合输入中含中文 → 显示名称
  if (/[\u4e00-\u9fa5]/.test(trimmed)) {
    return {
      fieldKey: "displayName",
      fieldLabel: "用户",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  // 13. 纯英文/数字 → 用户名
  if (/^[a-zA-Z0-9_.@]+$/.test(trimmed)) {
    return {
      fieldKey: "user",
      fieldLabel: "用户",
      fieldType: "input",
      operator: "=",
      value: trimmed,
    };
  }

  return null;
}

// ==================== 中文介词/虚词过滤 ====================

// 需要从用户输入中移除的介词、连词、助词等虚词
// 这些词仅起连接作用，不包含有效筛选信息
const CHINESE_STOP_WORDS = [
  // 介词
  "在", "从", "到", "用", "以", "于", "对", "向", "被", "把", "给", "自",
  // 连词
  "跟", "和", "与", "及", "或", "并且", "而且", "但是", "不过", "然而",
  // 助词
  "的", "了", "着", "过", "地", "得",
  // 系动词/副词
  "是", "也", "都", "还", "又", "再", "就", "才", "已", "将", "会", "能", "可", "该", "应", "需",
  // 语气词
  "呢", "吗", "吧", "啊", "哦", "嗯",
  // 其他常见连接词
  "中", "里", "上", "下", "内", "外", "时", "后", "前",
];

// 移除文本中的中文介词/虚词，保留有效信息
function removeStopWords(text: string): string {
  let result = text;
  // 先移除较长的词（如"并且"、"而且"），再移除单字
  const sorted = [...CHINESE_STOP_WORDS].sort((a, b) => b.length - a.length);
  for (const word of sorted) {
    result = result.replace(new RegExp(word, "g"), " ");
  }
  return result;
}

// ==================== 多段内容拆分识别 ====================

// 将用户输入拆分为多段并逐一识别
function splitAndRecognize(query: string): RecognizedCondition[] {
  const conditions: RecognizedCondition[] = [];
  const usedParts: Set<string> = new Set();

  // 1. 先匹配选择类字段的选项（优先匹配，避免被拆分）
  for (const [, fieldDef] of Object.entries(SELECT_FIELD_OPTIONS)) {
    for (const option of fieldDef.options) {
      if (query.includes(option)) {
        conditions.push({
          fieldKey: fieldDef.fieldKey,
          fieldLabel: fieldDef.fieldLabel,
          fieldType: "select",
          operator: "in",
          value: option,
          options: fieldDef.options,
        });
        usedParts.add(option);
      }
    }
  }

  // 2. 提取剩余文本（移除已匹配的选项文本）
  let remaining = query;
  for (const part of usedParts) {
    remaining = remaining.replace(part, " ");
  }
  // 移除场景相关关键词
  const scenarioKeywords: string[] = [];
  for (const scenarioKey of Object.keys(SCENARIO_MAP)) {
    scenarioKeywords.push(scenarioKey);
  }
  for (const rule of KEYWORD_RULES) {
    scenarioKeywords.push(...rule.keywords);
  }
  scenarioKeywords.sort((a, b) => b.length - a.length);
  for (const kw of scenarioKeywords) {
    remaining = remaining.replace(new RegExp(kw, "g"), " ");
  }
  // 移除残留后缀
  for (const suffix of ["场景", "攻击", "的"]) {
    remaining = remaining.replace(new RegExp(suffix, "g"), " ");
  }

  // 3. 移除介词/虚词，再按"的行为"、空格、逗号等拆分剩余文本
  remaining = remaining.replace(/的?行为/g, " ");
  remaining = removeStopWords(remaining);
  const parts = remaining.split(/[\s,，、;；]+/).filter((p) => p.trim().length > 0);

  for (const part of parts) {
    const cond = recognizeContent(part.trim());
    if (cond) {
      // 检查是否已经存在相同fieldKey的条件（避免重复）
      const existing = conditions.find((c) => c.fieldKey === cond.fieldKey);
      if (!existing) {
        conditions.push(cond);
      }
    }
  }

  return conditions;
}

// ==================== 场景匹配 ====================

function matchScenario(query: string): { scenario: string | null; extraConditions: RecognizedCondition[] } {
  // "xxx的行为"不做筛选关联
  if (/的行为$/.test(query.trim())) {
    return { scenario: null, extraConditions: [] };
  }

  let matchedScenario: string | null = null;

  // 1. 精确匹配场景名称
  for (const scenarioKey of Object.keys(SCENARIO_MAP)) {
    if (query.includes(scenarioKey)) {
      matchedScenario = scenarioKey;
      break;
    }
  }

  // 2. 关键词匹配
  if (!matchedScenario) {
    for (const rule of KEYWORD_RULES) {
      if (rule.keywords.some((kw) => query.includes(kw))) {
        matchedScenario = rule.scenario;
        break;
      }
    }
  }

  // 3. 提取额外的非场景条件
  const extraConditions: RecognizedCondition[] = [];

  if (matchedScenario) {
    // 场景已匹配，只从场景关键词之前的文本中提取额外条件
    // 场景关键词之后的文本是场景描述，不需要解析
    const scenarioFieldKeys = SCENARIO_MAP[matchedScenario].map((c) => c.fieldKey);

    // 收集所有场景相关关键词，找到它们在query中的最早位置
    const allScenarioKeywords: string[] = [];
    for (const scenarioKey of Object.keys(SCENARIO_MAP)) {
      allScenarioKeywords.push(scenarioKey);
    }
    for (const rule of KEYWORD_RULES) {
      allScenarioKeywords.push(...rule.keywords);
    }

    let earliestIndex = query.length;
    for (const kw of allScenarioKeywords) {
      const idx = query.indexOf(kw);
      if (idx !== -1 && idx < earliestIndex) {
        earliestIndex = idx;
      }
    }

    // 只取场景关键词之前的文本
    let beforeScenario = query.substring(0, earliestIndex).trim();
    // 移除末尾的冒号/连接词
    beforeScenario = beforeScenario.replace(/[：:，,、]$/, "").trim();

    if (beforeScenario) {
      beforeScenario = removeStopWords(beforeScenario).trim();
      const parts = beforeScenario.split(/[\s,，、;；]+/).filter((p) => p.trim().length > 0);
      for (const part of parts) {
        const cond = recognizeContent(part.trim());
        if (cond && !scenarioFieldKeys.includes(cond.fieldKey)) {
          extraConditions.push(cond);
        }
      }
    }
  }

  return { scenario: matchedScenario, extraConditions };
}

// ==================== 主处理逻辑 ====================

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    if (!query || typeof query !== "string" || query.trim() === "") {
      return NextResponse.json(
        { error: "请输入查询语句" },
        { status: 400 }
      );
    }

    const trimmedQuery = query.trim();

    // 1. 先尝试场景匹配
    const { scenario: scenarioKey, extraConditions } = matchScenario(trimmedQuery);

    const conditions: RecognizedCondition[] = [];

    if (scenarioKey) {
      // 有场景匹配：先加额外条件，再加场景条件
      conditions.push(...extraConditions);
      conditions.push(...SCENARIO_MAP[scenarioKey]);
    } else {
      // 无场景匹配：进行智能内容识别
      // "xxx的行为"不做筛选关联
      if (/的行为$/.test(trimmedQuery)) {
        return NextResponse.json({
          conditions: [],
          message: "未匹配到已知场景，请尝试更具体的描述",
        });
      }

      // 尝试多段拆分识别
      const recognized = splitAndRecognize(trimmedQuery);
      conditions.push(...recognized);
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
