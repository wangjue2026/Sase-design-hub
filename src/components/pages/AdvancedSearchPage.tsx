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
  Check,
  Filter,
  CheckSquare,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PageHeader } from '@/components/layout/PageHeader';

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
      { key: 'terminalAnalysis', label: '终端标签', fieldKey: 'src.dvc.tags', type: 'select', options: ['受控终端', '非受控终端', '测试设备', '访客设备'], defaultSelected: true },
    ],
  },
  {
    title: '网络与位置信息',
    fields: [
      { key: 'clientIp', label: '源IP地址', fieldKey: 'src.ip', type: 'input' },
      { key: 'ipAnalysis', label: 'IP标签', fieldKey: 'src.ipTags', type: 'select', options: ['内网IP', '办公网IP', 'VPN用户', '离职员工'], defaultSelected: true },
      { key: 'ipLocation', label: 'IP归属地', fieldKey: 'src.geo._addr', type: 'input' },
      { key: 'ipCountry', label: '国家/地区', fieldKey: 'src.geo.country', type: 'select', options: ['中国大陆', '中国香港', '美国', '新加坡', '日本'], defaultSelected: true },
      { key: 'ipCity', label: '城市位置', fieldKey: 'src.geo.city', type: 'select', options: ['深圳', '北京', '上海', '广州', '杭州'], defaultSelected: true },
    ],
  },
  {
    title: '操作行为与目标',
    fields: [
      { key: 'mainType', label: '主操作类型', fieldKey: 'event.mainType', type: 'select', options: ['文件操作', '系统登录', '配置变更', '网络访问'], defaultSelected: true },
      { key: 'subType', label: '子操作类型', fieldKey: 'event.subType', type: 'select', options: ['文件下载', '文件上传', '文件删除', '远程登录', '策略修改'], defaultSelected: true },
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
      { key: 'result', label: '操作结果', fieldKey: 'event.result', type: 'select', options: ['成功', '失败', '部分成功', '已阻断'] },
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

// 筛选条件类型
interface FilterCondition {
  id: string;
  fieldKey: string;
  fieldLabel: string;
  operator: string;
  value: string;
  step: 'field' | 'operator' | 'value';
  options?: string[];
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
  const [imageUrl, setImageUrl] = useState<string>('');
  
  useEffect(() => {
    fetch('/api/get-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        url: 'https://code.coze.cn/api/sandbox/coze_coding/file/proxy?expire_time=-1&file_path=assets%2F%E4%BA%A4%E4%BA%92%E7%A8%BF%EF%BC%88%E7%BB%84%E4%BB%B6%EF%BC%89%402x+%281%29.jpg&nonce=8d219194-dc06-4878-b38c-b8339f9be316&project_id=7628867244226986022&sign=fd46ef0f5ed8cb693ae8eb25d98c308039e7b05c3baf2c22902f94eddb43785e'
      })
    })
    .then(res => res.json())
    .then(data => {
      if (data.success && data.image) {
        setImageUrl(data.image);
      }
    })
    .catch(console.error);
  }, []);

  return (
    <div className="h-full overflow-auto p-3">
      <div className="w-full overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt="规范介绍"
            className="w-full h-auto"
          />
        ) : (
          <div className="h-64 flex items-center justify-center bg-[#F7F9FC] rounded-[2px]">
            <span className="text-[13px] text-[#6F7785]">加载中...</span>
          </div>
        )}
      </div>
    </div>
  );
}

