'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { 
  Calendar, 
  RefreshCw, 
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  BookOpen,
  Monitor,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Tab配置
const PAGE_TABS = [
  { value: 'design-guide', label: '设计指南', icon: BookOpen },
  { value: 'demo', label: '体验 DEMO', icon: Monitor },
  { value: 'advantage', label: '优势对比', icon: TrendingUp },
];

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
];

// 搜索字段
const SEARCH_FIELDS = TABLE_COLUMNS.map(col => ({
  key: col.key,
  label: col.label,
}));

// 运算符选项
const OPERATORS = [
  { value: '=', label: '=', description: '等于' },
  { value: '!=', label: '≠', description: '不等于' },
  { value: 'in', label: 'in', description: '包含' },
  { value: 'not in', label: 'not in', description: '不包含' },
  { value: 'is null', label: 'is null', description: '为空' },
  { value: 'is not null', label: 'is not null', description: '不为空' },
];

// 筛选条件类型
interface FilterCondition {
  id: string;
  fieldKey: string;
  fieldLabel: string;
  operator: string;
  value: string;
  step: 'field' | 'operator' | 'value';
}

// 模拟日志数据
const LOG_DATA = [
  {
    id: '1',
    time: '2026-03-23 20:46:58',
    user: 'user1 (user1)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: 'test1',
    terminalAnalysis: '首次登录终端',
    macAddress: 'MO:CK:1B:4F:0E:98',
    assetType: '-',
    clientIp: '1.1.1.1',
    ipAnalysis: '-',
    ipLocation: '美国',
    loginLocationAnalysis: '首次登录地点',
    proxyIp: '-',
    operationType: '登录',
    result: '成功',
    isSecurityLog: false,
  },
  {
    id: '2',
    time: '2026-03-23 20:46:57',
    user: 'user1 (user1)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: 'test1',
    terminalAnalysis: '首次登录终端',
    macAddress: 'MO:CK:1B:4F:0E:98',
    assetType: '-',
    clientIp: '1.1.1.1',
    ipAnalysis: '-',
    ipLocation: '美国',
    loginLocationAnalysis: '首次登录地点',
    proxyIp: '-',
    operationType: '账号在该终端首次登录',
    result: '-',
    isSecurityLog: false,
  },
  {
    id: '3',
    time: '2026-03-23 20:46:57',
    user: 'user1 (user1)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: 'test1',
    terminalAnalysis: '首次登录终端',
    macAddress: 'MO:CK:1B:4F:0E:98',
    assetType: '-',
    clientIp: '1.1.1.1',
    ipAnalysis: '-',
    ipLocation: '美国',
    loginLocationAnalysis: '首次登录地点',
    proxyIp: '-',
    operationType: '账号在该地点首次登录',
    result: '-',
    isSecurityLog: false,
  },
  {
    id: '4',
    time: '2026-03-23 20:46:56',
    user: 'user1 (user1)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: 'test1',
    terminalAnalysis: '-',
    macAddress: 'MO:CK:1B:4F:0E:98',
    assetType: '-',
    clientIp: '1.1.1.1',
    ipAnalysis: '-',
    ipLocation: '美国',
    loginLocationAnalysis: '-',
    proxyIp: '-',
    operationType: '本地密码认证',
    result: '成功',
    isSecurityLog: false,
  },
  {
    id: '5',
    time: '2026-03-23 20:46:56',
    user: 'user1 (user1)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: 'test1',
    terminalAnalysis: '-',
    macAddress: 'MO:CK:1B:4F:0E:98',
    assetType: '-',
    clientIp: '1.1.1.1',
    ipAnalysis: '-',
    ipLocation: '美国',
    loginLocationAnalysis: '-',
    proxyIp: '-',
    operationType: '首次认证爆破 安全日志',
    result: '-',
    isSecurityLog: true,
  },
  {
    id: '6',
    time: '2026-03-23 20:46:56',
    user: 'user1 (user1)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: 'test1',
    terminalAnalysis: '-',
    macAddress: 'MO:CK:1B:4F:0E:98',
    assetType: '-',
    clientIp: '1.1.1.1',
    ipAnalysis: '-',
    ipLocation: '美国',
    loginLocationAnalysis: '-',
    proxyIp: '-',
    operationType: '本地密码认证',
    result: '失败（mock log reason）',
    isSecurityLog: false,
  },
  {
    id: '7',
    time: '2026-03-23 20:46:19',
    user: '1233 (1233)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: '12',
    terminalAnalysis: '授信终端',
    macAddress: 'MO:CK:6B:51:D4:31',
    assetType: '-',
    clientIp: '1.2.3.4',
    ipAnalysis: '-',
    ipLocation: '澳大利亚-昆士兰州',
    loginLocationAnalysis: '首次登录地点',
    proxyIp: '-',
    operationType: '登录',
    result: '成功',
    isSecurityLog: false,
  },
  {
    id: '8',
    time: '2026-03-23 20:46:18',
    user: '1233 (1233)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: '12',
    terminalAnalysis: '授信终端',
    macAddress: 'MO:CK:6B:51:D4:31',
    assetType: '-',
    clientIp: '1.2.3.4',
    ipAnalysis: '-',
    ipLocation: '澳大利亚-昆士兰州',
    loginLocationAnalysis: '首次登录地点',
    proxyIp: '-',
    operationType: '二次认证爆破 安全日志',
    result: '-',
    isSecurityLog: true,
  },
  {
    id: '9',
    time: '2026-03-23 20:46:18',
    user: '1233 (1233)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: '12',
    terminalAnalysis: '授信终端',
    macAddress: 'MO:CK:6B:51:D4:31',
    assetType: '-',
    clientIp: '1.2.3.4',
    ipAnalysis: '-',
    ipLocation: '澳大利亚-昆士兰州',
    loginLocationAnalysis: '首次登录地点',
    proxyIp: '-',
    operationType: '短信认证',
    result: '失败（mock log reason）',
    isSecurityLog: false,
  },
  {
    id: '10',
    time: '2026-03-23 20:46:18',
    user: '1233 (1233)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: '12',
    terminalAnalysis: '授信终端',
    macAddress: 'MO:CK:6B:51:D4:31',
    assetType: '-',
    clientIp: '1.2.3.4',
    ipAnalysis: '-',
    ipLocation: '澳大利亚-昆士兰州',
    loginLocationAnalysis: '首次登录地点',
    proxyIp: '-',
    operationType: '账号在该地点首次登录',
    result: '-',
    isSecurityLog: false,
  },
  {
    id: '11',
    time: '2026-03-23 20:46:17',
    user: '1233 (1233)',
    userAnalysis: '-',
    organization: '/mock/groupPath',
    userDirectory: 'mock',
    terminal: '12',
    terminalAnalysis: '-',
    macAddress: 'MO:CK:6B:51:D4:31',
    assetType: '-',
    clientIp: '1.2.3.4',
    ipAnalysis: '-',
    ipLocation: '澳大利亚-昆士兰州',
    loginLocationAnalysis: '-',
    proxyIp: '-',
    operationType: '本地密码认证',
    result: '失败（mock log reason）',
    isSecurityLog: false,
  },
];

