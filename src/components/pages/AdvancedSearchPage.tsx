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
  field: string;
  fieldLabel: string;
  operator: string;
  value: string;
  step: 'field' | 'operator' | 'value';
  type: 'input' | 'select';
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
    if (c.field !== '__keyword__' && c.value) {
      fieldValueMap[c.field] = c.value;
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


// 设计指南内容
function GuideContent() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-[#F7F9FC] rounded-[2px] p-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">组件说明</h3>
        <p className="text-[13px] text-[#6F7785] leading-6">高级搜索组件用于在大量数据中进行精确筛选，支持多种筛选条件和运算符组合。</p>
      </div>
      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">使用流程</h3>
        <div className="space-y-2">
          <div className="flex items-start gap-3"><span className="flex items-center justify-center w-5 h-5 bg-[#1C6EFF] text-white text-[12px] rounded-full shrink-0">1</span><span className="text-[13px] text-[#6F7785]">点击搜索框展开筛选条件面板</span></div>
          <div className="flex items-start gap-3"><span className="flex items-center justify-center w-5 h-5 bg-[#1C6EFF] text-white text-[12px] rounded-full shrink-0">2</span><span className="text-[13px] text-[#6F7785]">选择筛选字段（支持输入框和选择类）</span></div>
          <div className="flex items-start gap-3"><span className="flex items-center justify-center w-5 h-5 bg-[#1C6EFF] text-white text-[12px] rounded-full shrink-0">3</span><span className="text-[13px] text-[#6F7785]">选择运算符（等于、不等于、包含等）</span></div>
          <div className="flex items-start gap-3"><span className="flex items-center justify-center w-5 h-5 bg-[#1C6EFF] text-white text-[12px] rounded-full shrink-0">4</span><span className="text-[13px] text-[#6F7785]">输入或选择筛选值</span></div>
          <div className="flex items-start gap-3"><span className="flex items-center justify-center w-5 h-5 bg-[#1C6EFF] text-white text-[12px] rounded-full shrink-0">5</span><span className="text-[13px] text-[#6F7785]">点击搜索按钮执行筛选</span></div>
        </div>
      </div>
    </div>
  );
}

