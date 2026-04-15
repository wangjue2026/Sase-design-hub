'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { 
  Calendar, 
  RefreshCw, 
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Search,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// 日志类型标签页
const LOG_TABS = [
  { value: 'file-investigation', label: '文件调查日志' },
  { value: 'file-send', label: '文件外发' },
  { value: 'operation-audit', label: '操作审计' },
  { value: 'instant-messaging', label: '即时通讯' },
  { value: 'external-device', label: '外接设备' },
  { value: 'file-decrypt', label: '文件解密' },
  { value: 'ai-chat', label: 'AI 会话Beta' },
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
  { key: 'time', label: '发生时间', width: 180 },
  { key: 'user', label: '用户', width: 140 },
  { key: 'organization', label: '组织架构', width: 120 },
  { key: 'userDirectory', label: '所属用户目录', width: 120 },
  { key: 'fileName', label: '文件名', width: 200 },
  { key: 'sensitiveData', label: '敏感数据', width: 220 },
  { key: 'fileSource', label: '文件来源', width: 200 },
  { key: 'receiver', label: '接收对象', width: 180 },
];

// 搜索字段（排除操作列）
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

// 日志数据类型
interface LogDataItem {
  id: string;
  time: string;
  user: string;
  organization: string;
  userDirectory: string;
  fileName: string;
  sensitiveData: string;
  fileSource: string;
  receiver: string;
  hasFlowChart: boolean;
}

// 基础数据池，用于生成匹配的模拟数据
const DATA_POOL = {
  users: [
    '张三(zhangsan)',
    '李四(lisi)',
    '王五(wangwu)',
    '赵六(zhaoliu)',
    '钱七(qianqi)',
    '孙八(sunba)',
    '周九(zhoujiu)',
    '吴十(wushi)',
  ],
  organizations: ['/研发部门', '/生产部门', '/营销部门', '/行政部门', '/人力资源部'],
  fileNames: [
    '内部文档.docx',
    '项目报告.pdf',
    '客户资料.xlsx',
    '技术方案.txt',
    '财务报表.xlsx',
    '合同文件.pdf',
    '设计稿.psd',
    '源代码.zip',
  ],
  sensitiveDataOptions: [
    '内部数据',
    '客户信息',
    '财务数据',
    '员工薪资',
    '商业机密',
    '技术文档',
    '设计方案',
    '战略规划',
  ],
  fileSources: ['本地文件', 'https://www.wenshushu.cn', 'https://drive.google.com', '邮件附件', 'U盘'],
  receivers: [
    '同事A',
    '外部客户',
    '供应商',
    'wenshushu.cn',
    'doubao.com',
    '-',
  ],
};

// 生成匹配搜索条件的随机数据
function generateMatchedData(
  conditions: FilterCondition[],
  count: number = 4
): LogDataItem[] {
  const results: LogDataItem[] = [];

  for (let i = 0; i < count; i++) {
    const item: LogDataItem = {
      id: `generated-${Date.now()}-${i}`,
      time: `2026-04-0${3 + i} ${String(10 + i).padStart(2, '0')}:${String(5 * i).padStart(2, '0')}:${String(10 + i * 7).padStart(2, '0')}`,
      user: DATA_POOL.users[Math.floor(Math.random() * DATA_POOL.users.length)],
      organization: DATA_POOL.organizations[Math.floor(Math.random() * DATA_POOL.organizations.length)],
      userDirectory: '-',
      fileName: DATA_POOL.fileNames[Math.floor(Math.random() * DATA_POOL.fileNames.length)],
      sensitiveData: DATA_POOL.sensitiveDataOptions[Math.floor(Math.random() * DATA_POOL.sensitiveDataOptions.length)],
      fileSource: DATA_POOL.fileSources[Math.floor(Math.random() * DATA_POOL.fileSources.length)],
      receiver: DATA_POOL.receivers[Math.floor(Math.random() * DATA_POOL.receivers.length)],
      hasFlowChart: Math.random() > 0.5,
    };

    // 根据搜索条件设置特定字段值
    conditions.forEach((condition) => {
      if (!condition.value && condition.operator !== 'is null' && condition.operator !== 'is not null') return;

      // 处理关键字搜索 - 模糊匹配
      if (condition.fieldKey === '__keyword__') {
        const keyword = condition.value;
        // 随机将关键字注入到某个字段中
        const fieldIndex = Math.floor(Math.random() * 5);
        switch (fieldIndex) {
          case 0:
            item.user = `${keyword}(${keyword})`;
            break;
          case 1:
            item.fileName = `${keyword}_文档.pdf`;
            break;
          case 2:
            item.sensitiveData = `${keyword}数据`;
            break;
          case 3:
            item.receiver = keyword;
            break;
          case 4:
            item.organization = `/${keyword}部门`;
            break;
        }
        return;
      }

      switch (condition.fieldKey) {
        case 'user':
          // 匹配用户字段
          if (condition.operator === '=' || condition.operator === 'in') {
            item.user = `${condition.value}(${condition.value})`;
          }
          break;
        case 'sensitiveData':
          // 匹配敏感数据字段
          if (condition.operator === '=' || condition.operator === 'in') {
            item.sensitiveData = condition.value;
          }
          break;
        case 'organization':
          if (condition.operator === '=' || condition.operator === 'in') {
            item.organization = condition.value;
          }
          break;
        case 'fileName':
          if (condition.operator === '=' || condition.operator === 'in') {
            item.fileName = condition.value;
          }
          break;
        case 'fileSource':
          if (condition.operator === '=' || condition.operator === 'in') {
            item.fileSource = condition.value;
          }
          break;
        case 'receiver':
          if (condition.operator === '=' || condition.operator === 'in') {
            item.receiver = condition.value;
          }
          break;
      }
    });

    results.push(item);
  }

  return results;
}