// 生成唯一ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// 根据筛选条件生成匹配的模拟数据
const generateMatchedData = (conditions: FilterCondition[], count: number): typeof LOG_DATA => {
  const matchedData: typeof LOG_DATA = [];
  
  const fieldValueMap: Record<string, string> = {};
  conditions.forEach(c => {
    if (c.fieldKey !== '__keyword__' && c.value) {
      fieldValueMap[c.fieldKey] = c.value;
    }
  });
  
  for (let i = 0; i < count; i++) {
    const template = LOG_DATA[i % LOG_DATA.length];
    const newRow = { ...template };
    
    Object.keys(fieldValueMap).forEach(fieldKey => {
      if (fieldKey in newRow) {
        (newRow as Record<string, unknown>)[fieldKey] = fieldValueMap[fieldKey];
      }
    });
    
    newRow.id = `matched-${generateId()}`;
    
    const date = new Date();
    date.setMinutes(date.getMinutes() - i * 5);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    newRow.time = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    
    matchedData.push(newRow);
  }
  
  return matchedData;
};

// 设计指南内容
function DesignGuideContent() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-[#F7F9FC] rounded-[2px] p-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">组件概述</h3>
        <p className="text-[13px] text-[#6F7785] leading-6">
          高级搜索组件是一种强大的搜索过滤工具，允许用户通过多个条件组合进行精确搜索。
          支持字段选择、运算符配置、值输入等功能，提供灵活的数据筛选能力。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">交互流程</h3>
        
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">1</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">选择字段</p>
              <p className="text-[12px] text-[#6F7785] mt-1">点击搜索框，展开字段下拉列表，选择要搜索的字段</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">2</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">选择运算符</p>
              <p className="text-[12px] text-[#6F7785] mt-1">支持 =、≠、in、not in、is null、is not null 等运算符</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">3</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">输入值</p>
              <p className="text-[12px] text-[#6F7785] mt-1">在输入框中输入搜索值，支持 Enter 键确认</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">4</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">执行搜索</p>
              <p className="text-[12px] text-[#6F7785] mt-1">点击搜索按钮或按 Enter 键执行搜索</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">视觉规范</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">边框颜色</p>
            <div className="flex gap-2">
              <div className="w-6 h-6 border border-[#D3D7DE] rounded-[2px]" title="常规 #D3D7DE"></div>
              <div className="w-6 h-6 border border-[#1C6EFF] bg-[#1C6EFF] rounded-[2px]" title="激活 #1C6EFF"></div>
            </div>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">圆角</p>
            <p className="text-[12px] text-[#2F3540] font-medium">全局锁定 2px</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">筛选标签</p>
            <div className="flex gap-1">
              <span className="px-2 py-0.5 bg-white border border-[#D3D7DE] rounded-[2px] text-[12px] text-[#2F3540]">字段:</span>
              <span className="px-1 py-0.5 text-[12px] text-[#1C6EFF] font-medium">运算符</span>
              <span className="px-2 py-0.5 bg-white border border-[#D3D7DE] rounded-[2px] text-[12px] text-[#2F3540]">值</span>
            </div>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">字号</p>
            <p className="text-[12px] text-[#2F3540]">筛选标签 12px</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 体验DEMO内容
function DemoContent() {
  const [activeTab, setActiveTab] = useState('user-log');
  const [timeQuick, setTimeQuick] = useState('today');
  const [timeRange] = useState('2025-08-01 00:00:00 至 2025-08-01 23:59:59');
  const [tableData, setTableData] = useState(LOG_DATA);
  const [isSearchResult, setIsSearchResult] = useState(false);
  const [filterConditions, setFilterConditions] = useState<FilterCondition[]>([]);
  const [showFieldDropdown, setShowFieldDropdown] = useState(false);
  const [activeConditionId, setActiveConditionId] = useState<string | null>(null);
  const [keywordInput, setKeywordInput] = useState('');
  const [showKeywordDropdown, setShowKeywordDropdown] = useState(false);
  const keywordInputRef = useRef<HTMLInputElement>(null);
  const keywordDropdownRef = useRef<HTMLDivElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const fieldDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideSearchBox = searchBoxRef.current && searchBoxRef.current.contains(target);
      const isInsideFieldDropdown = fieldDropdownRef.current && fieldDropdownRef.current.contains(target);
      const isInsideKeywordDropdown = keywordDropdownRef.current && keywordDropdownRef.current.contains(target);
      
      if (!isInsideSearchBox && !isInsideFieldDropdown && !isInsideKeywordDropdown) {
        setShowFieldDropdown(false);
        setShowKeywordDropdown(false);
        setFilterConditions(prev => prev.filter(c => c.step === 'value' && c.value));
        if (searchBoxRef.current) {
          searchBoxRef.current.blur();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFieldSelect = useCallback((field: typeof SEARCH_FIELDS[0]) => {
    const newCondition: FilterCondition = {
      id: generateId(),
      fieldKey: field.key,
      fieldLabel: field.label,
      operator: '',
      value: '',
      step: 'operator',
    };
    setFilterConditions(prev => [...prev, newCondition]);
    setActiveConditionId(newCondition.id);
    setShowFieldDropdown(false);
  }, []);

  const handleOperatorSelect = useCallback((conditionId: string, operator: typeof OPERATORS[0]) => {
    setFilterConditions(prev =>
      prev.map(c =>
        c.id === conditionId
          ? {
              ...c,
              operator: operator.value,
              step: 'value' as const,
              value: operator.value === 'is null' || operator.value === 'is not null' ? '' : '',
            }
          : c
      )
    );
    if (operator.value === 'is null' || operator.value === 'is not null') {
      setActiveConditionId(null);
    }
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
  }, []);

  const handleRemoveCondition = useCallback((conditionId: string) => {
    setFilterConditions(prev => prev.filter(c => c.id !== conditionId));
  }, []);

  const handleClearAll = useCallback(() => {
    setFilterConditions([]);
    setActiveConditionId(null);
  }, []);

  const handleKeywordInput = useCallback((value: string) => {
    setKeywordInput(value);
    setShowKeywordDropdown(true);
  }, []);

  const handleKeywordSuggestionSelect = useCallback((type: 'all' | 'field', field?: typeof SEARCH_FIELDS[0]) => {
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
            operator: 'in',
            value: keywordInput,
            step: 'value' as const,
          },
        ];
      });
      setKeywordInput('');
      setShowKeywordDropdown(false);
    } else if (type === 'field' && field) {
      setFilterConditions(prev => {
        const existingCondition = prev.find(c => c.fieldKey === field.key);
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
            fieldKey: field.key,
            fieldLabel: field.label,
            operator: '=',
            value: keywordInput,
            step: 'value' as const,
          },
        ];
      });
      setKeywordInput('');
      setShowKeywordDropdown(false);
    }
  }, [keywordInput]);

  const handleAddKeywordFilter = useCallback(() => {
    setKeywordInput('');
    setShowKeywordDropdown(false);
    const existingKeyword = filterConditions.find(c => c.fieldKey === '__keyword__');
    if (!existingKeyword) {
      const newCondition: FilterCondition = {
        id: generateId(),
        fieldKey: '__keyword__',
        fieldLabel: '关键字',
        operator: '',
        value: '',
        step: 'operator',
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
    
    if (completedConditions.length > 0 || keywordCondition || keywordInput) {
      const count = Math.floor(Math.random() * 3) + 3;
      const newData = generateMatchedData(completedConditions, count);
      setTableData(newData);
      setIsSearchResult(true);
    } else {
      setTableData(LOG_DATA);
      setIsSearchResult(false);
    }
    
    setShowKeywordDropdown(false);
    setShowFieldDropdown(false);
  }, [filterConditions, keywordInput]);

  const handleRefresh = useCallback(() => {
    if (isSearchResult) {
      const completedConditions = filterConditions.filter(c => 
        c.fieldKey && c.operator && (c.value || c.operator === 'is null' || c.operator === 'is not null')
      );
      const count = Math.floor(Math.random() * 3) + 3;
      const newData = generateMatchedData(completedConditions, count);
      setTableData(newData);
    } else {
      setTableData(LOG_DATA);
    }
  }, [filterConditions, isSearchResult]);

  const activeCondition = filterConditions.find(c => c.id === activeConditionId);

  return (
    <div className="flex flex-col h-full">
      {/* 分层 Tabs 标题栏 */}
      <div className="flex items-center h-12 px-3 border-b border-[#E1E5EB]">
        <h1 className="text-[16px] font-semibold text-[#2F3540]">零信任安全接入日志</h1>
        <span className="w-[1px] h-4 bg-[#E1E5EB] mx-3" />
        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
          <TabsList className="bg-transparent h-auto p-0 gap-4">
            {LOG_TABS.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                variant="underline"
                className="text-[14px]"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-4 ml-auto">
          <a href="#" className="text-[12px] text-[#1C6EFF] hover:text-[#4FA1FF] transition-colors">
            导出系统日志
          </a>
          <a href="#" className="text-[12px] text-[#1C6EFF] hover:text-[#4FA1FF] transition-colors">
            演示日志生成器
          </a>
        </div>
      </div>

      {/* 操作与筛选区 */}
      <div className="flex items-center gap-2 px-3 pt-2">
        <Button
          variant="outline"
          size="sm"
          className="h-8 px-3 text-[12px] font-normal text-[#2F3540] border-[#D3D7DE] hover:border-[#1C6EFF] hover:text-[#1C6EFF] rounded-[2px] bg-white"
        >
          导出
        </Button>

        <div className="flex items-center h-8 border border-[#D3D7DE] rounded-[2px] overflow-hidden">
          <Select value={timeQuick} onValueChange={setTimeQuick}>
            <SelectTrigger
              size="sm"
              className="h-8 w-[72px] min-w-[72px] text-[12px] rounded-none border-0 bg-white border-r border-[#E5E6EB]"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="rounded-[2px]">
              {TIME_QUICK_OPTIONS.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="text-[12px] h-8 focus:bg-[#E8F4FF] focus:text-[#1C6EFF]"
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center h-8 px-2 gap-2 bg-white">
            <span className="text-[12px] text-[#2F3540] whitespace-nowrap">{timeRange}</span>
            <button className="flex items-center justify-center w-6 h-6 hover:bg-[#F7F9FC] rounded-[2px] transition-colors">
              <Calendar className="w-3.5 h-3.5 text-[#A1A7B3]" />
            </button>
          </div>
        </div>

        {/* 高级搜索框 */}
        <div className="relative flex-1" ref={fieldDropdownRef}>
          <div
            ref={searchBoxRef}
            onClick={() => {
              keywordInputRef.current?.focus();
              setShowKeywordDropdown(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSearch();
              }
            }}
            tabIndex={0}
            className={cn(
              "flex items-center min-h-8 bg-[#F7F8FA] border rounded-[2px]",
              showFieldDropdown || showKeywordDropdown ? "border-[#1C6EFF]" : "border-[#D3D7DE]"
            )}
          >
            <div className="flex flex-wrap items-center gap-1 px-2 py-1 flex-1 min-h-[32px] overflow-hidden">
              {filterConditions.map((condition) => (
                <div
                  key={condition.id}
                  className={cn(
                    "flex items-center h-6 bg-white border rounded-[2px] text-[12px] shrink-0",
                    activeConditionId === condition.id ? "border-[#1C6EFF]" : "border-[#D3D7DE]"
                  )}
                >
                  <span className="px-2 text-[#2F3540] whitespace-nowrap">{condition.fieldLabel}:</span>
                  
                  {condition.step !== 'operator' && condition.operator && (
                    <span className="text-[#1C6EFF] font-medium px-1">
                      {OPERATORS.find(o => o.value === condition.operator)?.label}
                    </span>
                  )}
                  
                  {condition.step === 'value' && condition.operator !== 'is null' && condition.operator !== 'is not null' && (
                    <input
                      type="text"
                      value={condition.value}
                      onChange={(e) => handleValueChange(condition.id, e.target.value)}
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
                      className="w-20 px-1 bg-transparent outline-none text-[#2F3540] placeholder:text-[#A1A7B3]"
                      autoFocus
                    />
                  )}
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveCondition(condition.id);
                    }}
                    className="flex items-center justify-center w-5 h-6 hover:bg-[#F7F9FC] transition-colors"
                  >
                    <X className="w-3 h-3 text-[#A1A7B3] hover:text-[#6F7785]" />
                  </button>
                </div>
              ))}
              
              <div className="flex items-center shrink-0">
                <input
                  ref={keywordInputRef}
                  type="text"
                  value={keywordInput}
                  onChange={(e) => handleKeywordInput(e.target.value)}
                  onFocus={() => setShowKeywordDropdown(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (keywordInput.trim()) {
                        handleKeywordSuggestionSelect('all');
                      } else {
                        handleSearch();
                      }
                    }
                  }}
                  placeholder={filterConditions.length === 0 ? "输入关键字或选择筛选项..." : ""}
                  className={cn(
                    "h-6 px-2 text-[12px] text-[#2F3540] outline-none bg-transparent",
                    filterConditions.length === 0 && "placeholder:text-[#A1A7B3]"
                  )}
                />
              </div>
            </div>
            
            {filterConditions.length > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleClearAll();
                }}
                className="flex items-center justify-center w-8 h-8 hover:bg-[#F7F9FC] transition-colors shrink-0"
                title="清空所有筛选条件"
              >
                <X className="w-4 h-4 text-[#A1A7B3]" />
              </button>
            )}
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleSearch();
              }}
              className="flex items-center justify-center w-8 h-8 bg-[#1C6EFF] hover:bg-[#4FA1FF] transition-colors shrink-0"
            >
              <Search className="w-4 h-4 text-white" />
            </button>
          </div>

          {showKeywordDropdown && (
            <div 
              ref={keywordDropdownRef}
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute top-full left-0 mt-1 w-[320px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50 max-h-[300px] overflow-y-auto"
            >
              <div className="py-1">
                <button
                  onClick={handleAddKeywordFilter}
                  className="w-full px-3 py-2 text-left text-[12px] text-[#2F3540] hover:bg-[#F7F9FC] hover:text-[#1C6EFF] transition-colors"
                >
                  {keywordInput ? (
                    <>以<span className="text-[#1C6EFF] font-medium">关键字</span>筛选项&quot;<span className="text-[#1C6EFF] font-medium">{keywordInput}</span>&quot;搜索</>
                  ) : (
                    <>关键字</>
                  )}
                </button>
                
                {SEARCH_FIELDS.map((field) => (
                  <button
                    key={field.key}
                    onClick={() => handleKeywordSuggestionSelect('field', field)}
                    className="w-full px-3 py-2 text-left text-[12px] text-[#2F3540] hover:bg-[#F7F9FC] hover:text-[#1C6EFF] transition-colors"
                  >
                    {keywordInput ? (
                      <>以<span className="text-[#1C6EFF] font-medium">{field.label}</span>筛选项&quot;<span className="text-[#1C6EFF] font-medium">{keywordInput}</span>&quot;搜索</>
                    ) : (
                      <>{field.label}</>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {showFieldDropdown && (
            <div 
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute top-full left-0 mt-1 w-[280px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50 max-h-[300px] overflow-y-auto"
            >
              <div className="py-1">
                {SEARCH_FIELDS.map((field) => (
                  <button
                    key={field.key}
                    onClick={() => handleFieldSelect(field)}
                    className="w-full px-3 py-2 text-left text-[12px] text-[#2F3540] hover:bg-[#F7F9FC] hover:text-[#1C6EFF] transition-colors"
                  >
                    {field.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeCondition && activeCondition.step === 'operator' && (
            <div 
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute top-full left-0 mt-1 w-[200px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50"
            >
              <div className="py-1">
                {OPERATORS.map((operator) => (
                  <button
                    key={operator.value}
                    onClick={() => handleOperatorSelect(activeCondition.id, operator)}
                    className="w-full px-3 py-2 text-left text-[12px] text-[#2F3540] hover:bg-[#F7F9FC] hover:text-[#1C6EFF] transition-colors flex items-center justify-between"
                  >
                    <span className="font-medium">{operator.label}</span>
                    <span className="text-[#A1A7B3]">{operator.description}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          onClick={handleRefresh}
          className="flex items-center justify-center w-8 h-8 border border-[#D3D7DE] rounded-[2px] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors bg-white"
        >
          <RefreshCw className="w-4 h-4 text-[#6F7785]" />
        </button>
      </div>

      {/* 数据表格区 */}
      <div className="flex-1 mt-2 px-3 overflow-hidden">
        <div className="h-full border border-[#E1E5EB] rounded-[2px] overflow-hidden flex flex-col">
          <div className="flex-1 overflow-x-scroll overflow-y-auto [&::-webkit-scrollbar]:h-[8px] [&::-webkit-scrollbar-track]:bg-[#F7F9FC] [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[4px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]">
            <table className="border-separate border-spacing-0" style={{ minWidth: '2200px' }}>
              <thead className="sticky top-0 z-10">
                <tr className="h-8 bg-[#EDF1F7]">
                  {TABLE_COLUMNS.map((column, index) => (
                    <th
                      key={column.key}
                      className={cn(
                        "h-8 px-3 text-[12px] font-normal text-[#454C59] bg-[#EDF1F7]",
                        "border-r border-[#E1E5EB]",
                        "text-left",
                        index === 0 && "pl-4 sticky left-0 z-20 bg-[#EDF1F7]"
                      )}
                      style={{ width: column.width, minWidth: column.width }}
                    >
                      <div className="flex items-center gap-1">
                        <span>{column.label}</span>
                        <ArrowUpDown className="w-3 h-3 text-[#A1A7B3]" />
                      </div>
                    </th>
                  ))}
                  <th
                    className="h-8 px-3 text-[12px] font-normal text-[#454C59] bg-[#EDF1F7] text-left sticky right-0 z-20 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[8px] before:shadow-[-4px_0_8px_rgba(0,0,0,0.08)] before:content-['']"
                    style={{ width: 100, minWidth: 100 }}
                  >
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row) => (
                  <tr
                    key={row.id}
                    className="h-10 hover:bg-[#F7F9FC] border-b border-[#E1E5EB] last:border-b-0"
                  >
                    <td className="pl-4 pr-3 text-[12px] text-[#2F3540] bg-white sticky left-0 z-10">
                      {row.time}
                    </td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.user}</td>
                    <td className="px-3 text-[12px] text-[#6F7785]">{row.userAnalysis}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.organization}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.userDirectory}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.terminal}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.terminalAnalysis}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.macAddress}</td>
                    <td className="px-3 text-[12px] text-[#6F7785]">{row.assetType}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.clientIp}</td>
                    <td className="px-3 text-[12px] text-[#6F7785]">{row.ipAnalysis}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.ipLocation}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.loginLocationAnalysis}</td>
                    <td className="px-3 text-[12px] text-[#6F7785]">{row.proxyIp}</td>
                    <td className="px-3 text-[12px]">
                      <span className="text-[#2F3540]">{row.operationType}</span>
                      {row.isSecurityLog && (
                        <span className="ml-1 px-1 py-0.5 bg-[#E8F4FF] text-[#1C6EFF] text-[10px] rounded-[2px]">
                          安全日志
                        </span>
                      )}
                    </td>
                    <td className="px-3 text-[12px]">
                      <span className={cn(
                        row.result === '成功' ? 'text-[#12A679]' :
                        row.result === '-' ? 'text-[#6F7785]' :
                        'text-[#CF171D]'
                      )}>
                        {row.result}
                      </span>
                    </td>
                    <td className="px-3 text-[12px] bg-white sticky right-0 z-10 relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[8px] before:shadow-[-4px_0_8px_rgba(0,0,0,0.08)] before:content-['']">
                      <div className="flex items-center gap-2">
                        <button className="text-[#1C6EFF] hover:text-[#4FA1FF] transition-colors">
                          详情
                        </button>
                        <button className="text-[#1C6EFF] hover:text-[#4FA1FF] transition-colors">
                          行为洞察
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 分页区 */}
      <div className="flex items-center justify-end h-10 px-3 border-t border-[#E1E5EB]">
        <div className="flex items-center gap-3">
          <span className="text-[12px] text-[#6F7785]">共{tableData.length}项</span>
          
          <div className="flex items-center gap-1">
            <button className="w-7 h-7 flex items-center justify-center text-[#A1A7B3] cursor-not-allowed">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-7 h-7 flex items-center justify-center bg-[#1C6EFF] text-white rounded-[2px] text-[12px]">
              1
            </button>
            <button className="w-7 h-7 flex items-center justify-center text-[#A1A7B3] cursor-not-allowed">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[12px] text-[#6F7785]">每页</span>
            <Select defaultValue="100">
              <SelectTrigger
                size="sm"
                className="h-7 w-[60px] text-[12px] rounded-[2px] border-[#D3D7DE]"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-[2px]">
                <SelectItem value="50" className="text-[12px] h-7">50</SelectItem>
                <SelectItem value="100" className="text-[12px] h-7">100</SelectItem>
                <SelectItem value="200" className="text-[12px] h-7">200</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[12px] text-[#6F7785]">前往</span>
            <input
              type="text"
              defaultValue="1"
              className="w-10 h-7 px-2 text-[12px] text-center border border-[#D3D7DE] rounded-[2px] focus:border-[#1C6EFF] focus:outline-none"
            />
            <span className="text-[12px] text-[#6F7785]">页</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 优势对比内容
function AdvantageContent() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-[#F7F9FC] rounded-[2px] p-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">组件优势</h3>
        <p className="text-[13px] text-[#6F7785] leading-6">
          高级搜索组件提供了一种灵活、高效的数据筛选方案，帮助用户快速定位目标数据。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">功能对比</h3>
        <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#EDF1F7]">
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">功能特性</th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">高级搜索</th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">普通搜索</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E5EB]">
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">多条件组合</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">不支持</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">运算符选择</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持 =、≠、in、not in 等</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">仅支持模糊匹配</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">字段筛选</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持全部字段</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">仅关键字</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">空值筛选</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持 is null/is not null</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">不支持</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">可视化标签</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持条件标签展示</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">不支持</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">使用场景</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">日志审计</h4>
            <p className="text-[12px] text-[#6F7785]">多维度筛选日志，快速定位异常事件</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">数据查询</h4>
            <p className="text-[12px] text-[#6F7785]">复杂条件组合，精确筛选目标数据</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">报表统计</h4>
            <p className="text-[12px] text-[#6F7785]">灵活的数据过滤，精准统计数据</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">运营分析</h4>
            <p className="text-[12px] text-[#6F7785]">多维度数据分析，洞察业务趋势</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdvancedSearchPage() {
  const [activeTab, setActiveTab] = useState('design-guide');

  return (
    <>
      {/* 标题栏 */}
      <div className="h-12 flex items-center px-3 box-border border-b border-[#E1E5EB]">
        <h1 className="text-[16px] font-semibold text-[#2F3540]">高级搜索</h1>
      </div>

      {/* 页面 Tab */}
      <div className="px-3 pt-3">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-[#F7F9FC] rounded-[2px] p-1">
            {PAGE_TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <TabsTrigger
                  key={tab.value}
                  value={tab.value}
                  className="data-[state=active]:bg-white data-[state=active]:text-[#1C6EFF] data-[state=active]:shadow-sm"
                >
                  <Icon className="w-4 h-4 mr-1.5" />
                  {tab.label}
                </TabsTrigger>
              );
            })}
          </TabsList>

          <TabsContent value="design-guide" className="mt-4">
            <DesignGuideContent />
          </TabsContent>

          <TabsContent value="demo" className="mt-0">
            <div className="-mx-3">
              <DemoContent />
            </div>
          </TabsContent>

          <TabsContent value="advantage" className="mt-4">
            <AdvantageContent />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
