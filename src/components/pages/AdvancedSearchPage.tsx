'use client';

import { useState, useCallback, useRef, useEffect, Fragment } from 'react';
import Image from 'next/image';
import { 
  Calendar, 
  RefreshCw, 
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Search,
  X,
  Check,
  Filter,
  CheckSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import DesignGuideViewer from '@/components/shared/DesignGuideViewer';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PageHeader } from '@/components/layout/PageHeader';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useTabLoading } from '@/hooks/useTabLoading';
import { ContentLoading } from '@/components/ui/content-loading';
import { Download, Code2 } from 'lucide-react';

// 日志类型标签页
const LOG_TABS = [
  { value: 'user-log', label: '用户日志' },
  { value: 'access-log', label: '访问日志' },
  { value: 'user-security-log', label: '用户安全日志' },
];

// 时间快捷选项
const TIME_QUICK_OPTIONS = [
  { value: 'today', label: '今天' },
  { value: '24h', label: '近24小时' },
  { value: '3d', label: '近3天' },
  { value: '7d', label: '近7天' },
  { value: '30d', label: '近30天' },
  { value: 'custom', label: '自定义' },
];

// 快捷筛选选项
const QUICK_FILTERS = [
  { key: 'level-high', label: '高危', value: 'high' },
  { key: 'level-medium', label: '中危', value: 'medium' },
  { key: 'level-low', label: '低危', value: 'low' },
  { key: 'status-success', label: '成功', value: 'success' },
  { key: 'status-fail', label: '失败', value: 'fail' },
];

// 表格列定义
const TABLE_COLUMNS = [
  { key: 'time', label: '时间', width: 180 },
  { key: 'user', label: '用户', width: 140 },
  { key: 'userAnalysis', label: '用户分析', width: 100 },
  { key: 'organization', label: '所属组织架构', width: 140 },
  { key: 'userDirectory', label: '所属用户目录', width: 120 },
  { key: 'terminal', label: '关联终端', width: 100 },
  { key: 'terminalAnalysis', label: '终端分析', width: 100 },
  { key: 'macAddress', label: 'MAC地址', width: 150 },
  { key: 'assetType', label: '资产类型', width: 80 },
  { key: 'clientIp', label: '客户端源IP', width: 120 },
  { key: 'ipAnalysis', label: 'IP分析', width: 80 },
  { key: 'ipLocation', label: 'IP归属地', width: 140 },
  { key: 'loginLocationAnalysis', label: '登录归属地分析', width: 120 },
  { key: 'proxyIp', label: '代理IP', width: 80 },
  { key: 'operationType', label: '操作子类型', width: 180 },
  { key: 'result', label: '结果', width: 180 },
  { key: 'operation', label: '操作', width: 100 },
];

// 搜索字段
const BASIC_TABLE_COLUMNS = [
  { key: 'index', label: '序号', width: 60 },
  { key: 'time', label: '时间', width: 180 },
  { key: 'user', label: '用户', width: 180 },
  { key: 'organization', label: '所属组织架构', width: 140 },
  { key: 'userDirectory', label: '所属用户目录', width: 120 },
  { key: 'terminalType', label: '终端类型', width: 80 },
  { key: 'appType', label: '应用类型', width: 100 },
  { key: 'appName', label: '应用名称', width: 120 },
  { key: 'accessControl', label: '访问控制', width: 80 },
  { key: 'operation', label: '操作', width: 80 },
];

const SEARCH_FIELDS = TABLE_COLUMNS.map(col => ({
  key: col.key,
  label: col.label,
}));

// 高级筛选面板字段分类
const FILTER_CATEGORIES = [
  {
    title: '用户信息',
    fields: [
      { key: 'user', label: '用户名', fieldKey: 'actor.name', type: 'input' },
      { key: 'displayName', label: '显示名称', fieldKey: 'actor.displayName', type: 'input' },
      { key: 'organization', label: '组织架构路径', fieldKey: 'actor.groupPath', type: 'input' },
      { key: 'userDirectory', label: '用户目录', fieldKey: 'actor.domain', type: 'select', options: ['本地用户目录', '企业微信', '钉钉'], defaultSelected: true },
      { key: 'authServer', label: '认证服务器', fieldKey: 'actor.loginDomain', type: 'select', options: ['AD域服务器', 'LDAP认证', 'OAuth2.0'], defaultSelected: true },
    ],
  },
  {
    title: '终端信息',
    fields: [
      { key: 'terminalName', label: '终端名称', fieldKey: 'src.dvc.hostname', type: 'input' },
      { key: 'macAddress', label: 'MAC地址', fieldKey: 'src.dvc.mac', type: 'input' },
      { key: 'terminalId', label: '终端标识', fieldKey: 'src.dvc.id', type: 'input' },
      { key: 'terminalAnalysis', label: '终端分析', fieldKey: 'src.dvc.tags', type: 'select', options: ['首次登录终端', '常用终端', '非受控终端', '测试设备', '访客设备'], defaultSelected: true },
    ],
  },
  {
    title: '网络与位置信息',
    fields: [
      { key: 'clientIp', label: '源IP地址', fieldKey: 'src.ip', type: 'input' },
      { key: 'ipAnalysis', label: 'IP标签', fieldKey: 'src.ipTags', type: 'select', options: ['内网IP', '办公网IP', 'VPN用户', '离职员工'], defaultSelected: true },
      { key: 'ipLocation', label: 'IP归属地', fieldKey: 'src.geo._addr', type: 'input' },
      { key: 'locationAnalysis', label: '登录归属地分析', fieldKey: 'src.loginGeo.tags', type: 'select', options: ['首次登录地点', '常用地点', '异地', '境外'], defaultSelected: true },
      { key: 'ipCountry', label: '国家/地区', fieldKey: 'src.geo.country', type: 'select', options: ['中国大陆', '中国香港', '美国', '新加坡', '日本'], defaultSelected: true },
      { key: 'ipCity', label: '城市位置', fieldKey: 'src.geo.city', type: 'select', options: ['深圳', '北京', '上海', '广州', '杭州'], defaultSelected: true },
    ],
  },
  {
    title: '操作行为与目标',
    fields: [
      { key: 'mainType', label: '主操作类型', fieldKey: 'event.mainType', type: 'select', options: ['文件操作', '系统登录', '配置变更', '网络访问'], defaultSelected: true },
      { key: 'subType', label: '操作子类型', fieldKey: 'event.subType', type: 'select', options: ['首次认证爆破', '持续认证爆破', '访问蜜罐', '登录', '文件下载', '文件上传', '文件删除', '远程登录', '策略修改'], defaultSelected: true },
      { key: 'targetType', label: '目标对象类型', fieldKey: 'target.type', type: 'input' },
      { key: 'targetName', label: '目标对象名称', fieldKey: 'target.name', type: 'input' },
      { key: 'targetId', label: '目标对象ID', fieldKey: 'target.id', type: 'input' },
    ],
  },
];

// 更多筛选字段分类（展开时显示）
const MORE_FILTER_CATEGORIES = [
  {
    title: '结果与风险信息',
    fields: [
      { key: 'riskLevel', label: '风险等级', fieldKey: 'security.riskLevel', type: 'select', options: ['严重', '高危', '中危', '低危', '提示'] },
      { key: 'isRisk', label: '安全标记', fieldKey: '_isRisk', type: 'select', options: ['是', '否'] },
      { key: 'result', label: '结果', fieldKey: 'event.result', type: 'select', options: ['成功', '失败', '部分成功', '已阻断'] },
    ],
  },
  {
    title: '安全策略信息',
    fields: [
      { key: 'aclName', label: '策略名称', fieldKey: 'acl.name', type: 'input' },
      { key: 'aclCode', label: '策略编号', fieldKey: 'acl.code', type: 'input' },
    ],
  },
  {
    title: '其他',
    fields: [
      { key: 'eventId', label: '日志编号', fieldKey: 'event.id', type: 'input' },
      { key: 'sessionId', label: '会话追踪ID', fieldKey: 'actor.sTraceId', type: 'input' },
      { key: 'dataSource', label: '数据来源', fieldKey: 'vendor._datasource', type: 'select', options: ['防火墙', 'VPN网关', '身份认证', '终端管理', '应用代理'] },
    ],
  },
];

// 运算符选项
const OPERATORS = [
  { value: '=', label: '=（等于）' },
  { value: '!=', label: '≠（不等于）' },
  { value: 'in', label: 'in（包含）' },
  { value: 'not in', label: 'not in（不包含）' },
  { value: 'is null', label: '为空' },
  { value: 'is not null', label: '不为空' },
];

// 获取运算符显示标签（搜索框中用）
const getOperatorDisplayLabel = (operatorValue: string) => {
  switch (operatorValue) {
    case '=': return '=';
    case '!=': return '≠';
    case 'in': return 'in';
    case 'not in': return 'not in';
    case 'is null': return '为空';
    case 'is not null': return '不为空';
    default: return operatorValue;
  }
};

// 获取所有输入类筛选字段
const getInputFields = () => {
  const inputFields: { key: string; label: string; fieldKey: string; type: string }[] = [];
  FILTER_CATEGORIES.forEach(category => {
    category.fields.forEach(field => {
      if (field.type === 'input') {
        inputFields.push(field);
      }
    });
  });
  return inputFields;
};

// 筛选条件类型
interface FilterCondition {
  id: string;
  fieldKey: string;
  fieldLabel: string;
  dataKey?: string; // 表格数据中的字段名
  operator: string;
  value: string;
  step: 'field' | 'operator' | 'value';
  options?: string[];
  type: 'input' | 'select' | 'keyword';
  inputFields?: string[];
}