// 模拟日志数据
const LOG_DATA = [
  {
    id: '1',
    time: '2026-04-02 00:00:21',
    user: '14411 (熊嘉玉)',
    organization: '/生产部门',
    userDirectory: '-',
    fileName: '敏感文件.txt',
    sensitiveData: 'L4 内部数据、L1 1、L1 个人信息',
    fileSource: 'https://www.wenshushu....',
    receiver: '陈建宇(477194356)',
    hasFlowChart: true,
  },
  {
    id: '2',
    time: '2026-04-02 00:00:20',
    user: '79070 (秦令美)',
    organization: '/研发部门',
    userDirectory: '-',
    fileName: '个人资料.7z',
    sensitiveData: 'L4 UEM外发管控 +3',
    fileSource: 'https://view.officeapps.li...',
    receiver: '-',
    hasFlowChart: true,
  },
  {
    id: '3',
    time: '2026-04-02 00:00:17',
    user: '79070 (秦令美)',
    organization: '/研发部门',
    userDirectory: '-',
    fileName: '个人资料.7z',
    sensitiveData: 'L4 书晗的测试数据 +2',
    fileSource: '本地文件',
    receiver: 'wenshushu.cn',
    hasFlowChart: true,
  },
  {
    id: '4',
    time: '2026-04-02 00:00:17',
    user: '79070 (秦令美)',
    organization: '/研发部门',
    userDirectory: '-',
    fileName: '个人资料.7z',
    sensitiveData: 'L4 书晗的测试数据、L1 1 +1',
    fileSource: '本地文件',
    receiver: 'wenshushu.cn',
    hasFlowChart: true,
  },
  {
    id: '5',
    time: '2026-04-02 00:00:16',
    user: '14411 (熊嘉玉)',
    organization: '/生产部门',
    userDirectory: '-',
    fileName: '个人资料.7z',
    sensitiveData: 'L4 书晗的测试数据、L1 1 +1',
    fileSource: '本地文件',
    receiver: '-',
    hasFlowChart: true,
  },
  {
    id: '6',
    time: '2026-04-02 00:00:12',
    user: '14411 (熊嘉玉)',
    organization: '/生产部门',
    userDirectory: '-',
    fileName: 'sangfor_pip.py',
    sensitiveData: '-',
    fileSource: '-',
    receiver: '普通群(51488866289)',
    hasFlowChart: false,
  },
  {
    id: '7',
    time: '2026-04-02 00:00:10',
    user: '79070 (秦令美)',
    organization: '/研发部门',
    userDirectory: '-',
    fileName: 'D:/goproject/fynede...',
    sensitiveData: '-',
    fileSource: '-',
    receiver: 'https://github.com/yangyan...',
    hasFlowChart: false,
  },
  {
    id: '8',
    time: '2026-04-02 00:00:10',
    user: '95663 (贺海女)',
    organization: '/营销部门',
    userDirectory: '-',
    fileName: '汇澜-广东省封开县人...',
    sensitiveData: 'L4 UEM外发管控、L4 内部数据 +4',
    fileSource: '-',
    receiver: 'doubao.com/chat/171351962...',
    hasFlowChart: false,
  },
  {
    id: '9',
    time: '2026-04-02 00:00:09',
    user: '36097 (孟念真)',
    organization: '/行政部门',
    userDirectory: '-',
    fileName: '凡亿Allegro Skill封装...',
    sensitiveData: 'L2 Office加密文件、L1 1 +1',
    fileSource: '-',
    receiver: 'wenshushu.cn',
    hasFlowChart: false,
  },
  {
    id: '10',
    time: '2026-04-02 00:00:09',
    user: '16287 (马问梅)',
    organization: '/行政部门',
    userDirectory: '-',
    fileName: '5G网络完整技术结构...',
    sensitiveData: 'L4 书晗的测试数据',
    fileSource: '本地文件',
    receiver: '-',
    hasFlowChart: true,
  },
];