// 体验DEMO内容
function DemoContent() {
  const [filterConditions, setFilterConditions] = useState<FilterCondition[]>([]);
  const [showFieldDropdown, setShowFieldDropdown] = useState(false);
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);
  const [filterPanelWidth, setFilterPanelWidth] = useState(960);
  const [activeConditionId, setActiveConditionId] = useState<string | null>(null);
  const [keywordInput, setKeywordInput] = useState('');
  const [selectedValue, setSelectedValue] = useState('');
  const [showValueSelect, setShowValueSelect] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchKeyword, setSearchKeyword] = useState('');
  const keywordInputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const fieldDropdownRef = useRef<HTMLDivElement>(null);
  const operatorDropdownRef = useRef<HTMLDivElement>(null);
  const valueSelectRef = useRef<HTMLDivElement>(null);

  const FILTER_FIELDS = [
    { field: 'username', label: '用户名', type: 'input' as const },
    { field: 'mac', label: 'MAC地址', type: 'input' as const },
    { field: 'country', label: '国家/地区', type: 'select' as const, options: ['中国', '美国', '日本', '韩国', '德国'] },
    { field: 'ip', label: 'IP地址', type: 'input' as const },
    { field: 'operationType', label: '操作类型', type: 'select' as const, options: ['登录', '查看', '下载', '删除'] },
    { field: 'result', label: '结果', type: 'select' as const, options: ['成功', '失败', '-'] },
  ];

  const OPERATORS = [
    { value: '=', label: '=（等于）' },
    { value: '!=', label: '≠（不等于）' },
    { value: 'in', label: 'in（包含）' },
    { value: 'not in', label: 'not in（不包含）' },
    { value: 'is null', label: '为空' },
    { value: 'is not null', label: '不为空' },
  ];

  const TABLE_COLUMNS = [
    { key: 'index', label: '序号', width: 60 },
    { key: 'time', label: '时间', width: 180 },
    { key: 'user', label: '用户名', width: 150 },
    { key: 'macAddress', label: 'MAC地址', width: 140 },
    { key: 'ipLocation', label: 'IP归属地', width: 150 },
    { key: 'clientIp', label: 'IP地址', width: 140 },
    { key: 'action', label: '操作', width: 80 },
  ];

  const handleAddCondition = (field: typeof FILTER_FIELDS[0]) => {
    const newCondition: FilterCondition = {
      id: `${field.field}-${Date.now()}`,
      field: field.field,
      fieldLabel: field.label,
      operator: '=',
      value: '',
      step: 'operator',
      type: field.type,
      options: field.type === 'select' ? field.options : undefined,
    };
    setFilterConditions(prev => [...prev, newCondition]);
    setActiveConditionId(newCondition.id);
    setShowFieldDropdown(false);
    if (field.type === 'select') setShowValueSelect(true);
  };

  const handleRemoveCondition = (id: string) => {
    setFilterConditions(prev => prev.filter(c => c.id !== id));
    if (activeConditionId === id) setActiveConditionId(null);
  };

  const handleOperatorSelect = (id: string, operator: typeof OPERATORS[0]) => {
    setFilterConditions(prev => prev.map(c => {
      if (c.id === id) {
        const needsValue = operator.value !== 'is null' && operator.value !== 'is not null';
        return { ...c, operator: operator.value, step: needsValue && c.type === 'input' ? 'value' : c.step, value: needsValue && c.type === 'input' ? '' : c.value };
      }
      return c;
    }));
    setActiveConditionId(null);
  };

  const getOperatorDisplayLabel = (operator: string) => {
    const op = OPERATORS.find(o => o.value === operator);
    return op ? (operator === 'is null' ? '为空' : operator === 'is not null' ? '不为空' : operator) : operator;
  };

  const handleValueChange = (id: string, value: string) => {
    setFilterConditions(prev => prev.map(c => c.id === id ? { ...c, value } : c));
    setSelectedValue(value);
  };

  const handleValueConfirm = (id: string) => {
    setActiveConditionId(null);
    setShowValueSelect(false);
  };

  const handleClearAll = () => {
    setFilterConditions([]);
    setKeywordInput('');
    setActiveConditionId(null);
    setShowValueSelect(false);
  };

  // 关键字搜索逻辑
  const handleKeywordSearch = (keyword: string) => {
    setSearchKeyword(keyword);
    if (!keyword.trim()) {
      setShowAdvancedFilter(false);
      return;
    }
    setShowAdvancedFilter(true);
    
    // 模糊匹配筛选项名称
    const matchedFields = FILTER_FIELDS.filter(f => 
      f.label.toLowerCase().includes(keyword.toLowerCase()) || 
      f.field.toLowerCase().includes(keyword.toLowerCase())
    );
    
    if (matchedFields.length > 0) {
      // 有匹配的筛选项，显示匹配的筛选项
      // (后续点击会添加该筛选项)
    }
    // 没有匹配时会显示"关键字：xxx"选项
  };

  // 点击关键字搜索选项
  const handleKeywordOptionClick = (type: 'all' | 'field', field?: typeof FILTER_FIELDS[0]) => {
    if (type === 'all') {
      // 搜索所有输入类筛选项对应的表格字段
      console.log('关键字搜索:', searchKeyword);
    } else if (field) {
      // 添加该筛选项，值为搜索关键字
      handleAddCondition(field);
      // 设置该筛选项的值
      setTimeout(() => {
        const lastCondition = filterConditions[filterConditions.length - 1];
        if (lastCondition) {
          handleValueChange(lastCondition.id, searchKeyword);
        }
      }, 0);
    }
    setSearchKeyword('');
    setShowAdvancedFilter(false);
    setKeywordInput('');
  };

  const handleSearch = () => {
    console.log('搜索条件:', { filterConditions, keywordInput });
  };

  const handleRefresh = () => {
    console.log('刷新');
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const isInsideSearchBox = searchBoxRef.current && searchBoxRef.current.contains(target);
      const isInsideFieldDropdown = fieldDropdownRef.current && fieldDropdownRef.current.contains(target);
      const isInsideAdvancedFilter = searchBoxRef.current && searchBoxRef.current.contains(target);
      const isInsideOperatorDropdown = operatorDropdownRef.current && operatorDropdownRef.current.contains(target);
      const isInsideValueSelect = valueSelectRef.current && valueSelectRef.current.contains(target);
      
      if (!isInsideSearchBox && !isInsideFieldDropdown && !isInsideAdvancedFilter) {
        setShowFieldDropdown(false);
        setShowAdvancedFilter(false);
        setActiveConditionId(null);
        setShowValueSelect(false);
        setFilterConditions(prev => prev.filter(c => c.step === 'value' && c.value));
      } else if (!isInsideOperatorDropdown && !isInsideValueSelect && activeConditionId) {
        setActiveConditionId(null);
        setShowValueSelect(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeConditionId]);

  const totalItems = LOG_DATA.length;
  const totalPages = Math.ceil(totalItems / 20);
  const startIndex = (currentPage - 1) * 20;
  const currentData = LOG_DATA.slice(startIndex, startIndex + 20);


  // 搜索框组件（复用）
  const SearchBox = () => (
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
          className={cn("relative min-h-8 bg-[#F7F8FA] border border-[#D3D7DE] rounded-l-[2px]", showAdvancedFilter ? "border-[#1C6EFF]" : "border-[#D3D7DE]")}
        >
          <div className="flex items-center gap-1 px-2 py-1 min-h-[32px] overflow-hidden w-full">
            {filterConditions.map((condition) => (
              <div key={condition.id} className={cn("flex items-center h-6 bg-white border rounded-[2px] text-[12px] shrink-0", activeConditionId === condition.id ? "border-[#1C6EFF]" : "border-[#D3D7DE]")}>
                <span className="px-2 text-[#2F3540] whitespace-nowrap">{condition.fieldLabel}:</span>
                <span onClick={(e) => { e.stopPropagation(); setActiveConditionId(condition.id); setShowAdvancedFilter(false); }} className="text-[#2F3540] px-1 cursor-pointer">
                  {getOperatorDisplayLabel(condition.operator)}
                </span>
                {condition.type === 'select' ? (
                  <div onClick={(e) => { e.stopPropagation(); setActiveConditionId(condition.id); setShowAdvancedFilter(false); setSelectedValue(condition.value || ''); setShowValueSelect(true); }} className="flex items-center h-5 px-2 cursor-pointer text-[12px] text-[#A1A7B3]">
                    {condition.value || "请选择"}
                    <ChevronDown className="w-3 h-3 ml-1" />
                  </div>
                ) : (
                  <input type="text" value={condition.value} onChange={(e) => handleValueChange(condition.id, e.target.value)} placeholder="请输入" className="w-24 px-1 bg-transparent outline-none text-[#2F3540] placeholder:text-[#A1A7B3]" />
                )}
                <button onClick={(e) => { e.stopPropagation(); handleRemoveCondition(condition.id); }} className="flex items-center justify-center w-4 h-4 rounded-full hover:bg-[#E8EAED] ml-1 mr-0.5">
                  <X className="w-2.5 h-2.5 text-[#6F7785]" />
                </button>
              </div>
            ))}
            <input ref={keywordInputRef} type="text" value={keywordInput} onChange={(e) => { setKeywordInput(e.target.value); handleKeywordSearch(e.target.value); }} placeholder={filterConditions.length === 0 ? "点击选择筛选条件或直接输入搜索内容" : ""} className="flex-1 h-6 px-2 text-[12px] text-[#2F3540] outline-none bg-transparent min-w-[200px] placeholder:text-[#A1A7B3]" />
          </div>
        </div>

        {/* 字段选择下拉框 */}
        {showAdvancedFilter && (
          <div className="absolute top-full left-0 mt-1 bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50" style={{ width: filterPanelWidth }}>
            <div className="p-2 border-b border-[#E1E5EB]">
              <input 
                type="text" 
                placeholder="搜索字段..." 
                value={searchKeyword}
                onChange={(e) => handleKeywordSearch(e.target.value)}
                className="w-full h-7 px-2 text-[12px] border border-[#D3D7DE] rounded-[2px] outline-none focus:border-[#1C6EFF]" 
              />
            </div>
            <div className="max-h-[300px] overflow-y-auto p-2">
              {searchKeyword ? (
                // 有关键字搜索时，根据匹配结果显示
                (() => {
                  const matchedFields = FILTER_FIELDS.filter(f => 
                    f.label.toLowerCase().includes(searchKeyword.toLowerCase()) || 
                    f.field.toLowerCase().includes(searchKeyword.toLowerCase())
                  );
                  if (matchedFields.length > 0) {
                    // 有匹配的筛选项
                    return matchedFields.map((field) => (
                      <div key={field.field} onClick={() => handleAddCondition(field)} className="px-2 py-1.5 text-[12px] text-[#2F3540] cursor-pointer hover:bg-[#F7F9FC] rounded-[2px]">
                        {field.label} <span className="ml-2 text-[#A1A7B3]">{field.type === 'select' ? '选择' : '输入'}</span>
                      </div>
                    ));
                  } else {
                    // 没有匹配的筛选项，显示关键字搜索选项
                    return (
                      <>
                        <div onClick={() => handleKeywordOptionClick('all')} className="px-2 py-1.5 text-[12px] text-[#2F3540] cursor-pointer hover:bg-[#F7F9FC] rounded-[2px]">
                          关键字：{searchKeyword}
                        </div>
                        {FILTER_FIELDS.filter(f => f.type === 'input').map((field) => (
                          <div key={field.field} onClick={() => handleKeywordOptionClick('field', field)} className="px-2 py-1.5 text-[12px] text-[#2F3540] cursor-pointer hover:bg-[#F7F9FC] rounded-[2px]">
                            以"{field.label}：{searchKeyword}"搜索
                          </div>
                        ))}
                      </>
                    );
                  }
                })()
              ) : (
                // 没有关键字，显示所有筛选项
                FILTER_FIELDS.map((field) => (
                  <div key={field.field} onClick={() => handleAddCondition(field)} className="px-2 py-1.5 text-[12px] text-[#2F3540] cursor-pointer hover:bg-[#F7F9FC] rounded-[2px]">
                    {field.label} <span className="ml-2 text-[#A1A7B3]">{field.type === 'select' ? '选择' : '输入'}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* 运算符选择面板 */}
        {activeConditionId && !showValueSelect && (
          <div ref={operatorDropdownRef} onMouseDown={(e) => e.stopPropagation()} className="absolute top-full left-0 mt-1 w-[130px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50">
            <div className="py-1">
              {OPERATORS.map((operator) => (
                <button key={operator.value} onClick={() => handleOperatorSelect(activeConditionId, operator)} className="w-full px-3 py-1.5 text-left text-[12px] text-[#2F3540] hover:bg-[#F7F9FC]">
                  {operator.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 选择类筛选项下拉框 */}
        {showValueSelect && activeConditionId && (
          <div ref={valueSelectRef} className="absolute top-full left-0 mt-1 w-[140px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50">
            <div className="max-h-[200px] overflow-y-auto">
              {filterConditions.find(c => c.id === activeConditionId)?.options?.map((option) => (
                <button key={option} onClick={(e) => { e.stopPropagation(); handleValueChange(activeConditionId, option); handleValueConfirm(activeConditionId); }} className="w-full px-3 py-1.5 text-left text-[12px] text-[#2F3540] hover:bg-[#F7F9FC]">
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {filterConditions.length > 0 && (
        <button onClick={handleClearAll} className="flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#EDF1F7] ml-2 shrink-0">
          <X className="w-3 h-3 text-[#6F7785]" />
        </button>
      )}

      <div className="flex items-center">
        <button onClick={handleSearch} className="flex items-center justify-center w-8 h-8 bg-[#1C6EFF] hover:bg-[#4FA1FF] rounded-r-[2px]">
          <Search className="w-4 h-4 text-white" />
        </button>
        <button onClick={handleRefresh} className="flex items-center justify-center w-8 h-8 border-y border-r border-[#D3D7DE] hover:border-[#1C6EFF] bg-white rounded-r-[2px]">
          <RefreshCw className="w-4 h-4 text-[#6F7785]" />
        </button>
      </div>
    </div>
  );

  // 表格组件（复用）
  const DataTable = () => (
    <div className="h-[calc(600px-80px)] mt-2 px-3 pb-3 overflow-hidden">
      <div className="h-full rounded-[2px] border border-[#E1E5EB] overflow-hidden bg-white">
        <div className="h-full overflow-auto [&::-webkit-scrollbar]:h-[6px] [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px]">
          <table className="border-collapse" style={{ minWidth: '1200px' }}>
            <thead className="sticky top-0 z-20">
              <tr className="h-8 bg-[#EDF1F7]">
                {TABLE_COLUMNS.map((col, idx) => (
                  <th key={col.key} className={cn("h-8 px-3 text-[12px] font-normal text-[#454C59] bg-[#EDF1F7] border-r border-[#E1E5EB] text-left", idx === TABLE_COLUMNS.length - 1 && "sticky right-0 z-30 border-l-2 border-l-[#E1E5EB]")}>
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {currentData.map((row, idx) => (
                <tr key={idx} className="h-9 hover:bg-[#F7F9FC]">
                  <td className="px-3 text-[12px] text-[#6F7785] border-b border-[#E8EAED] bg-white">{startIndex + idx + 1}</td>
                  <td className="px-3 text-[12px] text-[#454C59] border-b border-[#E8EAED] bg-white">{row.time}</td>
                  <td className="px-3 text-[12px] text-[#1C6EFF] border-b border-[#E8EAED] bg-white">{row.user}</td>
                  <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.macAddress}</td>
                  <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.ipLocation}</td>
                  <td className="px-3 text-[12px] text-[#2F3540] border-b border-[#E8EAED] bg-white">{row.clientIp}</td>
                  <td className="px-3 text-[12px] border-b border-[#E8EAED] sticky right-0 bg-white z-10 border-l-2 border-l-[#E1E5EB]">
                    <button className="text-[#1C6EFF] hover:text-[#4FA1FF]">详情</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="flex items-center justify-between mt-2 px-1">
        <div className="text-[12px] text-[#454C59]">共 {totalItems} 条</div>
        <div className="flex items-center gap-2">
          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className={cn("w-7 h-7 text-[14px]", currentPage === 1 ? 'text-[#A1A7B3]' : 'text-[#454C59] hover:bg-[#F7F9FC]')}> &lt; </button>
          <span className="text-[12px] text-[#454C59]">{currentPage} / {totalPages}</span>
          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} className={cn("w-7 h-7 text-[14px]", currentPage === totalPages ? 'text-[#A1A7B3]' : 'text-[#454C59] hover:bg-[#F7F9FC]')}> &gt; </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full overflow-auto p-3">
      {/* 白色卡片背景包裹两个标题 */}
      <div className="bg-white rounded-[2px] border border-[#E1E5EB]">
        {/* 标题1：高级搜索（筛选面板） */}
        <div className="p-4 border-b border-[#E1E5EB]">
          <h3 className="text-[14px] font-medium text-[#2F3540] mb-2">高级搜索（筛选面板）</h3>
          <div className="h-[500px] overflow-hidden">
            <SearchBox />
            <DataTable />
          </div>
        </div>

        {/* 标题2：高级搜索（基础样式） */}
        <div className="p-4">
          <h3 className="text-[14px] font-medium text-[#2F3540] mb-2">高级搜索（基础样式）</h3>
          <div className="h-[200px] bg-[#F7F8FA] rounded-[2px] border border-[#E1E5EB] flex items-center justify-center">
            <span className="text-[14px] text-[#A1A7B3]">内容占位</span>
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
        <p className="text-[13px] text-[#6F7785] leading-6">高级搜索组件提供了一种灵活、高效的数据筛选方案，帮助用户快速定位目标数据。</p>
      </div>
      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">功能对比</h3>
        <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#EDF1F7]">
                <th className="px-4 py-2 text-left text-[12px] text-[#454C59] font-medium">功能点</th>
                <th className="px-4 py-2 text-left text-[12px] text-[#454C59] font-medium">基础样式</th>
                <th className="px-4 py-2 text-left text-[12px] text-[#454C59] font-medium">下拉面板</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-[#E8EAED]"><td className="px-4 py-2 text-[12px] text-[#2F3540]">交互方式</td><td className="px-4 py-2 text-[12px] text-[#6F7785]">点击输入框展开筛选条件</td><td className="px-4 py-2 text-[12px] text-[#6F7785]">点击输入框展开下拉面板</td></tr>
              <tr className="border-t border-[#E8EAED]"><td className="px-4 py-2 text-[12px] text-[#2F3540]">多条件组合</td><td className="px-4 py-2 text-[12px] text-[#6F7785]">标签式展示，横向排列</td><td className="px-4 py-2 text-[12px] text-[#6F7785]">标签式展示，横向排列</td></tr>
              <tr className="border-t border-[#E8EAED]"><td className="px-4 py-2 text-[12px] text-[#2F3540]">选择类筛选</td><td className="px-4 py-2 text-[12px] text-[#6F7785]">下拉框选择</td><td className="px-4 py-2 text-[12px] text-[#6F7785]">下拉面板选择</td></tr>
              <tr className="border-t border-[#E8EAED]"><td className="px-4 py-2 text-[12px] text-[#2F3540]">适用场景</td><td className="px-4 py-2 text-[12px] text-[#6F7785]">筛选条件较少的场景</td><td className="px-4 py-2 text-[12px] text-[#6F7785]">筛选条件较多或复杂的场景</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AdvancedSearchPage() {
  const [activeTab, setActiveTab] = useState<'guide' | 'demo' | 'advantage'>('demo');

  const tabs = [
    { key: 'guide', label: '设计指南' },
    { key: 'demo', label: '体验DEMO' },
    { key: 'advantage', label: '优势对比' },
  ] as const;

  return (
    <div className="h-screen flex flex-col bg-[#F7F9FC]">
      {/* 顶部 Tab 导航 */}
      <div className="flex items-center justify-center px-4 pt-3">
        <div className="flex items-center h-9 px-1 bg-[#EDF1F7] rounded-full">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 h-7 text-[14px] rounded-full transition-all ${
                activeTab === tab.key
                  ? 'bg-[#1C6EFF] text-white'
                  : 'text-[#6F7785] hover:text-[#2F3540]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {/* 内容区域 */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'guide' && <GuideContent />}
        {activeTab === 'demo' && <DemoContent />}
        {activeTab === 'advantage' && <AdvantageContent />}
      </div>
    </div>
  );
}

export default AdvancedSearchPage;