// 生成128条模拟日志数据
const generateLogData = () => {
  const users = [
    { id: '24305', name: '张小龙' },
    { id: '18762', name: '李明华' },
    { id: '32901', name: '王建国' },
    { id: '14567', name: '陈思远' },
    { id: '27894', name: '刘德明' },
    { id: '31542', name: '赵伟强' },
    { id: '19823', name: '周志远' },
    { id: '25671', name: '吴晓峰' },
  ];
  
  const orgs = [
    '/安全BG/安全管理部',
    '/安全BG/安全设计部',
    '/产品BG/产品研发部',
    '/产品BG/产品设计部',
    '/运营BG/用户运营部',
    '/技术BG/基础架构部',
    '/财务部/预算管理部',
    '/人力资源部/招聘培训部',
  ];
  
  const directories = ['本地用户目录', '企业微信', '钉钉'];
  const terminals = ['PC-Devin-001', 'MacBook-Pro-15', 'Windows-Desk-23', 'Dell-Precision-5520', 'ThinkPad-X1-007'];
  const terminalTags = ['受控终端', '非受控终端', '测试设备', '授信终端', '访客设备'];
  const ips = ['192.168.1.101', '10.0.15.234', '172.16.32.89', '203.156.78.201', '10.10.5.67'];
  const ipTags = ['内网IP', '办公网IP', 'VPN用户', '访客网络'];
  const countries = ['中国大陆', '中国香港', '美国', '新加坡', '日本'];
  const cities = ['深圳', '北京', '上海', '广州', '杭州', '香港', '东京', '旧金山'];
  const mainTypes = ['文件操作', '系统登录', '配置变更', '网络访问', '数据库操作'];
  const subTypes = ['文件下载', '文件上传', '文件删除', '远程登录', '策略修改', '权限变更'];
  const results = ['成功', '失败', '部分成功', '已阻断'];
  const securityLogs = [true, false];
  
  const data = [];
  const baseTime = new Date('2026-03-23T20:46:58');
  
  for (let i = 0; i < 128; i++) {
    const user = users[i % users.length];
    const time = new Date(baseTime.getTime() - i * 30000);
    const isSecurity = securityLogs[Math.floor(Math.random() * 2)];
    
    data.push({
      id: String(i + 1),
      time: time.toISOString().replace('T', ' ').substring(0, 19),
      user: `${user.id}（${user.name}）`,
      userAnalysis: terminalTags[Math.floor(Math.random() * terminalTags.length)],
      organization: orgs[Math.floor(Math.random() * orgs.length)],
      userDirectory: directories[Math.floor(Math.random() * directories.length)],
      terminal: terminals[Math.floor(Math.random() * terminals.length)],
      terminalAnalysis: terminalTags[Math.floor(Math.random() * terminalTags.length)],
      macAddress: `MO:CK:${Math.floor(Math.random()*255).toString(16).padStart(2,'0').toUpperCase()}:${Math.floor(Math.random()*255).toString(16).padStart(2,'0').toUpperCase()}:${Math.floor(Math.random()*255).toString(16).padStart(2,'0').toUpperCase()}:${Math.floor(Math.random()*255).toString(16).padStart(2,'0').toUpperCase()}`,
      assetType: '-',
      clientIp: ips[Math.floor(Math.random() * ips.length)],
      ipAnalysis: ipTags[Math.floor(Math.random() * ipTags.length)],
      ipLocation: `${countries[Math.floor(Math.random() * countries.length)]}-${cities[Math.floor(Math.random() * cities.length)]}`,
      loginLocationAnalysis: Math.random() > 0.5 ? '首次登录地点' : '-',
      proxyIp: Math.random() > 0.7 ? '10.0.0.1' : '-',
      operationType: mainTypes[Math.floor(Math.random() * mainTypes.length)],
      result: results[Math.floor(Math.random() * results.length)],
      isSecurityLog: isSecurity,
    });
  }
  
  return data;
};

const LOG_DATA = generateLogData();