// 体验DEMO内容
function DemoContent() {
  const [tableData, setTableData] = useState(LOG_DATA);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [jumpPage, setJumpPage] = useState('');
  const [filterConditions, setFilterConditions] = useState<FilterCondition[]>([]);
  const [showFieldDropdown, setShowFieldDropdown] = useState(false);
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
  const [isFilterExpanded, setIsFilterExpanded] = useState(false);
  const [filterPanelWidth, setFilterPanelWidth] = useState(960);
  const [activeConditionId, setActiveConditionId] = useState<string | null>(null);
  const [keywordInput, setKeywordInput] = useState('');
  const [showKeywordDropdown, setShowKeywordDropdown] = useState(false);
  const [keywordMatchedFields, setKeywordMatchedFields] = useState<typeof FILTER_CATEGORIES[0]['fields']>([]);
  const [keywordUnmatched, setKeywordUnmatched] = useState('');
  const [moreSearchInput, setMoreSearchInput] = useState('');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [selectedValue, setSelectedValue] = useState('');
  const [showValueSelect, setShowValueSelect] = useState(false);
  const keywordInputRef = useRef<HTMLInputElement>(null);
  const keywordDropdownRef = useRef<HTMLDivElement>(null);
  const keywordDropdownListRef = useRef<HTMLDivElement>(null);
  const advancedFilterRef = useRef<HTMLDivElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const fieldDropdownRef = useRef<HTMLDivElement>(null);
  const operatorDropdownRef = useRef<HTMLDivElement>(null);
  const valueSelectRef = useRef<HTMLDivElement>(null);

  // 获取所有筛选字段（扁平化）
  const getAllFilterFields = useCallback(() => {
    const allFields: typeof FILTER_CATEGORIES[0]['fields'] = [];
    FILTER_CATEGORIES.forEach(category => {
      allFields.push(...category.fields);
    });
    MORE_FILTER_CATEGORIES.forEach(category => {
      allFields.push(...category.fields);
    });
    return allFields;
  }, []);

  // 关键字输入处理 - 模糊匹配筛选项
  const handleKeywordInput = useCallback((value: string) => {
    setKeywordInput(value);
    setShowKeywordDropdown(true);
    
    if (!value.trim()) {
      setKeywordMatchedFields([]);
      setKeywordUnmatched('');
      return;
    }

    const allFields = getAllFilterFields();
    const lowerValue = value.toLowerCase();
    
    // 模糊匹配：匹配 label 或 fieldKey
    const matched = allFields.filter(field => 
      field.label.toLowerCase().includes(lowerValue) ||
      field.fieldKey.toLowerCase().includes(lowerValue)
    );
    
    setKeywordMatchedFields(matched);
    setKeywordUnmatched(value);
  }, [getAllFilterFields]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideSearchBox = searchBoxRef.current && searchBoxRef.current.contains(target);
      const isInsideFieldDropdown = fieldDropdownRef.current && fieldDropdownRef.current.contains(target);
      const isInsideKeywordDropdown = keywordDropdownRef.current && keywordDropdownRef.current.contains(target);
      const isInsideAdvancedFilter = advancedFilterRef.current && advancedFilterRef.current.contains(target);
      const isInsideOperatorDropdown = operatorDropdownRef.current && operatorDropdownRef.current.contains(target);
      const isInsideValueSelect = valueSelectRef.current && valueSelectRef.current.contains(target);
      
      if (!isInsideSearchBox && !isInsideFieldDropdown && !isInsideKeywordDropdown && !isInsideAdvancedFilter) {
        setShowFieldDropdown(false);
        setShowKeywordDropdown(false);
        setShowAdvancedFilter(false);
        setActiveConditionId(null);
        setShowValueSelect(false);
        setFilterConditions(prev => prev.filter(c => c.step === 'value' && c.value));
        if (searchBoxRef.current) {
          searchBoxRef.current.blur();
        }
      } else if (!isInsideOperatorDropdown && !isInsideValueSelect && activeConditionId) {
        setActiveConditionId(null);
        setShowValueSelect(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeConditionId]);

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
    setActiveConditionId(null);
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
    } else {
      setTableData(LOG_DATA);
    }
    setCurrentPage(1);
    
    setShowKeywordDropdown(false);
    setShowFieldDropdown(false);
  }, [filterConditions, keywordInput]);

  const handleRefresh = useCallback(() => {
    setTableData(LOG_DATA);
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
    <div className="flex-1 overflow-auto p-4">
      {/* 标题1：高级搜索（筛选面板） */}
      <div className="mb-6">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">高级搜索（筛选面板）</h3>
        <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden" style={{ height: '600px' }}>
          {/* 高级搜索框 */}
          <div className="flex items-start px-3 pt-2">
            <div className="relative flex-1" ref={fieldDropdownRef}>
              <div
                ref={searchBoxRef}
                onClick={() => {
                  const width = searchBoxRef.current?.offsetWidth || 960;
                  setFilterPanelWidth(Math.max(960, width));
                  setShowAdvancedFilter(true);
                  setShowValueSelect(false);
                  // 自动聚焦到关键字输入框
                  setTimeout(() => keywordInputRef.current?.focus(), 0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearch();
                  }
                }}
                tabIndex={0}
                className={cn(
                  "relative min-h-8 bg-[#F7F8FA] border border-[#D3D7DE] rounded-l-[2px]",
                  showAdvancedFilter ? "border-[#1C6EFF]" : "border-[#D3D7DE]"
                )}
              >
            <div className="flex flex-wrap items-center gap-1 px-2 py-1 flex-1 min-h-[32px] overflow-hidden w-full">
              {filterConditions.map((condition) => (
                <div
                  key={condition.id}
                  className={cn(
                    "flex items-center h-6 bg-white border rounded-[2px] text-[12px] shrink-0",
                    activeConditionId === condition.id ? "border-[#1C6EFF]" : "border-[#D3D7DE]"
                  )}
                >
                  <span className="px-2 text-[#2F3540] whitespace-nowrap">{condition.fieldLabel}:</span>
                  {condition.operator && (
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveConditionId(condition.id);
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
                    ) : (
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
                        className="w-24 px-1 bg-transparent outline-none text-[#2F3540] placeholder:text-[#A1A7B3]"
                        autoFocus
                      />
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
                  placeholder={filterConditions.length === 0 ? "点击选择筛选条件或直接输入搜索内容，按回车键进行检索" : ""}
                  className="h-6 px-2 text-[12px] text-[#2F3540] outline-none bg-transparent min-w-[500px] placeholder:text-[#A1A7B3]"
                />
              </div>
              {filterConditions.length > 0 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClearAll();
                  }}
                  className="flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#EDF1F7] shrink-0 ml-auto"
                  title="清空所有筛选条件"
                >
                  <X className="w-3 h-3 text-[#6F7785]" />
                </button>
              )}
            </div>

            {/* 选择类筛选项的下拉框 */}
            {showValueSelect && activeConditionId && (() => {
              const condition = filterConditions.find(c => c.id === activeConditionId);
              if (!condition || !condition.options) return null;
              // 根据最长选项计算下拉框宽度
              const maxLength = Math.max(...condition.options.map(o => o.length));
              const dropdownWidth = maxLength > 15 ? 250 : maxLength > 10 ? 200 : 150;
              return (
                <div
                  ref={valueSelectRef}
                  className="absolute top-full left-0 mt-1 bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50"
                  style={{ width: `${dropdownWidth}px` }}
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
            <div 
              ref={advancedFilterRef}
              className="absolute top-full left-0 mt-1 bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50"
              style={{ width: filterPanelWidth }}
            >
              <div className="p-4">
                <div className="grid grid-cols-4">
                  {FILTER_CATEGORIES.map((category) => (
                    <div key={category.title} className="px-4 first:pl-0 last:pr-0">
                      <div className="text-[13px] text-[#6F7785] mb-3">{category.title}</div>
                      <div className="space-y-2 max-h-[280px] overflow-y-auto [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3] pr-2">
                        {category.fields.map((field) => (
                          <button
                            key={field.key}
                            onClick={() => {
                              // 添加筛选条件并关闭面板
                              const newCondition: FilterCondition = {
                                id: generateId(),
                                fieldKey: field.fieldKey,
                                fieldLabel: field.label,
                                operator: '=',
                                value: '',
                                step: 'value' as const,
                                options: field.options,
                              };
                              const newId = generateId();
                              setFilterConditions(prev => [...prev, { ...newCondition, id: newId }]);
                              setShowAdvancedFilter(false);
                              // 如果是选择类筛选项，自动弹出选择下拉框
                              if (field.type === 'select' && field.options && field.options.length > 0) {
                                setTimeout(() => {
                                  setActiveConditionId(newId);
                                  setSelectedValue('');
                                  setShowValueSelect(true);
                                }, 0);
                              }
                            }}
                            className="w-full h-8 px-3 rounded flex items-center gap-2 transition-colors text-left bg-white border border-[#D3D7DE] hover:border-[#1C6EFF]"
                          >
                            {field.type === 'input' ? (
                              <img src="/input-icon.svg" alt="输入" className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                              <img src="/select-icon.svg" alt="选择" className="w-3.5 h-3.5 shrink-0" />
                            )}
                            <span className="text-[12px] text-[#2F3540] truncate">{field.label}</span>
                            <span className="text-[11px] text-[#A1A7B3] truncate shrink-0">({field.fieldKey})</span>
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
                    <div className="grid grid-cols-4 gap-4">
                      {MORE_FILTER_CATEGORIES.map((category) => (
                        <div key={category.title}>
                          <div className="text-[12px] text-[#6F7785] mb-2">{category.title}</div>
                          <div className="flex flex-col gap-1.5">
                            {category.fields.map((field) => (
                              <button
                                key={field.key}
                                onClick={() => {
                                  // 添加筛选条件并关闭面板
                                  const newCondition: FilterCondition = {
                                    id: generateId(),
                                    fieldKey: field.fieldKey,
                                    fieldLabel: field.label,
                                    operator: '=',
                                    value: '',
                                    step: 'value' as const,
                                    options: field.options,
                                  };
                                  const newId = generateId();
                                  setFilterConditions(prev => [...prev, { ...newCondition, id: newId }]);
                                  setShowAdvancedFilter(false);
                                  // 如果是选择类筛选项，自动弹出选择下拉框
                                  if (field.type === 'select' && field.options && field.options.length > 0) {
                                    setTimeout(() => {
                                      setActiveConditionId(newId);
                                      setSelectedValue('');
                                      setShowValueSelect(true);
                                    }, 0);
                                  }
                                }}
                                className="w-full h-8 px-3 rounded flex items-center gap-2 transition-colors text-left bg-white border border-[#D3D7DE] hover:border-[#1C6EFF]"
                              >
                                {field.type === 'input' ? (
                                  <img src="/input-icon.svg" alt="输入" className="w-3.5 h-3.5 shrink-0" />
                                ) : (
                                  <img src="/select-icon.svg" alt="选择" className="w-3.5 h-3.5 shrink-0" />
                                )}
                                <span className="text-[12px] text-[#2F3540] truncate">{field.label}</span>
                                <span className="text-[11px] text-[#A1A7B3] truncate shrink-0">({field.fieldKey})</span>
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
          )}


          {/* 运算符选择 - 只有在不是选择类筛选项时才显示 */}
          {activeConditionId && !showValueSelect && (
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

          {/* 关键字搜索下拉框 */}
          {showKeywordDropdown && keywordInput.trim() && (
            <div 
              ref={keywordDropdownRef}
              onMouseDown={(e) => e.stopPropagation()}
              className="absolute top-full left-0 mt-1 min-w-[280px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50"
            >
              <div 
                ref={keywordDropdownListRef}
                className="max-h-[280px] overflow-y-auto [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]"
              >
                {/* 匹配到筛选项 - 显示匹配的筛选项 */}
                {keywordMatchedFields.length > 0 && (
                  <div className="py-1">
                    <div className="px-3 py-1.5 text-[11px] text-[#A1A7B3]">匹配到以下筛选项</div>
                    {keywordMatchedFields.slice(0, 8).map((field) => (
                      <button
                        key={field.key}
                        onClick={(e) => {
                          e.stopPropagation();
                          // 添加筛选条件并关闭下拉框
                          const newCondition: FilterCondition = {
                            id: generateId(),
                            fieldKey: field.fieldKey,
                            fieldLabel: field.label,
                            operator: '=',
                            value: '',
                            step: 'value' as const,
                            options: field.options,
                          };
                          const newId = generateId();
                          setFilterConditions(prev => [...prev, { ...newCondition, id: newId }]);
                          setKeywordInput('');
                          setShowKeywordDropdown(false);
                          setKeywordMatchedFields([]);
                          // 如果是选择类筛选项，自动弹出选择下拉框
                          if (field.type === 'select' && field.options && field.options.length > 0) {
                            setTimeout(() => {
                              setActiveConditionId(newId);
                              setSelectedValue('');
                              setShowValueSelect(true);
                            }, 0);
                          }
                        }}
                        className="w-full h-8 px-3 flex items-center gap-2 transition-colors text-left hover:bg-[#F7F9FC]"
                      >
                        {field.type === 'input' ? (
                          <img src="/input-icon.svg" alt="输入" className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <img src="/select-icon.svg" alt="选择" className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span className="text-[12px] text-[#2F3540] truncate">{field.label}</span>
                        <span className="text-[11px] text-[#A1A7B3] truncate shrink-0">({field.fieldKey})</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* 未匹配到筛选项 - 显示关键字搜索选项和输入类筛选项 */}
                {keywordMatchedFields.length === 0 && (
                  <div className="py-1">
                    {/* 关键字搜索选项 */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // 添加关键字搜索条件
                        setFilterConditions(prev => {
                          const existingKeyword = prev.find(c => c.fieldKey === '__keyword__');
                          if (existingKeyword) {
                            return prev.map(c =>
                              c.id === existingKeyword.id
                                ? { ...c, value: keywordUnmatched, operator: 'in' }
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
                              value: keywordUnmatched,
                              step: 'value' as const,
                            },
                          ];
                        });
                        setKeywordInput('');
                        setShowKeywordDropdown(false);
                      }}
                      className="w-full h-8 px-3 flex items-center gap-2 transition-colors text-left hover:bg-[#F7F9FC]"
                    >
                      <Search className="w-3.5 h-3.5 shrink-0 text-[#1C6EFF]" />
                      <span className="text-[12px] text-[#2F3540]">关键字：</span>
                      <span className="text-[12px] text-[#1C6EFF] font-medium">{keywordUnmatched}</span>
                    </button>

                    {/* 分隔线 */}
                    <div className="mx-3 my-1.5 h-px bg-[#E1E5EB]" />

                    {/* 所有输入类筛选项 */}
                    <div className="px-3 py-1.5 text-[11px] text-[#A1A7B3]">以下筛选项</div>
                    {getAllFilterFields()
                      .filter(field => field.type === 'input')
                      .slice(0, 8)
                      .map((field) => (
                        <button
                          key={field.key}
                          onClick={(e) => {
                            e.stopPropagation();
                            // 添加筛选条件，以关键字为值
                            setFilterConditions(prev => {
                              const existingCondition = prev.find(c => c.fieldKey === field.fieldKey);
                              if (existingCondition) {
                                return prev.map(c =>
                                  c.id === existingCondition.id
                                    ? { ...c, value: keywordUnmatched, operator: '=' }
                                    : c
                                );
                              }
                              return [
                                ...prev,
                                {
                                  id: generateId(),
                                  fieldKey: field.fieldKey,
                                  fieldLabel: field.label,
                                  operator: '=',
                                  value: keywordUnmatched,
                                  step: 'value' as const,
                                },
                              ];
                            });
                            setKeywordInput('');
                            setShowKeywordDropdown(false);
                          }}
                          className="w-full h-8 px-3 flex items-center gap-2 transition-colors text-left hover:bg-[#F7F9FC]"
                        >
                          <img src="/input-icon.svg" alt="输入" className="w-3.5 h-3.5 shrink-0" />
                          <span className="text-[12px] text-[#2F3540] truncate">{field.label}：</span>
                          <span className="text-[12px] text-[#1C6EFF] font-medium truncate">{keywordUnmatched}</span>
                        </button>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </div>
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
            className="flex items-center justify-center w-8 h-8 border-y border-r border-[#D3D7DE] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors bg-white rounded-r-[2px]"
          >
            <RefreshCw className="w-4 h-4 text-[#6F7785]" />
          </button>
        </div>
      </div>

      {/* 数据表格区 */}
      <div className="flex-1 mt-2 px-3 overflow-hidden">
        <div className="h-full rounded-[2px] border border-[#E1E5EB] overflow-hidden bg-white">
          {/* 整个表格区域可滚动 */}
          <div className="h-full overflow-auto [&::-webkit-scrollbar]:h-[6px] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-[#F7F9FC] [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]">
            <table className="border-collapse" style={{ minWidth: '2200px' }}>
              <colgroup>
                {TABLE_COLUMNS.map((column) => (
                  <col key={column.key} style={{ width: column.width, minWidth: column.width }} />
                ))}
              </colgroup>
              <thead className="sticky top-0 z-20">
                <tr className="h-8 bg-[#EDF1F7]">
                  {TABLE_COLUMNS.map((column, index) => (
                    <th
                      key={column.key}
                      className={cn(
                        "h-8 px-3 text-[12px] font-normal text-[#454C59] bg-[#EDF1F7] border-r border-[#E1E5EB] text-left",
                        index === TABLE_COLUMNS.length - 1 && "sticky right-0 z-30 border-l-2 border-l-[#E1E5EB]"
                      )}
                    >
                      <span>{column.label}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentData.map((row, rowIndex) => (
                  <tr
                    key={row.id}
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
                    <td className="px-3 text-[12px] border-b border-[#E8EAED] sticky right-0 bg-white z-10 border-l-2 border-l-[#E1E5EB]">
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
      <div className="flex items-center justify-end gap-4 h-10 px-4 border-t border-[#E1E5EB]">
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

      {/* 标题2：高级搜索（基础样式） */}
      <div>
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">高级搜索（基础样式）</h3>
        <div className="border border-[#E1E5EB] rounded-[2px] h-[200px] bg-[#F7F9FC]"></div>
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
  
  // 页面 Tab 配置
  const pageTabs = [
    { value: 'design-guide', label: '设计指南' },
    { value: 'demo', label: '体验 DEMO' },
    { value: 'advantage', label: '优势对比' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* PageHeader 贴住顶部，与左侧导航栏和右侧无间距 */}
      <PageHeader
        title="高级搜索"
        tabs={pageTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      
      {/* 内容区 - 与页头分开，有灰色间距 */}
      <div className="flex-1 overflow-auto p-3">
        <div className="bg-white rounded-[2px] h-full">
          {activeTab === 'design-guide' && <DesignGuideContent />}
          {activeTab === 'demo' && <DemoContent />}
          {activeTab === 'advantage' && <AdvantageContent />}
        </div>
      </div>
    </div>
  );
}