// 生成唯一ID
const generateId = () => Math.random().toString(36).substr(2, 9);

export function DlpLogPage() {
  // 状态管理
  const [activeTab, setActiveTab] = useState('file-investigation');
  const [timeQuick, setTimeQuick] = useState('today');
  
  // 高级搜索展开/收起状态
  const [isAdvancedSearchExpanded, setIsAdvancedSearchExpanded] = useState(true);
  
  // 高级搜索状态
  const [filterConditions, setFilterConditions] = useState<FilterCondition[]>([]);
  const [showFieldDropdown, setShowFieldDropdown] = useState(false);
  const [activeConditionId, setActiveConditionId] = useState<string | null>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const fieldDropdownRef = useRef<HTMLDivElement>(null);

  // 关键字搜索状态
  const [keywordInput, setKeywordInput] = useState('');
  const [showKeywordDropdown, setShowKeywordDropdown] = useState(false);
  const keywordInputRef = useRef<HTMLInputElement>(null);
  const keywordDropdownRef = useRef<HTMLDivElement>(null);

  // 使用 ref 追踪最新的 filterConditions，解决闭包问题
  const filterConditionsRef = useRef<FilterCondition[]>(filterConditions);
  useEffect(() => {
    filterConditionsRef.current = filterConditions;
  }, [filterConditions]);

  // 表格数据状态
  const [tableData, setTableData] = useState<LogDataItem[]>(LOG_DATA);
  const [isSearchResult, setIsSearchResult] = useState(false);

  // 时间范围状态（模拟）
  const [timeRange] = useState('2025-08-01 00:00:00 至 2025-08-01 23:59:59');

  // 点击外部关闭下拉框并失去聚焦
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      
      // 检查是否点击在搜索框、字段下拉框、关键字下拉框内部
      const isInsideSearchBox = searchBoxRef.current && searchBoxRef.current.contains(target);
      const isInsideFieldDropdown = fieldDropdownRef.current && fieldDropdownRef.current.contains(target);
      const isInsideKeywordDropdown = keywordDropdownRef.current && keywordDropdownRef.current.contains(target);
      
      if (!isInsideSearchBox && !isInsideFieldDropdown && !isInsideKeywordDropdown) {
        // 关闭所有下拉框
        setShowFieldDropdown(false);
        setShowKeywordDropdown(false);
        // 移除未完成的条件
        setFilterConditions(prev => prev.filter(c => c.step === 'value' && c.value));
        // 让搜索框失去聚焦
        if (searchBoxRef.current) {
          searchBoxRef.current.blur();
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 选择字段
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

  // 选择运算符
  const handleOperatorSelect = useCallback((conditionId: string, operator: typeof OPERATORS[0]) => {
    setFilterConditions(prev =>
      prev.map(c =>
        c.id === conditionId
          ? {
              ...c,
              operator: operator.value,
              step: operator.value === 'is null' || operator.value === 'is not null' ? 'value' as const : 'value' as const,
              value: operator.value === 'is null' || operator.value === 'is not null' ? '' : '',
            }
          : c
      )
    );
    
    if (operator.value === 'is null' || operator.value === 'is not null') {
      setActiveConditionId(null);
    }
  }, []);

  // 更新条件值
  const handleValueChange = useCallback((conditionId: string, value: string) => {
    setFilterConditions(prev =>
      prev.map(c =>
        c.id === conditionId
          ? { ...c, value }
          : c
      )
    );
  }, []);

  // 完成条件输入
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

  // 删除条件
  const handleRemoveCondition = useCallback((conditionId: string) => {
    setFilterConditions(prev => prev.filter(c => c.id !== conditionId));
    // 如果删除条件后没有条件了，恢复原始数据
    setFilterConditions(prev => {
      if (prev.length === 0) {
        setTableData(LOG_DATA);
        setIsSearchResult(false);
      }
      return prev.filter(c => c.id !== conditionId);
    });
  }, []);

  // 清空所有条件
  const handleClearAll = useCallback(() => {
    setFilterConditions([]);
    setActiveConditionId(null);
    setTableData(LOG_DATA);
    setIsSearchResult(false);
  }, []);

  // 关键字输入处理
  const handleKeywordInput = useCallback((value: string) => {
    setKeywordInput(value);
    setShowKeywordDropdown(value.length > 0);
  }, []);

  // 选择关键字建议（模糊匹配所有字段）
  const handleKeywordSuggestionSelect = useCallback((type: 'all' | 'field', field?: typeof SEARCH_FIELDS[0]) => {
    if (!keywordInput.trim()) return;

    if (type === 'all') {
      // 以关键字搜索：模糊匹配所有字段，在现有条件基础上添加
      setFilterConditions(prev => {
        // 检查是否已有"关键字"条件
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
    } else if (field) {
      // 以特定字段搜索
      setFilterConditions(prev => {
        // 检查该字段是否已有条件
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
    }

    setKeywordInput('');
    setShowKeywordDropdown(false);
  }, [keywordInput]);

  // 使用 ref 存储 handleSearch，确保始终执行最新逻辑
  const handleSearchRef = useRef<() => void>(() => {});
  
  // 执行搜索
  const doSearch = useCallback(() => {
    const completedConditions = filterConditions.filter(
      c => c.operator === 'is null' || c.operator === 'is not null' || c.value
    );
    
    console.log('Search with conditions:', filterConditions);
    console.log('Completed conditions:', completedConditions);

    if (completedConditions.length > 0) {
      const count = Math.floor(Math.random() * 3) + 3;
      const newData = generateMatchedData(completedConditions, count);
      setTableData(newData);
      setIsSearchResult(true);
    }
  }, [filterConditions]);
  
  // 同步 handleSearchRef
  useEffect(() => {
    handleSearchRef.current = doSearch;
  }, [doSearch]);
  
  // 对外暴露的 handleSearch
  const handleSearch = useCallback(() => {
    handleSearchRef.current();
  }, []);

  // 使用 ref 存储 handleRefresh
  const handleRefreshRef = useRef<() => void>(() => {});
  
  // 刷新逻辑
  const doRefresh = useCallback(() => {
    if (isSearchResult && filterConditions.length > 0) {
      const completedConditions = filterConditions.filter(
        c => c.operator === 'is null' || c.operator === 'is not null' || c.value
      );
      const count = Math.floor(Math.random() * 3) + 3;
      const newData = generateMatchedData(completedConditions, count);
      setTableData(newData);
    } else {
      setTableData(LOG_DATA);
      setIsSearchResult(false);
    }
  }, [filterConditions, isSearchResult]);
  
  // 同步 handleRefreshRef
  useEffect(() => {
    handleRefreshRef.current = doRefresh;
  }, [doRefresh]);
  
  // 对外暴露的 handleRefresh
  const handleRefresh = useCallback(() => {
    handleRefreshRef.current();
  }, []);

  // 获取当前激活条件
  const activeCondition = filterConditions.find(c => c.id === activeConditionId);

  return (
    <div className="flex flex-col h-full">
      {/* 顶部标题栏 - 包含展开/收起箭头、标题、记录数 */}
      <div 
        className="flex items-center h-12 px-3 border-b border-[#E1E5EB] cursor-pointer"
        onClick={() => setIsAdvancedSearchExpanded(!isAdvancedSearchExpanded)}
      >
        {/* 展开/收起箭头 */}
        <button 
          className="flex items-center justify-center w-8 h-8 hover:bg-[#F7F9FC] rounded-[2px] transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            setIsAdvancedSearchExpanded(!isAdvancedSearchExpanded);
          }}
        >
          <ChevronDown 
            className={cn(
              "w-4 h-4 text-[#6F7785] transition-transform duration-200",
              !isAdvancedSearchExpanded && "-rotate-90"
            )} 
          />
        </button>
        
        {/* 标题标签 */}
        <div className="px-3 py-1 bg-[#1C6EFF] rounded-[2px]">
          <span className="text-[14px] font-medium text-white">数据防泄密日志</span>
        </div>
        
        {/* 记录数 */}
        <span className="ml-3 text-[12px] text-[#6F7785]">
          记录数 {tableData.length}
        </span>
      </div>
      {isAdvancedSearchExpanded && (
        <div className="border-b border-[#E1E5EB]">
          {/* 日志类型 Tabs */}
          <div className="flex items-center h-10 px-3 border-b border-[#E1E5EB]">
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
          </div>

          {/* 操作与筛选区 - 单行布局 */}
          <div className="flex items-center gap-2 px-3 py-2">
        {/* 导出按钮 */}
        <Button
          variant="outline"
          size="sm"
          className="h-8 px-3 text-[12px] font-normal text-[#2F3540] border-[#D3D7DE] hover:border-[#1C6EFF] hover:text-[#1C6EFF] rounded-[2px] bg-white"
        >
          导出
        </Button>

        {/* 时间范围筛选器 */}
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
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSearch();
              }
            }}
            onClick={() => {
              keywordInputRef.current?.focus();
              setShowKeywordDropdown(true);
            }}
            className={cn(
              "flex items-center min-h-8 bg-[#F7F8FA] border rounded-[2px]",
              showFieldDropdown || showKeywordDropdown ? "border-[#1C6EFF]" : "border-[#D3D7DE]",
              "focus-within:border-[#1C6EFF] focus-within:outline focus-within:outline-1 focus-within:outline-[#1C6EFF]"
            )}
          >
            {/* 搜索框内容区 - 筛选项 + 关键字输入，支持换行 */}
            <div className="flex flex-wrap items-center gap-1 px-2 py-1 flex-1 min-h-[32px] overflow-hidden">
              {/* 筛选项区域 */}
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
                          setTimeout(() => {
                            handleSearch();
                          }, 0);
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
              
              {/* 关键字输入区域 - 始终在筛选项后面 */}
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
            
            {/* 清空按钮 - 固定在搜索框右侧居中 */}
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
            
            {/* 搜索按钮 - 固定在最右侧 */}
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

          {/* 关键字/筛选项下拉 - 相对于搜索框左边缘 */}
          {showKeywordDropdown && (
            <div 
              ref={keywordDropdownRef}
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute top-full left-0 mt-1 w-[320px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50 max-h-[300px] overflow-y-auto"
            >
              <div className="py-1">
                {/* 关键字筛选项 - 放在第一位 */}
                <button
                  onClick={() => {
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
                  }}
                  className="w-full px-3 py-2 text-left text-[12px] text-[#2F3540] hover:bg-[#F7F9FC] hover:text-[#1C6EFF] transition-colors"
                >
                  {keywordInput ? (
                    <>以<span className="text-[#1C6EFF] font-medium">关键字</span>筛选项&quot;<span className="text-[#1C6EFF] font-medium">{keywordInput}</span>&quot;搜索</>
                  ) : (
                    <>关键字</>
                  )}
                </button>
                
                {/* 其他筛选项 */}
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

          {/* 字段选择下拉框 */}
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

          {/* 运算符选择下拉框 */}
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

        {/* 刷新按钮 */}
        <button
          onClick={handleRefresh}
          className="flex items-center justify-center w-8 h-8 border border-[#D3D7DE] rounded-[2px] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors bg-white"
        >
          <RefreshCw className="w-4 h-4 text-[#6F7785]" />
        </button>
        </div>
        </div>
      )}

      {/* 数据表格区 - 横向滚动 */}
      <div className="flex-1 mt-2 px-3 overflow-hidden">
        <div className="h-full border border-[#E1E5EB] rounded-[2px] overflow-hidden flex flex-col">
          <div className="flex-1 overflow-x-scroll overflow-y-auto [&::-webkit-scrollbar]:h-[8px] [&::-webkit-scrollbar-track]:bg-[#F7F9FC] [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[4px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]">
            <table className="border-separate border-spacing-0" style={{ minWidth: '1500px' }}>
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
                  {/* 操作列 - 列尾冻结，带阴影分界线 */}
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
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.organization}</td>
                    <td className="px-3 text-[12px] text-[#6F7785]">{row.userDirectory}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.fileName}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.sensitiveData}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.fileSource}</td>
                    <td className="px-3 text-[12px] text-[#2F3540]">{row.receiver}</td>
                    {/* 操作列 - 列尾冻结，带阴影分界线 */}
                    <td className="px-3 text-[12px] bg-white sticky right-0 z-10 relative before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[8px] before:shadow-[-4px_0_8px_rgba(0,0,0,0.08)] before:content-['']">
                      <div className="flex items-center gap-2">
                        <button className="text-[#1C6EFF] hover:text-[#4FA1FF] transition-colors">
                          详情
                        </button>
                        {row.hasFlowChart && (
                          <button className="text-[#1C6EFF] hover:text-[#4FA1FF] transition-colors">
                            流转图
                          </button>
                        )}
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