// 基础样式表格数据
const BASIC_LOG_DATA = [
  { id: '1', index: '1', time: '2026-04-30 15:14:05', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '2', index: '2', time: '2026-04-30 15:13:22', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '3', index: '3', time: '2026-04-30 15:13:22', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '人工智能', appName: 'Kimi', accessControl: '记录' },
  { id: '4', index: '4', time: '2026-04-30 15:13:22', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '5', index: '5', time: '2026-04-30 15:13:05', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '6', index: '6', time: '2026-04-30 15:13:05', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '7', index: '7', time: '2026-04-30 15:12:54', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '人工智能', appName: 'WorkBuddy', accessControl: '记录' },
  { id: '8', index: '8', time: '2026-04-30 15:12:47', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT相关', accessControl: '记录' },
  { id: '9', index: '9', time: '2026-04-30 15:12:47', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '10', index: '10', time: '2026-04-30 15:12:47', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '11', index: '11', time: '2026-04-30 15:12:47', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '网络协议', appName: 'QUIC', accessControl: '拒绝' },
  { id: '12', index: '12', time: '2026-04-30 15:12:04', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '13', index: '13', time: '2026-04-30 15:11:55', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '人工智能', appName: 'Kimi', accessControl: '记录' },
  { id: '14', index: '14', time: '2026-04-30 15:11:38', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '15', index: '15', time: '2026-04-30 15:11:22', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT相关', accessControl: '记录' },
  { id: '16', index: '16', time: '2026-04-30 15:11:15', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '网络协议', appName: 'QUIC', accessControl: '拒绝' },
  { id: '17', index: '17', time: '2026-04-30 15:10:58', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '人工智能', appName: 'WorkBuddy', accessControl: '记录' },
  { id: '18', index: '18', time: '2026-04-30 15:10:42', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '19', index: '19', time: '2026-04-30 15:10:25', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT行业', accessControl: '记录' },
  { id: '20', index: '20', time: '2026-04-30 15:10:08', user: 'atrustdemo (atrustdemo@demo.com)', organization: '/IT部/GENAI', userDirectory: '本地用户目录', terminalType: 'PC', appType: '访问网站', appName: 'IT相关', accessControl: '记录' },
];

// 表格行通用类型，包含所有可能的字段
type TableRow = Record<string, string | boolean | undefined>;

const LOG_DATA_TYPED: TableRow[] = LOG_DATA as unknown as TableRow[];
const BASIC_LOG_DATA_TYPED: TableRow[] = BASIC_LOG_DATA as unknown as TableRow[];

// 生成唯一ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// 根据筛选条件过滤表格数据
const filterTableData = (conditions: FilterCondition[], data: typeof LOG_DATA): typeof LOG_DATA => {
  const completedConditions = conditions.filter(c => 
    c.value && c.operator && c.fieldKey !== '__keyword__'
  );
  const keywordCondition = conditions.find(c => c.fieldKey === '__keyword__' && c.value);
  
  if (completedConditions.length === 0 && !keywordCondition) {
    return data;
  }
  
  return data.filter(row => {
    // 过滤完成的条件
    for (const condition of completedConditions) {
      const dataKey = condition.dataKey || condition.fieldKey;
      const cellValue = String((row as Record<string, unknown>)[dataKey] ?? '');
      const searchValue = condition.value.toLowerCase();
      
      if (condition.operator === '=' || condition.operator === '等于') {
        if (!cellValue.toLowerCase().includes(searchValue)) return false;
      } else if (condition.operator === '!=' || condition.operator === '不等于') {
        if (cellValue.toLowerCase().includes(searchValue)) return false;
      } else if (condition.operator === '包含') {
        if (!cellValue.toLowerCase().includes(searchValue)) return false;
      } else if (condition.operator === '不包含') {
        if (cellValue.toLowerCase().includes(searchValue)) return false;
      } else if (condition.operator === 'is null' || condition.operator === '为空') {
        if (cellValue && cellValue !== '-') return false;
      } else if (condition.operator === 'is not null' || condition.operator === '不为空') {
        if (!cellValue || cellValue === '-') return false;
      } else {
        // 默认模糊匹配
        if (!cellValue.toLowerCase().includes(searchValue)) return false;
      }
    }
    
    // 关键字条件：在所有 input 类字段中模糊匹配
    if (keywordCondition) {
      const keyword = keywordCondition.value.toLowerCase();
      const inputFields = keywordCondition.inputFields || [];
      let matched = false;
      for (const field of inputFields) {
        // inputFields 存的是 label，需要找到对应的 dataKey
        // 直接在所有数据列中搜索
      }
      // 在所有单元格中搜索关键字
      for (const key of Object.keys(row)) {
        const val = String((row as Record<string, unknown>)[key] ?? '').toLowerCase();
        if (val.includes(keyword)) {
          matched = true;
          break;
        }
      }
      if (!matched) return false;
    }
    
    return true;
  });
};

// 根据筛选条件生成匹配的模拟数据
const generateMatchingData = (conditions: FilterCondition[], count: number = 5): typeof LOG_DATA => {
  const users = [
    { id: 'zhangsan', name: '张三' },
    { id: 'lisi', name: '李四' },
    { id: 'wangwu', name: '王五' },
    { id: 'zhaoliu', name: '赵六' },
    { id: 'admin', name: '管理员' },
  ];
  const orgs = ['/技术部', '/市场部', '/财务部', '/运维部', '/安全部'];
  const terminals = ['PC-Devin-001', 'MacBook-Pro-15', 'Windows-Desk-23', 'Dell-Precision-5520', 'ThinkPad-X1-007'];
  const ips = ['192.168.1.101', '10.0.15.234', '172.16.32.89', '203.156.78.201', '10.10.5.67'];
  const cities = ['深圳', '北京', '上海', '广州', '杭州'];
  const results = ['成功', '失败', '部分成功', '已阻断'];
  const baseTime = new Date('2026-03-23T20:46:58');

  const data = [];
  for (let i = 0; i < count; i++) {
    const time = new Date(baseTime.getTime() - i * 60000);
    const row: Record<string, string> = {
      id: `match-${i + 1}`,
      time: time.toISOString().replace('T', ' ').substring(0, 19),
      organization: orgs[i % orgs.length],
      userDirectory: '本地用户目录',
      assetType: '-',
      proxyIp: '-',
      isSecurityLog: i % 2 === 0 ? 'true' : 'false',
    };

    // 根据筛选条件填充匹配的字段值
    for (const condition of conditions) {
      if (!condition.value || condition.fieldKey === '__keyword__') continue;
      const dataKey = condition.dataKey || condition.fieldKey;
      switch (dataKey) {
        case 'user':
          // 用户名字段
          if (condition.fieldKey === 'displayName') {
            row.user = `${users[i % users.length].id}（${condition.value}）`;
          } else {
            row.user = `${condition.value}（用户${i + 1}）`;
          }
          break;
        case 'displayName':
          row.user = `${users[i % users.length].id}（${condition.value}）`;
          break;
        case 'clientIp':
          row.clientIp = condition.value;
          break;
        case 'macAddress':
          row.macAddress = condition.value;
          break;
        case 'terminalName':
          row.terminal = condition.value;
          break;
        case 'terminalId':
          row.terminal = condition.value;
          break;
        case 'terminalAnalysis':
          row.terminalAnalysis = condition.value;
          break;
        case 'userAnalysis':
          row.userAnalysis = condition.value;
          break;
        case 'ipAnalysis':
          row.ipAnalysis = condition.value;
          break;
        case 'loginLocationAnalysis':
          row.loginLocationAnalysis = condition.value;
          break;
        case 'locationAnalysis':
          row.loginLocationAnalysis = condition.value;
          break;
        case 'ipCity':
          row.ipLocation = `中国大陆-${condition.value}`;
          break;
        case 'ipLocation':
          row.ipLocation = condition.value;
          break;
        case 'ipCountry':
          row.ipLocation = `${condition.value}-深圳`;
          break;
        case 'mainType':
          row.operationType = condition.value;
          break;
        case 'operationType':
          row.operationType = condition.value;
          break;
        case 'subType':
          row.operationType = condition.value;
          break;
        case 'riskLevel':
          row.isSecurityLog = (condition.value === '高危' || condition.value === '严重') ? 'true' : 'false';
          break;
        case 'result':
          row.result = condition.value;
          break;
        case 'policyId':
          row.policyId = condition.value;
          break;
        case 'orgPath':
          row.organization = condition.value;
          break;
        default:
          break;
      }
    }

    // 填充未在条件中设置的必填字段
    if (!row.user) row.user = `${users[i % users.length].id}（${users[i % users.length].name}）`;
    if (!row.terminal) row.terminal = terminals[i % terminals.length];
    if (!row.terminalAnalysis) row.terminalAnalysis = '受控终端';
    if (!row.clientIp) row.clientIp = ips[i % ips.length];
    if (!row.ipAnalysis) row.ipAnalysis = '内网IP';
    if (!row.ipLocation) row.ipLocation = `中国大陆-${cities[i % cities.length]}`;
    if (!row.loginLocationAnalysis) row.loginLocationAnalysis = '常用地点';
    if (!row.operationType) row.operationType = '系统登录';
    if (!row.result) row.result = results[i % results.length];

    data.push(row as unknown as typeof LOG_DATA[number]);
  }
  return data;
};

// 设计指南内容
function DesignGuideContent() {
  return <DesignGuideViewer pageName="高级搜索" defaultSrc="/advanced-search-guide.svg" alt="高级搜索设计指南" />;
}

// 搜索面板独立组件 - 每个实例拥有独立的 state 和 refs
function SearchPanelSection({ filterPanelVariant = 'filter', enableAiSearch = true }: { filterPanelVariant?: 'filter' | 'basic'; enableAiSearch?: boolean }) {
  const columns = TABLE_COLUMNS;
  const initialData = LOG_DATA_TYPED;
  const [tableData, setTableData] = useState<TableRow[]>(initialData);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [jumpPage, setJumpPage] = useState('');
  const [filterConditions, setFilterConditions] = useState<FilterCondition[]>([]);
  const [showFieldDropdown, setShowFieldDropdown] = useState(false);
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [filterPanelWidth, setFilterPanelWidth] = useState(960);
  const [activeConditionId, setActiveConditionId] = useState<string | null>(null);
  const [showOperatorDropdown, setShowOperatorDropdown] = useState(false);
  const prevActiveConditionIdRef = useRef<string | null>(null);
  const conditionInputRef = useRef<HTMLInputElement>(null);
  const [keywordInput, setKeywordInput] = useState('');
  const [showKeywordDropdown, setShowKeywordDropdown] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [moreSearchInput, setMoreSearchInput] = useState('');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [selectedValue, setSelectedValue] = useState('');
  const [showValueSelect, setShowValueSelect] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isAiSearchActive, setIsAiSearchActive] = useState(false);
  const [showAiSearchGuide, setShowAiSearchGuide] = useState(false);
  const [aiSearchInput, setAiSearchInput] = useState('');
  const [isAiSearchEditing, setIsAiSearchEditing] = useState(true);
  const aiSearchInputRef = useRef<HTMLInputElement>(null);
  const [aiSearchLoading, setAiSearchLoading] = useState(false);
  const [aiSearchNoResult, setAiSearchNoResult] = useState(false);
  const [aiSearchConfirmPending, setAiSearchConfirmPending] = useState(false);
  const [aiSearchParsedConditions, setAiSearchParsedConditions] = useState<{
    fieldKey: string;
    fieldLabel: string;
    fieldType: string;
    operator: string;
    value: string;
    options?: string[];
  }[]>([]);
  const [hiddenTagCount, setHiddenTagCount] = useState(0);
  const [visibleTagCount, setVisibleTagCount] = useState(filterConditions.length);
  const [needsMultiLine, setNeedsMultiLine] = useState(false);
  const tagsContainerRef = useRef<HTMLDivElement>(null);
  const keywordInputRef = useRef<HTMLInputElement>(null);
  const keywordDropdownRef = useRef<HTMLDivElement>(null);
  const advancedFilterRef = useRef<HTMLDivElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const searchSuggestionsRef = useRef<HTMLDivElement>(null);
  const fieldDropdownRef = useRef<HTMLDivElement>(null);
  const operatorDropdownRef = useRef<HTMLDivElement>(null);
  const valueSelectRef = useRef<HTMLDivElement>(null);
  const searchAreaRef = useRef<HTMLDivElement>(null);

  // AI搜索 - 提交查询并调用LLM解析
  const handleAiSearchSubmit = useCallback(async (query: string) => {
    setAiSearchLoading(true);
    setAiSearchParsedConditions([]);
    setAiSearchNoResult(false);
    setIsAiSearchEditing(false);
    try {
      const response = await fetch('/api/ai-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });
      const data = await response.json();
      if (data.error || !data.conditions || data.conditions.length === 0) {
        setAiSearchParsedConditions([]);
        setAiSearchNoResult(true);
      } else {
        setAiSearchParsedConditions(data.conditions);
        setAiSearchNoResult(false);
      }
    } catch {
      setAiSearchParsedConditions([]);
      setAiSearchNoResult(true);
    } finally {
      setAiSearchLoading(false);
    }
  }, []);

  // AI搜索 - 确认应用筛选条件
  const handleAiSearchConfirm = useCallback(() => {
    aiSearchParsedConditions.forEach((cond) => {
      const newCondition: FilterCondition = {
        id: `filter-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        fieldKey: cond.fieldKey,
        fieldLabel: cond.fieldLabel,
        operator: cond.operator,
        value: cond.value,
        step: 'value',
        type: cond.fieldType as 'input' | 'select',
        options: cond.options,
      };
      setFilterConditions(prev => [...prev, newCondition]);
    });
    // 清除AI搜索状态
    setIsAiSearchActive(false);
    setIsAiSearchEditing(true);
    setAiSearchInput('');
    setAiSearchParsedConditions([]);
    setShowAiSearchGuide(false);
    setIsSearchFocused(true);
    // 标记需要触发搜索
    setAiSearchConfirmPending(true);
  }, [aiSearchParsedConditions]);

  // AI搜索 - 取消
  const handleAiSearchCancel = useCallback(() => {
    setAiSearchParsedConditions([]);
    setAiSearchNoResult(false);
  }, []);

  // AI搜索标签点击后自动聚焦输入框
  useEffect(() => {
    if (isAiSearchActive && isAiSearchEditing && aiSearchInputRef.current) {
      aiSearchInputRef.current.focus();
    }
  }, [isAiSearchActive, isAiSearchEditing]);

  // AI搜索确认后触发搜索
  useEffect(() => {
    if (aiSearchConfirmPending && filterConditions.length > 0) {
      setAiSearchConfirmPending(false);
      const completedConditions = filterConditions.filter(c =>
        c.fieldKey && c.operator && (c.value || c.operator === 'is null' || c.operator === 'is not null')
      );
      const keywordCondition = filterConditions.find(c => c.fieldKey === '__keyword__' && c.value);
      if (completedConditions.length > 0 || keywordCondition) {
        const filteredData = filterTableData(filterConditions, LOG_DATA);
        if (filteredData.length > 0) {
          setTableData(filteredData);
        } else {
          setTableData(generateMatchingData(completedConditions));
        }
      } else {
        setTableData(LOG_DATA_TYPED);
      }
      setCurrentPage(1);
    }
  }, [aiSearchConfirmPending, filterConditions]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideSearchBox = searchBoxRef.current && searchBoxRef.current.contains(target);
      const isInsideFieldDropdown = fieldDropdownRef.current && fieldDropdownRef.current.contains(target);
      const isInsideKeywordDropdown = keywordDropdownRef.current && keywordDropdownRef.current.contains(target);
      const isInsideAdvancedFilter = advancedFilterRef.current && advancedFilterRef.current.contains(target);
      const isInsideOperatorDropdown = operatorDropdownRef.current && operatorDropdownRef.current.contains(target);
      const isInsideValueSelect = valueSelectRef.current && valueSelectRef.current.contains(target);
      const isInsideSearchSuggestions = searchSuggestionsRef.current && searchSuggestionsRef.current.contains(target);
      const isInsideSearchArea = searchAreaRef.current && searchAreaRef.current.contains(target);
      
      if (!isInsideSearchBox && !isInsideFieldDropdown && !isInsideKeywordDropdown && !isInsideAdvancedFilter && !isInsideSearchSuggestions && !isInsideSearchArea) {
        setShowFieldDropdown(false);
        setShowKeywordDropdown(false);
        setShowAdvancedFilter(false);
        setShowSearchSuggestions(false);
        setActiveConditionId(null);
        setShowOperatorDropdown(false);
        setShowValueSelect(false);
        setIsSearchFocused(false);
        setShowAiSearchGuide(false);
        setAiSearchParsedConditions([]);
        setFilterConditions(prev => prev.filter(c => c.step === 'value' && c.value));
        if (searchBoxRef.current) {
          searchBoxRef.current.blur();
        }
      } else if (!isInsideOperatorDropdown && !isInsideValueSelect && activeConditionId) {
        setActiveConditionId(null);
        setShowOperatorDropdown(false);
        setShowValueSelect(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeConditionId]);

  // Track previous activeConditionId for focus management
  useEffect(() => {
    prevActiveConditionIdRef.current = activeConditionId;
  });

  // Measure visible tag count when focused (all tags rendered), use result when blurred
  useEffect(() => {
    if (filterConditions.length === 0 && !isAiSearchActive) {
      setVisibleTagCount(0);
      setHiddenTagCount(0);
      setNeedsMultiLine(false);
      return;
    }
    // Only measure when all tags are rendered (focused mode)
    if (!isSearchFocused) return;
    const measureVisible = () => {
      const container = tagsContainerRef.current;
      if (!container) return;
      const tags = container.querySelectorAll('[data-filter-tag]');
      if (tags.length === 0) {
        setVisibleTagCount(0);
        setHiddenTagCount(0);
        setNeedsMultiLine(false);
        return;
      }
      let visCount = 0;
      let hasMultiLine = false;
      const firstRowTop = tags.length > 0 ? (tags[0] as HTMLElement).offsetTop : 0;
      tags.forEach((tag) => {
        const el = tag as HTMLElement;
        if (el.offsetTop > firstRowTop + 4) {
          hasMultiLine = true;
        } else {
          // Tags on the first row are visible in unfocused mode
          visCount++;
        }
      });
      const hidden = filterConditions.length - visCount;
      setVisibleTagCount(visCount);
      setHiddenTagCount(hidden > 0 ? hidden : 0);
      setNeedsMultiLine(hasMultiLine);
    };
    // Double rAF to ensure layout is complete after all tags render
    requestAnimationFrame(() => {
      requestAnimationFrame(measureVisible);
    });
  }, [isSearchFocused, filterConditions.length, isAiSearchActive]);

  const handleOperatorSelect = useCallback((conditionId: string, operator: typeof OPERATORS[0]) => {
    setFilterConditions(prev =>
      prev.map(c =>
        c.id === conditionId
          ? {
              ...c,
              operator: operator.value,
              step: 'value' as const,
              value: '',
            }
          : c
      )
    );
    // Keep the condition active so user can continue typing in the input
    setShowAdvancedFilter(false);
    setShowOperatorDropdown(false);
  }, []);

  const handleValueChange = useCallback((conditionId: string, value: string) => {
    setFilterConditions(prev =>
      prev.map(c =>
        c.id === conditionId
          ? { ...c, value }
          : c
      )
    );
  }, []);

  const handleValueConfirm = useCallback((conditionId: string) => {
    setFilterConditions(prev =>
      prev.map(c =>
        c.id === conditionId
          ? { ...c, step: 'value' as const }
          : c
      )
    );
    setActiveConditionId(null);
    setShowOperatorDropdown(false);
  }, []);

  const handleRemoveCondition = useCallback((conditionId: string) => {
    setFilterConditions(prev => prev.filter(c => c.id !== conditionId));
  }, []);

  const handleClearAll = useCallback(() => {
    setFilterConditions([]);
    setActiveConditionId(null);
    setShowOperatorDropdown(false);
    setIsAiSearchActive(false);
    setIsAiSearchEditing(true);
    setShowAiSearchGuide(false);
    setAiSearchInput('');
    setAiSearchConfirmPending(false);
    setAiSearchParsedConditions([]);
    setAiSearchLoading(false);
  }, []);

  const handleKeywordInput = useCallback((value: string) => {
    setKeywordInput(value);
    setShowKeywordDropdown(true);
  }, []);

  // 获取输入类筛选项的标签列表
  const getInputFieldLabels = () => {
    return FILTER_CATEGORIES
      .flatMap(c => c.fields)
      .filter(f => f.type === 'input')
      .map(f => f.label);
  };

  // 获取标签的 tooltip 内容
  const getTagTooltipContent = (condition: FilterCondition) => {
    if (condition.fieldKey === '__keyword__' || condition.type === 'keyword') {
      const fieldLabels = condition.inputFields || getInputFieldLabels();
      return {
        main: `${condition.fieldLabel} ${condition.operator} ${condition.value}`,
        sub: `支持搜索：${fieldLabels.join('、')}`,
      };
    }
    return {
      main: `${condition.fieldLabel} ${condition.operator} ${condition.value}`,
    };
  };

  const handleKeywordSuggestionSelect = useCallback((type: 'all' | 'field', field?: typeof FILTER_CATEGORIES[0]['fields'][0]) => {
    const inputFieldLabels = getInputFieldLabels();
    
    if (type === 'all' && keywordInput.trim()) {
      setFilterConditions(prev => {
        const existingKeyword = prev.find(c => c.fieldKey === '__keyword__');
        if (existingKeyword) {
          return prev.map(c =>
            c.id === existingKeyword.id
              ? { ...c, value: keywordInput, operator: 'in' }
              : c
          );
        }
        return [
          ...prev,
          {
            id: generateId(),
            fieldKey: '__keyword__',
            fieldLabel: '关键字',
            operator: '=',
            value: keywordInput,
            step: 'value' as const,
            type: 'keyword' as const,
            inputFields: inputFieldLabels,
          },
        ];
      });
      setKeywordInput('');
      setSearchInput('');
      setShowKeywordDropdown(false);
      setShowSearchSuggestions(false);
    } else if (type === 'field' && field) {
      setFilterConditions(prev => {
        const existingCondition = prev.find(c => c.fieldKey === field.fieldKey);
        if (existingCondition) {
          return prev.map(c =>
            c.id === existingCondition.id
              ? { ...c, value: keywordInput, operator: '=' }
              : c
          );
        }
        return [
          ...prev,
          {
            id: generateId(),
            fieldKey: field.fieldKey,
            fieldLabel: field.label,
            dataKey: field.key,
            operator: '=',
            value: keywordInput,
            step: 'value' as const,
            type: field.type as 'input' | 'select',
            inputFields: field.type === 'input' ? inputFieldLabels : undefined,
          },
        ];
      });
      setKeywordInput('');
      setSearchInput('');
      setShowKeywordDropdown(false);
      setShowSearchSuggestions(false);
    }
  }, [keywordInput]);

  const handleAddKeywordFilter = useCallback(() => {
    setKeywordInput('');
    setSearchInput('');
    setShowKeywordDropdown(false);
    setShowSearchSuggestions(false);
    const existingKeyword = filterConditions.find(c => c.fieldKey === '__keyword__');
    if (!existingKeyword) {
      const inputFieldLabels = getInputFieldLabels();
      const newCondition: FilterCondition = {
        id: generateId(),
        fieldKey: '__keyword__',
        fieldLabel: '关键字',
        dataKey: '__keyword__',
        operator: '',
        value: '',
        step: 'operator',
        type: 'keyword',
        inputFields: inputFieldLabels,
      };
      setFilterConditions(prev => [...prev, newCondition]);
      setActiveConditionId(newCondition.id);
    }
  }, [filterConditions]);

  const handleSearch = useCallback(() => {
    const completedConditions = filterConditions.filter(c => 
      c.fieldKey && c.operator && (c.value || c.operator === 'is null' || c.operator === 'is not null')
    );
    
    const keywordCondition = filterConditions.find(c => c.fieldKey === '__keyword__' && c.value);
    
    if (completedConditions.length > 0 || keywordCondition) {
      const filteredData = filterTableData(filterConditions, LOG_DATA);
      if (filteredData.length > 0) {
        setTableData(filteredData);
      } else {
        setTableData(generateMatchingData(completedConditions));
      }
    } else {
      setTableData(LOG_DATA_TYPED);
    }
    setCurrentPage(1);
    
    setShowKeywordDropdown(false);
    setShowFieldDropdown(false);
  }, [filterConditions, keywordInput]);

  const handleRefresh = useCallback(() => {
    setTableData(initialData);
    setCurrentPage(1);
  }, []);

  const activeCondition = filterConditions.find(c => c.id === activeConditionId);
  
  // 分页计算
  const totalItems = tableData.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);
  const currentData = tableData.slice(startIndex, endIndex);

  return (
    <div className="border border-[#E1E5EB] rounded-[2px]">
          {/* 搜索框区域 - 靠右放置 */}
          <div ref={searchAreaRef} className="flex items-start px-3 pt-2 justify-end relative" style={{ minHeight: '40px' }}>
            <div className={cn("relative flex items-start", isSearchFocused && "absolute right-3 top-2 z-50")}>
            <div className={cn("relative w-[480px]")} ref={fieldDropdownRef}>
              <div
                ref={searchBoxRef}
                onClick={(e) => {
                  const width = searchBoxRef.current?.offsetWidth || 960;
              setFilterPanelWidth(Math.max(960, width));
              setShowValueSelect(false);
              setIsSearchFocused(true);
              // 有关键字时显示搜索建议，无关键字时显示筛选面板（AI搜索模式下不显示筛选面板）
              if (keywordInput.trim()) {
                setShowSearchSuggestions(true);
                setShowAdvancedFilter(false);
              } else if (!isAiSearchActive) {
                setShowAdvancedFilter(true);
                setShowSearchSuggestions(false);
              }
              // 只在输入框未聚焦且没有激活的筛选标签输入时才聚焦主输入框
              if (document.activeElement !== keywordInputRef.current && !activeConditionId) {
                setTimeout(() => keywordInputRef.current?.focus(), 0);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSearch();
              }
            }}
            tabIndex={0}
            className={cn(
              "relative bg-white border rounded-l-[2px]",
              isSearchFocused ? "min-h-8 border-[#1C6EFF] shadow-[0_2px_8px_rgba(28,110,255,0.15)] z-10" : "h-8 border-[#D3D7DE]"
            )}
          >
            <div ref={tagsContainerRef} className={cn(
              "flex items-center gap-1 px-2 w-full",
              filterConditions.length > 0 && "pr-8",
              isSearchFocused
                ? (needsMultiLine ? "flex-wrap min-h-[32px]" : "flex-wrap max-h-[32px] overflow-hidden")
                : "flex-nowrap overflow-hidden h-[28px]"
            )}>
              {enableAiSearch && isAiSearchActive && (
                <div
                  data-filter-tag
                  className="flex items-center h-6 bg-white border border-[#D3D7DE] rounded-[2px] text-[12px] shrink-0"
                >
                  <span className="px-2 text-[#2F3540] whitespace-nowrap">AI搜索:</span>
                  {isAiSearchEditing ? (
                    <input
                      ref={aiSearchInputRef}
                      type="text"
                      value={aiSearchInput}
                      onChange={(e) => {
                        setAiSearchInput(e.target.value);
                        if (aiSearchParsedConditions.length > 0) {
                          setAiSearchParsedConditions([]);
                        }
                        setAiSearchNoResult(false);
                      }}
                      onFocus={() => {
                        setShowAiSearchGuide(true);
                        setAiSearchNoResult(false);
                      }}
                      onBlur={() => {
                        setIsAiSearchEditing(false);
                        setShowAiSearchGuide(false);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          e.stopPropagation();
                          setShowAiSearchGuide(false);
                          if (aiSearchInput.trim()) {
                            handleAiSearchSubmit(aiSearchInput.trim());
                          } else {
                            setIsAiSearchEditing(false);
                          }
                        }
                      }}
                      placeholder="请输入查询语句，按enter查询"
                      className="px-1 bg-transparent outline-none text-[12px] text-[#2F3540] placeholder:text-[#A1A7B3] min-w-[120px] max-w-[240px]"
                    />
                  ) : (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsAiSearchEditing(true);
                      }}
                      className={cn(
                        "cursor-pointer text-[12px] whitespace-nowrap",
                        aiSearchInput ? "text-[#2F3540]" : "text-[#A1A7B3]"
                      )}
                    >
                      {aiSearchInput || "请输入查询语句"}
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsAiSearchActive(false);
                      setIsAiSearchEditing(true);
                      setShowAiSearchGuide(false);
                      setAiSearchInput('');
                      setAiSearchParsedConditions([]);
                      setAiSearchLoading(false);
                      setAiSearchNoResult(false);
                    }}
                    className="flex items-center justify-center w-4 h-4 rounded-full hover:bg-[#E8EAED] transition-colors ml-1 mr-0.5"
                  >
                    <X className="w-2.5 h-2.5 text-[#6F7785]" />
                  </button>
                </div>
              )}
              {/* 筛选标签 */}
              {filterConditions
                .filter((_, index) => isSearchFocused || index < visibleTagCount)
                .map((condition) => {
                const tooltipContent = getTagTooltipContent(condition);
                const isKeyword = condition.fieldKey === '__keyword__';
                const tagContent = (
                  <div
                    data-filter-tag
                    className={cn(
                      "flex items-center h-6 bg-white border rounded-[2px] text-[12px] shrink-0",
                      activeConditionId === condition.id ? "border-[#1C6EFF]" : "border-[#D3D7DE]"
                    )}
                  >
                    <span className="px-2 text-[#2F3540] whitespace-nowrap">{condition.fieldLabel}</span>
                    {condition.operator && (
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveConditionId(condition.id);
                          setShowOperatorDropdown(true);
                          setShowAdvancedFilter(false);
                        }}
                        className="text-[#2F3540] px-1 cursor-pointer"
                      >
                        {getOperatorDisplayLabel(condition.operator)}
                      </span>
                    )}
                    {condition.step === 'value' && condition.operator !== 'is null' && condition.operator !== 'is not null' && (
                      condition.options ? (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveConditionId(condition.id);
                            setShowAdvancedFilter(false);
                            setSelectedValue(condition.value);
                            setShowValueSelect(true);
                          }}
                          className={cn(
                            "cursor-pointer text-[12px]",
                            condition.value ? "text-[#2F3540]" : "text-[#A1A7B3]"
                          )}
                        >
                          {condition.value || "请选择"}
                        </span>
                      ) : activeConditionId === condition.id ? (
                        <input
                          type="text"
                          value={condition.value}
                          onChange={(e) => handleValueChange(condition.id, e.target.value)}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveConditionId(condition.id);
                            setShowOperatorDropdown(false);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleValueConfirm(condition.id);
                            }
                          }}
                          onBlur={() => {
                            if (condition.value) {
                              handleValueConfirm(condition.id);
                            }
                          }}
                          placeholder="请输入"
                          ref={(el) => {
                            if (el && prevActiveConditionIdRef.current !== condition.id) {
                              el.focus();
                            }
                          }}
                          className="w-16 min-w-[40px] max-w-[120px] px-1 bg-transparent outline-none text-[#2F3540] placeholder:text-[#A1A7B3]"
                        />
                      ) : (
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveConditionId(condition.id);
                            setShowOperatorDropdown(false);
                          }}
                          className={cn(
                            "cursor-pointer text-[12px] whitespace-nowrap",
                            condition.value ? "text-[#2F3540]" : "text-[#A1A7B3]"
                          )}
                        >
                          {condition.value || "请输入"}
                        </span>
                      )
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveCondition(condition.id);
                      }}
                      className="flex items-center justify-center w-4 h-4 rounded-full hover:bg-[#E8EAED] transition-colors ml-1 mr-0.5"
                    >
                      <X className="w-2.5 h-2.5 text-[#6F7785]" />
                    </button>
                  </div>
                );
                // 只有关键字标签hover时展示提示浮层
                if (isKeyword) {
                  return (
                    <Tooltip key={condition.id} delayDuration={500}>
                      <TooltipTrigger asChild disableFocusTrigger>
                        {tagContent}
                      </TooltipTrigger>
                      <TooltipContent 
                        side="bottom" 
                        sideOffset={6}
                        hideArrow
                        style={{ width: '600px', maxWidth: '600px' }}
                        className="bg-white border border-[#E1E5EB] rounded-[2px] shadow-[0_2px_8px_rgba(0,0,0,0.08)] p-3"
                      >
                        <div className="text-[13px] leading-[20px] w-full break-all">
                          <div className="text-[#2F3540]">{tooltipContent.main}</div>
                          {'sub' in tooltipContent && (
                            <div className="text-[#6F7785] text-[12px] leading-[18px] mt-1">{tooltipContent.sub}</div>
                          )}
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  );
                }
                return <Fragment key={condition.id}>{tagContent}</Fragment>;
              })}
              
              {/* 搜索输入框 */}
              <input
                ref={keywordInputRef}
                type="text"
                value={keywordInput}
                onChange={(e) => {
                  setKeywordInput(e.target.value);
                  setSearchInput(e.target.value);
                  setShowAdvancedFilter(false);
                  setShowAiSearchGuide(false);
                  if (e.target.value) {
                    setShowSearchSuggestions(true);
                  } else {
                    setShowSearchSuggestions(false);
                  }
                }}
                onFocus={() => {
                  // 有关键字时显示搜索建议，无关键字时显示筛选面板（AI搜索模式下不显示筛选面板）
                  if (keywordInput.trim()) {
                    setShowSearchSuggestions(true);
                    setShowAdvancedFilter(false);
                  } else if (!isAiSearchActive) {
                    setShowSearchSuggestions(false);
                    setShowAdvancedFilter(true);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    if (keywordInput.trim()) {
                      handleKeywordSuggestionSelect('all');
                    } else {
                      handleSearch();
                    }
                  }
                }}
                placeholder={isAiSearchActive ? "" : (filterConditions.length === 0 ? "点击选择筛选条件或直接输入搜索内容，按回车键进行检索" : "")}
                className={cn(
                  "h-8 px-2 text-[12px] text-[#2F3540] outline-none bg-transparent flex-1 min-w-[200px] placeholder:text-[#A1A7B3]"
                )}
              />
            </div>
              {/* 清空按钮 - 绝对定位，始终在右侧 */}
              {filterConditions.length > 0 && (isSearchFocused || hiddenTagCount === 0) && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClearAll();
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#EDF1F7] z-10"
                  title="清空所有筛选条件"
                >
                  <X className="w-3 h-3 text-[#6F7785]" />
                </button>
              )}
              {/* 隐藏标签计数 - 放在标签容器外部，确保不被overflow-hidden裁剪 */}
            {!isSearchFocused && hiddenTagCount > 0 && (
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[12px] text-[#1C6EFF] shrink-0 bg-white pl-2">+{hiddenTagCount}</span>
            )}

            {/* 选择类筛选项的下拉框 */}
            {showValueSelect && activeConditionId && (() => {
              const condition = filterConditions.find(c => c.id === activeConditionId);
              if (!condition || !condition.options) return null;
              return (
                <div
                  ref={valueSelectRef}
                  className="absolute top-full left-0 mt-1 bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50 w-[200px]"
                >
                  <div className="max-h-[200px] overflow-y-auto [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]">
                    {condition.options.map((option) => (
                      <button
                        key={option}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleValueChange(condition.id, option);
                          handleValueConfirm(condition.id);
                          setShowValueSelect(false);
                          handleSearch();
                        }}
                        className={cn(
                          "w-full px-3 py-2 text-[12px] text-left hover:bg-[#F7F9FC] transition-colors",
                          condition.value === option ? "bg-[#F7F9FC] text-[#1C6EFF]" : "text-[#2F3540]"
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* 高级筛选面板 */}
          {showAdvancedFilter && (
            filterPanelVariant === 'basic' ? (
              /* 基础样式 - 简单下拉单选框 */
              <div className="absolute left-0 top-full mt-1 bg-white border border-[#E1E5EB] rounded-[2px] shadow-[0_4px_16px_rgba(30,35,43,0.14)] z-50 w-[160px]">
                <div className="py-1">
                  {BASIC_FILTER_OPTIONS.map((option) => (
                    <button
                      key={option.key}
                      className="w-full px-3 py-2 text-left text-[13px] text-[#2F3540] hover:bg-[#F7F9FC] transition-colors"
                      onClick={() => {
                        // 添加筛选标签
                        const newTag: FilterCondition = {
                          id: `basic-${Date.now()}-${option.key}`,
                          fieldKey: option.key,
                          fieldLabel: option.label,
                          dataKey: option.key,
                          operator: '=',
                          value: '',
                          step: 'value' as const,
                          type: 'input',
                        };
                        setFilterConditions(prev => [...prev, newTag]);
                        setShowAdvancedFilter(false);
                        setActiveConditionId(newTag.id);
                      }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
            <div 
              ref={advancedFilterRef}
              className="absolute top-full right-0 mt-1 bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50 w-[960px]">
              <div className="p-4">
                {/* AI搜索区域 */}
                {enableAiSearch && (
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#EDF1F7]">
                  <button
                    onClick={() => {
                      setIsAiSearchActive(true);
                      setIsAiSearchEditing(true);
                      setShowAdvancedFilter(false);
                      setShowAiSearchGuide(true);
                      setIsSearchFocused(true);
                    }}
                    className="shrink-0 h-[32px] px-4 rounded-[16px] flex items-center gap-1.5 text-white text-[13px] font-medium"
                    style={{ background: 'linear-gradient(135deg, #6366F1, #06B6D4)' }}
                  >
                    <img src="/ai-search-icon.svg?v=3" alt="AI" width={16} height={16} className="shrink-0" />
                    发起AI搜索
                  </button>
                  <span className="text-[12px] text-[#A1A7B3]">描述您的查询诉求，AI为您匹配合适的筛选条件</span>
                </div>
                )}
                <div className="grid grid-cols-4 gap-6">
                  {FILTER_CATEGORIES.map((category) => (
                    <div key={category.title}>
                      <div className="text-[13px] text-[#6F7785] mb-3">{category.title}</div>
                      <div className="space-y-2 max-h-[280px] overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]">
                        {category.fields.map((field) => (
                          <button
                            key={field.key}
                            onClick={() => {
                              // 添加筛选条件并关闭面板
                              const inputFieldLabels = getInputFieldLabels();
                              const newCondition: FilterCondition = {
                                id: generateId(),
                                fieldKey: field.fieldKey,
                                fieldLabel: field.label,
                                dataKey: field.key,
                                operator: '=',
                                value: '',
                                step: 'value' as const,
                                options: field.options,
                                type: field.type as 'input' | 'select',
                                inputFields: field.type === 'input' ? inputFieldLabels : undefined,
                              };
                              const newId = generateId();
                              setFilterConditions(prev => [...prev, { ...newCondition, id: newId }]);
                              setShowAdvancedFilter(false);
                              // 自动激活条件，使输入框获得焦点
                              setActiveConditionId(newId);
                              // 如果是选择类筛选项，自动弹出选择下拉框
                              if (field.type === 'select' && field.options && field.options.length > 0) {
                                setTimeout(() => {
                                  setSelectedValue('');
                                  setShowValueSelect(true);
                                }, 0);
                              }
                            }}
                            className="w-[214px] h-[32px] px-3 py-1 rounded flex items-center gap-2 transition-colors text-left bg-white border border-[#D3D7DE] hover:border-[#1C6EFF]"
                          >
                            {field.type === 'input' ? (
                              <img src="/input-icon.svg" alt="输入" className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                              <img src="/select-icon.svg" alt="选择" className="w-3.5 h-3.5 shrink-0" />
                            )}
                            <div className="flex items-center gap-1 overflow-hidden flex-1 min-w-0">
                              <span className="text-[12px] text-[#2F3540] truncate shrink-0">{field.label}</span>
                              <span className="text-[11px] text-[#A1A7B3] shrink-0">({field.fieldKey})</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* 展开更多筛选内容 */}
                {showMoreFilters && (
                  <div className="mt-4">
                    {/* 收起按钮 - 在三列上方 */}
                    <div className="mb-3 flex items-center justify-end">
                      <div className="flex-1 h-px bg-[#E1E5EB] mr-4" />
                      <button
                        onClick={() => setShowMoreFilters(!showMoreFilters)}
                        className="flex items-center gap-1 text-[13px] text-[#1C6EFF] hover:text-[#1458CC]"
                      >
                        <span>收起</span>
                        <svg
                          className="w-4 h-4 transition-transform"
                          style={{ transform: 'rotate(0deg)' }}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <polyline points="18 15 12 9 6 15" />
                        </svg>
                      </button>
                    </div>
                    {/* 更多分组 - 与上方四列对齐（第四列空出） */}
                    <div className="grid grid-cols-4 gap-6">
                      {MORE_FILTER_CATEGORIES.map((category) => (
                        <div key={category.title}>
                          <div className="text-[12px] text-[#6F7785] mb-2">{category.title}</div>
                          <div className="space-y-2 max-h-[280px] overflow-y-auto overflow-x-hidden [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]">
                            {category.fields.map((field) => (
                              <button
                                key={field.key}
                                onClick={() => {
                                  // 添加筛选条件并关闭面板
                                  const inputFieldLabels = getInputFieldLabels();
                                  const newCondition: FilterCondition = {
                                    id: generateId(),
                                    fieldKey: field.fieldKey,
                                    fieldLabel: field.label,
                                    dataKey: field.key,
                                    operator: '=',
                                    value: '',
                                    step: 'value' as const,
                                    options: field.options,
                                    type: field.type as 'input' | 'select',
                                    inputFields: field.type === 'input' ? inputFieldLabels : undefined,
                                  };
                                  const newId = generateId();
                                  setFilterConditions(prev => [...prev, { ...newCondition, id: newId }]);
                                  setShowAdvancedFilter(false);
                                  // 自动激活条件，使输入框获得焦点
                                  setActiveConditionId(newId);
                                  // 如果是选择类筛选项，自动弹出选择下拉框
                                  if (field.type === 'select' && field.options && field.options.length > 0) {
                                    setTimeout(() => {
                                      setSelectedValue('');
                                      setShowValueSelect(true);
                                    }, 0);
                                  }
                                }}
                                className="w-[214px] h-[32px] px-3 py-1 rounded flex items-center gap-2 transition-colors text-left bg-white border border-[#D3D7DE] hover:border-[#1C6EFF]"
                              >
                                {field.type === 'input' ? (
                                  <img src="/input-icon.svg" alt="输入" className="w-3.5 h-3.5 shrink-0" />
                                ) : (
                                  <img src="/select-icon.svg" alt="选择" className="w-3.5 h-3.5 shrink-0" />
                                )}
                                <div className="flex items-center gap-1 overflow-hidden flex-1 min-w-0">
                                  <span className="text-[12px] text-[#2F3540] truncate shrink-0">{field.label}</span>
                                  <span className="text-[11px] text-[#A1A7B3] shrink-0">({field.fieldKey})</span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 未展开时的更多按钮 */}
                {!showMoreFilters && (
                  <div className="mt-4 flex items-center justify-end">
                    <div className="flex-1 h-px bg-[#E1E5EB] mr-4" />
                    <button
                      onClick={() => setShowMoreFilters(!showMoreFilters)}
                      className="flex items-center gap-1 text-[13px] text-[#1C6EFF] hover:text-[#1458CC]"
                    >
                      <span>更多</span>
                      <svg
                        className="w-4 h-4 transition-transform rotate-180"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="18 15 12 9 6 15" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
            )
          )}

          {/* 搜索建议下拉框 */}
          {showSearchSuggestions && searchInput && (
            filterPanelVariant === 'basic' ? (
              /* 基础样式 - 使用BASIC_FILTER_OPTIONS的搜索建议 */
              <div ref={searchSuggestionsRef} className="absolute top-full left-0 mt-1 w-[400px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50">
                <div className="max-h-[280px] overflow-y-auto [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]">
                  {/* 关键字搜索建议 */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleKeywordSuggestionSelect('all');
                      setShowSearchSuggestions(false);
                    }}
                    className="w-full text-left group"
                  >
                    <div className="px-4 pt-1.5 pb-0.5 text-[12px] text-[#2F3540] group-hover:bg-[#F7F9FC] transition-colors">
                      以"关键字：{searchInput}"搜索
                    </div>
                    {/* 说明文字 */}
                    <div className="px-4 pb-1.5 text-[11px] text-[#A1A7B3] group-hover:text-[#6F7785] group-hover:bg-[#F7F9FC] transition-colors truncate">
                      支持范围：{BASIC_FILTER_OPTIONS.map(f => f.label).join('、')}
                    </div>
                    {/* 分割线 */}
                    <div className="border-t border-[#E1E5EB]" />
                  </button>
                  {/* 基础样式筛选项搜索建议 */}
                  {BASIC_FILTER_OPTIONS.map(option => (
                    <button
                      key={option.key}
                      onClick={(e) => {
                        e.stopPropagation();
                        const newCondition: FilterCondition = {
                          id: generateId(),
                          fieldKey: option.key,
                          fieldLabel: option.label,
                          dataKey: option.key,
                          operator: '=',
                          value: searchInput,
                          step: 'value' as const,
                          type: 'input',
                        };
                        setFilterConditions(prev => [...prev, newCondition]);
                        setShowSearchSuggestions(false);
                        setKeywordInput('');
                        setSearchInput('');
                        handleSearch();
                      }}
                      className="w-full px-4 py-2 text-left text-[12px] text-[#2F3540] hover:bg-[#F7F9FC] transition-colors"
                    >
                      以"{option.label}：{searchInput}"搜索
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              /* 筛选面板样式 - 使用FILTER_CATEGORIES的搜索建议 */
            <div ref={searchSuggestionsRef} className="absolute top-full left-0 mt-1 w-[400px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50">
              <div className="max-h-[280px] overflow-y-auto [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]">
                {/* 关键字搜索建议 */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleKeywordSuggestionSelect('all');
                    setShowSearchSuggestions(false);
                  }}
                  className="w-full text-left group"
                >
                  <div className="px-4 pt-1.5 pb-0.5 text-[12px] text-[#2F3540] group-hover:bg-[#F7F9FC] transition-colors">
                    以"关键字：{searchInput}"搜索
                  </div>
                  {/* 说明文字 */}
                  <div className="px-4 pb-1.5 text-[11px] text-[#A1A7B3] group-hover:text-[#6F7785] group-hover:bg-[#F7F9FC] transition-colors truncate">
                    支持范围：{FILTER_CATEGORIES.flatMap(c => c.fields.filter(f => f.type === 'input')).map(f => f.label).join('、')}
                  </div>
                  {/* 分割线 */}
                  <div className="border-t border-[#E1E5EB]" />
                </button>
                {/* 输入类筛选项搜索建议 */}
                {FILTER_CATEGORIES.flatMap(category => 
                  category.fields.filter(field => field.type === 'input').map(field => (
                    <button
                      key={field.key}
                      onClick={(e) => {
                        e.stopPropagation();
                        // 添加该筛选项并设置值
                        const inputFieldLabels = getInputFieldLabels();
                        const newCondition: FilterCondition = {
                          id: generateId(),
                          fieldKey: field.fieldKey,
                          fieldLabel: field.label,
                          dataKey: field.key,
                          operator: '=',
                          value: searchInput,
                          step: 'value' as const,
                          type: 'input',
                          inputFields: inputFieldLabels,
                        };
                        setFilterConditions(prev => [...prev, newCondition]);
                        setShowSearchSuggestions(false);
                        setKeywordInput('');
                        setSearchInput('');
                        handleSearch();
                      }}
                      className="w-full px-4 py-2 text-left text-[12px] text-[#2F3540] hover:bg-[#F7F9FC] transition-colors"
                    >
                      以"{field.label}：{searchInput}"搜索
                    </button>
                  ))
                )}
              </div>
            </div>
            )
          )}


          {/* AI搜索指引下拉框 */}
          {showAiSearchGuide && isAiSearchActive && !aiSearchLoading && aiSearchParsedConditions.length === 0 && !aiSearchNoResult && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-[#E1E5EB] rounded-[2px] shadow-[0_4px_16px_rgba(30,35,43,0.14)] z-50" style={{ width: '100%' }}>
              <div className="p-4">
                <div className="text-[12px] text-[#454C59] mb-3">描述查询需求，AI 智能匹配筛选条件，如：</div>
                <div className="space-y-2">
                  {['爆破攻击场景：首个终端、首个地点爆破1次后登录成功', '终端失陷场景：常用终端、常用地点访问蜜罐应用', '账号失陷场景：首个终端、首个地点正常登录上线', '出差场景：常用终端、首个地点正常登录上线'].map((example) => (
                    <div
                      key={example}
                      className="flex items-center justify-between bg-[#F7F9FC] px-3 py-2.5 rounded-[2px] cursor-pointer hover:bg-[#EDF1F7] transition-colors group"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setAiSearchInput(example);
                        setIsAiSearchEditing(true);
                        handleAiSearchSubmit(example);
                      }}
                    >
                      <span className="text-[12px] text-[#2F3540] group-hover:text-[#1C6EFF] transition-colors">{example}</span>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="shrink-0 ml-2 text-[#6F7785] group-hover:text-[#1C6EFF] transition-colors">
                        <path d="M4.5 2.5L8 6L4.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AI搜索加载中 */}
          {aiSearchLoading && isAiSearchActive && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-[#E1E5EB] rounded-[2px] shadow-[0_4px_16px_rgba(30,35,43,0.14)] z-50" style={{ width: '100%' }}>
              <div className="p-4 flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-[#1C6EFF] border-t-transparent rounded-full animate-spin" />
                <span className="text-[12px] text-[#6F7785]">AI 正在解析查询语句...</span>
              </div>
            </div>
          )}

          {/* AI搜索无匹配结果 */}
          {!aiSearchLoading && aiSearchNoResult && isAiSearchActive && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-[#E1E5EB] rounded-[2px] shadow-[0_4px_16px_rgba(30,35,43,0.14)] z-50" style={{ width: '100%' }}>
              <div className="p-4 flex items-center justify-center">
                <span className="text-[12px] text-[#6F7785]">未匹配到已知场景，请尝试更具体的描述，如"爆破攻击"、"出差"等</span>
              </div>
            </div>
          )}

          {/* AI搜索解析结果下拉框 */}
          {!aiSearchLoading && aiSearchParsedConditions.length > 0 && isAiSearchActive && (
            <div className="absolute top-full left-0 mt-1 bg-white border border-[#E1E5EB] rounded-[2px] shadow-[0_4px_16px_rgba(30,35,43,0.14)] z-50" style={{ width: '100%' }}>
              <div className="p-4">
                <div className="text-[12px] text-[#454C59] mb-3">AI 已解析以下筛选条件：</div>
                <div className="flex flex-wrap gap-2">
                  {aiSearchParsedConditions.map((cond, index) => (
                    <div key={index} className="inline-flex items-center gap-1.5 bg-[#F7F9FC] border border-[#E1E5EB] rounded-[2px] px-2.5 py-1.5 text-[12px]">
                      <span className="text-[#1C6EFF]">{cond.fieldLabel}</span>
                      <span className="text-[#6F7785]">{getOperatorDisplayLabel(cond.operator)}</span>
                      <span className="text-[#2F3540]">{cond.value || (cond.operator === 'is null' ? '为空' : cond.operator === 'is not null' ? '不为空' : '')}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-end gap-2 mt-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAiSearchConfirm();
                    }}
                    onMouseDown={(e) => e.stopPropagation()}
                    className="px-3 py-1.5 text-[12px] text-white bg-[#1C6EFF] rounded-[2px] hover:bg-[#1458CC] transition-colors"
                  >
                    确认应用
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAiSearchCancel();
                    }}
                    onMouseDown={(e) => e.stopPropagation()}
                    className="px-3 py-1.5 text-[12px] text-[#6F7785] border border-[#D3D7DE] rounded-[2px] hover:bg-[#F7F9FC] transition-colors"
                  >
                    取消
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 运算符选择 - 只有在不是选择类筛选项且用户点击运算符时才显示 */}
          {activeConditionId && showOperatorDropdown && !showValueSelect && (
            <div 
              ref={operatorDropdownRef}
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute top-full left-0 mt-1 w-[130px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50"
            >
              <div className="py-1">
                {OPERATORS.map((operator) => (
                  <button
                    key={operator.value}
                    onClick={() => handleOperatorSelect(activeConditionId, operator)}
                    className="w-full px-3 py-1.5 text-left text-[12px] text-[#2F3540] hover:bg-[#F7F9FC] transition-colors"
                  >
                    {operator.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 操作按钮组 */}
        <div className="flex items-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSearch();
            }}
            className="flex items-center justify-center w-8 h-8 bg-[#1C6EFF] hover:bg-[#4FA1FF] transition-colors rounded-r-[2px]"
          >
            <Search className="w-4 h-4 text-white" />
          </button>
          <button
            onClick={handleRefresh}
            className="ml-[8px] flex items-center justify-center w-8 h-8 border border-[#D3D7DE] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors bg-white rounded-[2px]"
          >
            <RefreshCw className="w-4 h-4 text-[#6F7785]" />
          </button>
        </div>
        </div>{/* 浮动容器结束 */}
      </div>

      {/* 数据表格区 */}
      <div className="flex-1 mt-2 px-3 overflow-hidden">
        <div className="h-[420px] rounded-[2px] border border-[#E1E5EB]  bg-white">
          {/* 统一滚动容器 */}
        <div className="overflow-x-auto overflow-y-auto ">
            <table className="border-collapse flex-none" style={{ minWidth: '2200px' }}>
              <colgroup>
                {columns.map((column) => (
                  <col key={column.key} style={{ width: column.width, minWidth: column.width }} />
                ))}
              </colgroup>
              <thead className="flex-none">
                <tr className="h-8 bg-[#EDF1F7]">
                  {columns.map((column, index) => (
                    <th
                      key={column.key}
                      className={cn(
                        "h-8 px-3 text-[12px] font-normal text-[#454C59] bg-[#EDF1F7] border-r border-[#E1E5EB] text-left",
                        index === columns.length - 1 && "border-l-2 border-l-[#E1E5EB]"
                      )}
                    >
                      <span>{column.label}</span>
                    </th>
                  ))}
                </tr>
              </thead>
            </table>
              {/* 表格内容 */}
              <table className="border-collapse" style={{ minWidth: '2200px' }}>
                <colgroup>
                  {columns.map((column) => (
                    <col key={column.key} style={{ width: column.width, minWidth: column.width }} />
                  ))}
                </colgroup>
                <tbody>
                {currentData.map((row, rowIndex) => (
                  <tr
                    key={String(row.id)}
                    className="h-10 hover:bg-[#F7F9FC]"
                  >
                    <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.time}</td>
                    <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.user}</td>
                    <td className="px-3 text-[12px] text-[#6F7785] border-b border-[#E8EAED] bg-white">{row.userAnalysis}</td>
                    <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.organization}</td>
                    <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.userDirectory}</td>
                    <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.terminal}</td>
                    <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.terminalAnalysis}</td>
                    <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.macAddress}</td>
                    <td className="px-3 text-[12px] text-[#6F7785] border-b border-[#E8EAED] bg-white">{row.assetType}</td>
                    <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.clientIp}</td>
                    <td className="px-3 text-[12px] text-[#6F7785] border-b border-[#E8EAED] bg-white">{row.ipAnalysis}</td>
                    <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.ipLocation}</td>
                    <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.loginLocationAnalysis}</td>
                    <td className="px-3 text-[12px] text-[#6F7785] border-b border-[#E8EAED] bg-white">{row.proxyIp}</td>
                    <td className="px-3 text-[12px] border-b border-[#E8EAED] bg-white">
                      <span className="text-[#2F3540]">{row.operationType}</span>
                      {row.isSecurityLog && (
                        <span className="ml-1 px-1 py-0.5 bg-[#E8F4FF] text-[#1C6EFF] text-[10px] rounded-[2px]">
                          安全日志
                        </span>
                      )}
                    </td>
                    <td className="px-3 text-[12px] border-b border-[#E8EAED] bg-white">
                      <span className={cn(
                        row.result === '成功' ? 'text-[#12A679]' :
                        row.result === '-' ? 'text-[#6F7785]' :
                        'text-[#CF171D]'
                      )}>
                        {row.result}
                      </span>
                    </td>
                    <td className="px-3 text-[12px] border-b border-[#E8EAED] bg-white border-l-2 border-l-[#E1E5EB]">
                      <button className="text-[#1C6EFF] hover:text-[#4FA1FF]">详情</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
          </div>
      </div>

      {/* 分页区 - 右下方 */}
      <div className="flex items-center justify-end gap-4 h-10 px-4 border border-t-0 border-[#E1E5EB] rounded-b-[2px] bg-white mt-[-1px]">
        {/* 左侧：共XX项 */}
        <span className="text-[12px] text-[#6F7785]">共 {totalItems} 项</span>

        {/* 中间：分页按钮 */}
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className={`w-7 h-7 flex items-center justify-center text-[14px] ${currentPage === 1 ? 'text-[#A1A7B3] cursor-not-allowed' : 'text-[#454C59] hover:bg-[#F7F9FC]'}`}
          >
            &lt;
          </button>
          
          {/* 页码 */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).reduce((acc: (number | string)[], pageNum, idx, arr) => {
            // 显示逻辑：首尾页码 + 当前页附近 + 省略号
            if (pageNum === 1 || pageNum === totalPages || (pageNum >= currentPage - 2 && pageNum <= currentPage + 2)) {
              acc.push(pageNum);
            } else if (acc[acc.length - 1] !== '...') {
              acc.push('...');
            }
            return acc;
          }, []).map((pageNum, idx) => (
            typeof pageNum === 'number' ? (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`min-w-[28px] h-7 flex items-center justify-center text-[12px] rounded-full ${currentPage === pageNum ? 'bg-[#1C6EFF] text-white' : 'text-[#454C59] hover:bg-[#F7F9FC]'}`}
              >
                {pageNum}
              </button>
            ) : (
              <span key={`ellipsis-${idx}`} className="w-7 h-7 flex items-center justify-center text-[#A1A7B3]">…</span>
            )
          ))}

          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className={`w-7 h-7 flex items-center justify-center text-[14px] ${currentPage === totalPages ? 'text-[#A1A7B3] cursor-not-allowed' : 'text-[#454C59] hover:bg-[#F7F9FC]'}`}
          >
            &gt;
          </button>
        </div>

        {/* 右侧：每页条数和跳转 */}
        <div className="flex items-center gap-3">
          {/* 每页条数选择 */}
          <div className="flex items-center gap-1.5 text-[12px] text-[#454C59]">
            <span>每页</span>
            <select 
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="w-14 h-7 px-2 border border-[#D3D7DE] rounded-[2px] text-[12px] text-[#454C59] bg-white focus:outline-none focus:border-[#1C6EFF]"
            >
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
            <span>条</span>
          </div>

          {/* 跳转到某页 */}
          <div className="flex items-center gap-1.5 text-[12px] text-[#454C59]">
            <span>前往</span>
            <input 
              type="number"
              min="1"
              max={totalPages}
              value={jumpPage}
              onChange={(e) => setJumpPage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const page = parseInt(jumpPage);
                  if (page >= 1 && page <= totalPages) {
                    setCurrentPage(page);
                  }
                }
              }}
              className="w-14 h-7 px-2 border border-[#D3D7DE] rounded-[2px] text-[12px] text-[#454C59] text-center focus:outline-none focus:border-[#1C6EFF]"
            />
            <span>页</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 基础样式的筛选选项定义（简单下拉单选）
const BASIC_FILTER_OPTIONS = [
  { label: '用户名', key: 'userName' },
  { label: '显示名', key: 'displayName' },
  { label: '所属组织架构', key: 'orgPath' },
  { label: '所属用户目录', key: 'userDir' },
  { label: '资产类型', key: 'assetType' },
  { label: '网站类型', key: 'siteType' },
  { label: '访问控制', key: 'accessControl' },
];


function DemoContent() {
  return (
    <div>
      {/* 标题1：高级搜索（筛选面板） */}
      <div className="mb-6">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">高级搜索（筛选面板）</h3>
        {/* 体验Tips */}
        <div className="mb-3 text-[12px] leading-[20px] text-[#6F7785] bg-[#F7F9FC] rounded-[2px] px-3 py-2">
          <div className="font-semibold text-[#454C59] mb-1">体验Tips:</div>
          <div>1.使用筛选面板：直接点击高级搜索框，在面板中点击筛选项后，录入筛选信息（可切换运算符）。</div>
          <div>2.关键字搜索：直接在框内输入关键字，触发关键字搜索。</div>
        </div>
        <SearchPanelSection filterPanelVariant="filter" enableAiSearch={false} />
      </div>

      {/* 标题2：高级搜索（筛选面板+AI搜索） */}
      <div className="mb-6">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">高级搜索（筛选面板+AI搜索）</h3>
        {/* 体验Tips */}
        <div className="mb-3 text-[12px] leading-[20px] text-[#6F7785] bg-[#F7F9FC] rounded-[2px] px-3 py-2">
          <div className="font-semibold text-[#454C59] mb-1">体验Tips:</div>
          <div>1.使用筛选面板：直接点击高级搜索框，在面板中点击筛选项后，录入筛选信息（可切换运算符）。</div>
          <div>2.关键字搜索：直接在框内输入关键字，触发关键字搜索。</div>
          <div>3.AI 搜索：在筛选面板中点击"AI搜索"，输入自然语言进行检索。</div>
        </div>
        <SearchPanelSection filterPanelVariant="filter" />
      </div>

      {/* 标题3：高级搜索（基础样式） */}
      <div className="mt-6">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">高级搜索（基础样式）</h3>
        <SearchPanelSection filterPanelVariant="basic" />
      </div>
    </div>
  );
}

// Skill/代码块内容（仅代码块，无Skill技能）
function SkillCodeContent() {
  return (
    <div className="space-y-6">
      {/* 一级标题 */}
      <h3 className="text-[16px] leading-[24px] text-[#2F3540] font-semibold">高级搜索（筛选面板）</h3>

      {/* 1. 代码块 */}
      <div>
        <h4 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold inline-flex items-center gap-2">
          1. 代码块
          <span className="relative inline-flex items-center px-2 py-0.5 text-[10px] leading-[14px] font-bold tracking-wide text-white rounded-[4px] bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] select-none" style={{ letterSpacing: '0.5px' }}>
            推荐
          </span>
        </h4>
        <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
          代码块相比技能，能让AI以更少的消耗，更短的时间，更高的精准度制作DEMO。<br />将代码块文档上传后，通过话术&quot;完全复用该代码块文档，不要自己编造，在xxx位置制作一个高级搜索的筛选面板&quot;来实现demo。
        </p>
        <div className="mt-3 flex gap-4">
          {/* 代码块文档下载卡片 */}
          <a
            href="/advanced-search-filter-code.txt"
            download="advanced-search-filter-code.txt"
            className="flex-1 flex items-start gap-3.5 p-4 rounded-lg bg-gradient-to-br from-white to-[#EFF6FF] border border-[#D6E4F7] shadow-none hover:shadow-none hover:border-[#B8D4F5] transition-all cursor-pointer no-underline group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E0ECFF] to-[#C4D9F8] flex items-center justify-center shrink-0">
              <Code2 className="w-[18px] h-[18px] text-[#1C6EFF]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] leading-[21px] text-[#2F3540] font-semibold group-hover:text-[#1C6EFF] transition-colors">代码块文档</div>
              <div className="text-[12px] leading-[20px] text-[#8F959E] mt-0.5">.txt文档，可上传至任意AI工具</div>
            </div>
            <Download className="w-4 h-4 text-[#B0B5BD] group-hover:text-[#1C6EFF] group-hover:translate-y-0.5 shrink-0 mt-1.5 transition-all" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function AdvancedSearchPage() {
  const [activeTab, setActiveTab] = useState('demo');
  const isLoading = useTabLoading(activeTab);
  
  // 页面 Tab 配置
  const pageTabs = [
    { value: 'demo', label: '体验 DEMO' },
    { value: 'design-guide', label: '设计指南' },
    { value: 'skill', label: 'Skill/代码块' },
    { value: 'advantage', label: '优势对比', disabled: true },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* 整个页面为一个大白色卡片 */}
      <div className="bg-white rounded-[2px] flex-1 overflow-auto h-full">
        <PageHeader
          title="高级搜索"
          description="将多个筛选条件集成在一个搜索框里，可以选择或输入不同的筛选类型和对应的选项进行统一搜索，满足多条件联级筛选。"
          tabs={pageTabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        {/* 内容区 */}
        <div className="p-4">
          {isLoading ? (
            <ContentLoading />
          ) : (
            <>
              {activeTab === 'design-guide' && <DesignGuideContent />}
              {activeTab === 'demo' && <DemoContent />}
              {activeTab === 'skill' && <SkillCodeContent />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
