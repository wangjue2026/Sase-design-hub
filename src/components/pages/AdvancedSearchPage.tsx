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
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

// 
const LOG_TABS = [
  { value: 'user-log', label: '' },
  { value: 'access-log', label: '' },
  { value: 'user-security-log', label: '' },
];

// 
const TIME_QUICK_OPTIONS = [
  { value: 'today', label: '' },
  { value: '24h', label: '24' },
  { value: '3d', label: '3' },
  { value: '7d', label: '7' },
  { value: '30d', label: '30' },
  { value: 'custom', label: '' },
];

// 
const QUICK_FILTERS = [
  { key: 'level-high', label: '', value: 'high' },
  { key: 'level-medium', label: '', value: 'medium' },
  { key: 'level-low', label: '', value: 'low' },
  { key: 'status-success', label: '', value: 'success' },
  { key: 'status-fail', label: '', value: 'fail' },
];

// 
const TABLE_COLUMNS = [
  { key: 'time', label: '', width: 180 },
  { key: 'user', label: '', width: 140 },
  { key: 'userAnalysis', label: '', width: 100 },
  { key: 'organization', label: '', width: 140 },
  { key: 'userDirectory', label: '', width: 120 },
  { key: 'terminal', label: '', width: 100 },
  { key: 'terminalAnalysis', label: '', width: 100 },
  { key: 'macAddress', label: 'MAC', width: 150 },
  { key: 'assetType', label: '', width: 80 },
  { key: 'clientIp', label: 'IP', width: 120 },
  { key: 'ipAnalysis', label: 'IP', width: 80 },
  { key: 'ipLocation', label: 'IP', width: 140 },
  { key: 'loginLocationAnalysis', label: '', width: 120 },
  { key: 'proxyIp', label: 'IP', width: 80 },
  { key: 'operationType', label: '', width: 180 },
  { key: 'result', label: '', width: 180 },
  { key: 'operation', label: '', width: 100 },
];

// 
const SEARCH_FIELDS = TABLE_COLUMNS.map(col => ({
  key: col.key,
  label: col.label,
}));

// 
const FILTER_CATEGORIES = [
  {
    title: '',
    fields: [
      { key: 'user', label: '', fieldKey: 'actor.name', type: 'input' },
      { key: 'displayName', label: '', fieldKey: 'actor.displayName', type: 'input' },
      { key: 'organization', label: '', fieldKey: 'actor.groupPath', type: 'input' },
      { key: 'userDirectory', label: '', fieldKey: 'actor.domain', type: 'select', options: ['', '', ''], defaultSelected: true },
      { key: 'authServer', label: '', fieldKey: 'actor.loginDomain', type: 'select', options: ['AD', 'LDAP', 'OAuth2.0'], defaultSelected: true },
    ],
  },
  {
    title: '',
    fields: [
      { key: 'terminalName', label: '', fieldKey: 'src.dvc.hostname', type: 'input' },
      { key: 'macAddress', label: 'MAC', fieldKey: 'src.dvc.mac', type: 'input' },
      { key: 'terminalId', label: '', fieldKey: 'src.dvc.id', type: 'input' },
      { key: 'terminalAnalysis', label: '', fieldKey: 'src.dvc.tags', type: 'select', options: ['', '', '', ''], defaultSelected: true },
    ],
  },
  {
    title: '',
    fields: [
      { key: 'clientIp', label: 'IP', fieldKey: 'src.ip', type: 'input' },
      { key: 'ipAnalysis', label: 'IP', fieldKey: 'src.ipTags', type: 'select', options: ['IP', 'IP', 'VPN', ''], defaultSelected: true },
      { key: 'ipLocation', label: 'IP', fieldKey: 'src.geo._addr', type: 'input' },
      { key: 'ipCountry', label: '/', fieldKey: 'src.geo.country', type: 'select', options: ['', '', '', '', ''], defaultSelected: true },
      { key: 'ipCity', label: '', fieldKey: 'src.geo.city', type: 'select', options: ['', '', '', '', ''], defaultSelected: true },
    ],
  },
  {
    title: '',
    fields: [
      { key: 'mainType', label: '', fieldKey: 'event.mainType', type: 'select', options: ['', '', '', ''], defaultSelected: true },
      { key: 'subType', label: '', fieldKey: 'event.subType', type: 'select', options: ['', '', '', '', ''], defaultSelected: true },
      { key: 'targetType', label: '', fieldKey: 'target.type', type: 'input' },
      { key: 'targetName', label: '', fieldKey: 'target.name', type: 'input' },
      { key: 'targetId', label: 'ID', fieldKey: 'target.id', type: 'input' },
    ],
  },
];

// 
const MORE_FILTER_CATEGORIES = [
  {
    title: '',
    fields: [
      { key: 'riskLevel', label: '', fieldKey: 'security.riskLevel', type: 'select', options: ['', '', '', '', ''] },
      { key: 'isRisk', label: '', fieldKey: '_isRisk', type: 'select', options: ['', ''] },
      { key: 'result', label: '', fieldKey: 'event.result', type: 'select', options: ['', '', '', ''] },
    ],
  },
  {
    title: '',
    fields: [
      { key: 'aclName', label: '', fieldKey: 'acl.name', type: 'input' },
      { key: 'aclCode', label: '', fieldKey: 'acl.code', type: 'input' },
    ],
  },
  {
    title: '',
    fields: [
      { key: 'eventId', label: '', fieldKey: 'event.id', type: 'input' },
      { key: 'sessionId', label: 'ID', fieldKey: 'actor.sTraceId', type: 'input' },
      { key: 'dataSource', label: '', fieldKey: 'vendor._datasource', type: 'select', options: ['', 'VPN', '', '', ''] },
    ],
  },
];

// 
const OPERATORS = [
  { value: '=', label: '=' },
  { value: '!=', label: '' },
  { value: 'in', label: 'in' },
  { value: 'not in', label: 'not in' },
  { value: 'is null', label: '' },
  { value: 'is not null', label: '' },
];

// 
const getOperatorDisplayLabel = (operatorValue: string) => {
  switch (operatorValue) {
    case '=': return '=';
    case '!=': return '';
    case 'in': return 'in';
    case 'not in': return 'not in';
    case 'is null': return '';
    case 'is not null': return '';
    default: return operatorValue;
  }
};

// 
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

// 
interface FilterCondition {
  id: string;
  fieldKey: string;
  fieldLabel: string;
  operator: string;
  value: string;
  step: 'field' | 'operator' | 'value';
  options?: string[];
  type: 'input' | 'select' | 'keyword';
  inputFields?: string[];
}

// 128
const generateLogData = () => {
  const users = [
    { id: '24305', name: '' },
    { id: '18762', name: '' },
    { id: '32901', name: '' },
    { id: '14567', name: '' },
    { id: '27894', name: '' },
    { id: '31542', name: '' },
    { id: '19823', name: '' },
    { id: '25671', name: '' },
  ];
  
  const orgs = [
    '/BG/',
    '/BG/',
    '/BG/',
    '/BG/',
    '/BG/',
    '/BG/',
    '//',
    '//',
  ];
  
  const directories = ['', '', ''];
  const terminals = ['PC-Devin-001', 'MacBook-Pro-15', 'Windows-Desk-23', 'Dell-Precision-5520', 'ThinkPad-X1-007'];
  const terminalTags = ['', '', '', '', ''];
  const ips = ['192.168.1.101', '10.0.15.234', '172.16.32.89', '203.156.78.201', '10.10.5.67'];
  const ipTags = ['IP', 'IP', 'VPN', ''];
  const countries = ['', '', '', '', ''];
  const cities = ['', '', '', '', '', '', '', ''];
  const mainTypes = ['', '', '', '', ''];
  const subTypes = ['', '', '', '', '', ''];
  const results = ['', '', '', ''];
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
      user: `${user.id}${user.name}`,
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
      loginLocationAnalysis: Math.random() > 0.5 ? '' : '-',
      proxyIp: Math.random() > 0.7 ? '10.0.0.1' : '-',
      operationType: mainTypes[Math.floor(Math.random() * mainTypes.length)],
      result: results[Math.floor(Math.random() * results.length)],
      isSecurityLog: isSecurity,
    });
  }
  
  return data;
};

const LOG_DATA = generateLogData();

// ID
const generateId = () => Math.random().toString(36).substr(2, 9);

// 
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

// 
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
            alt=""
            className="w-full h-auto"
          />
        ) : (
          <div className="h-64 flex items-center justify-center bg-[#F7F9FC] rounded-[2px]">
            <span className="text-[13px] text-[#6F7785]">...</span>
          </div>
        )}
      </div>
    </div>
  );
}

// DEMO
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
  const [searchInput, setSearchInput] = useState('');
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [moreSearchInput, setMoreSearchInput] = useState('');
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [selectedValue, setSelectedValue] = useState('');
  const [showValueSelect, setShowValueSelect] = useState(false);
  const keywordInputRef = useRef<HTMLInputElement>(null);
  const keywordDropdownRef = useRef<HTMLDivElement>(null);
  const advancedFilterRef = useRef<HTMLDivElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const searchSuggestionsRef = useRef<HTMLDivElement>(null);
  const fieldDropdownRef = useRef<HTMLDivElement>(null);
  const operatorDropdownRef = useRef<HTMLDivElement>(null);
  const valueSelectRef = useRef<HTMLDivElement>(null);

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
      
      if (!isInsideSearchBox && !isInsideFieldDropdown && !isInsideKeywordDropdown && !isInsideAdvancedFilter && !isInsideSearchSuggestions) {
        setShowFieldDropdown(false);
        setShowKeywordDropdown(false);
        setShowAdvancedFilter(false);
        setShowSearchSuggestions(false);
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

  const handleKeywordInput = useCallback((value: string) => {
    setKeywordInput(value);
    setShowKeywordDropdown(true);
  }, []);

  // 
  const getInputFieldLabels = () => {
    return FILTER_CATEGORIES
      .flatMap(c => c.fields)
      .filter(f => f.type === 'input')
      .map(f => f.label);
  };

  //  tooltip 
  const getTagTooltipContent = (condition: FilterCondition) => {
    if (condition.fieldKey === '__keyword__' || condition.type === 'keyword') {
      const fieldLabels = condition.inputFields || getInputFieldLabels();
      return {
        main: `${condition.fieldLabel} ${condition.operator} ${condition.value}`,
        sub: `${fieldLabels.join('')}`,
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
            fieldLabel: '',
            operator: '=',
            value: keywordInput,
            step: 'value' as const,
            type: 'keyword' as const,
            inputFields: inputFieldLabels,
          },
        ];
      });
      setKeywordInput('');
      setShowKeywordDropdown(false);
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
            operator: '=',
            value: keywordInput,
            step: 'value' as const,
            type: field.type as 'input' | 'select',
            inputFields: field.type === 'input' ? inputFieldLabels : undefined,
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
      const inputFieldLabels = getInputFieldLabels();
      const newCondition: FilterCondition = {
        id: generateId(),
        fieldKey: '__keyword__',
        fieldLabel: '',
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
  
  // 
  const totalItems = tableData.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);
  const currentData = tableData.slice(startIndex, endIndex);

  return (
    <div className="flex-1 overflow-auto p-4">
      {/* 1 */}
      <div className="mb-6">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3"></h3>
        <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden" style={{ height: '600px' }}>
          {/*  */}
          <div className="flex items-start px-3 pt-2">
            <div className="relative flex-1" ref={fieldDropdownRef}>
              <div
                ref={searchBoxRef}
                onClick={() => {
                  const width = searchBoxRef.current?.offsetWidth || 960;
              setFilterPanelWidth(Math.max(960, width));
              setShowAdvancedFilter(true);
              setShowValueSelect(false);
              setShowKeywordDropdown(true);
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
            <div className="flex flex-wrap items-center gap-1 px-2 py-1 min-h-[32px] w-full">
              {/*  */}
              {filterConditions.map((condition) => {
                const tooltipContent = getTagTooltipContent(condition);
                return (
                  <Tooltip key={condition.id} delayDuration={500}>
                    <TooltipTrigger asChild disableFocusTrigger>
                      <div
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
                              {condition.value || ""}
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
                              placeholder=""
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
                    </TooltipTrigger>
                    <TooltipContent 
                      side="bottom" 
                      sideOffset={6}
                      hideArrow
                      className="bg-white border border-[#E1E5EB] rounded-[2px] shadow-[0_2px_8px_rgba(0,0,0,0.08)] px-3 py-2 max-w-[200px] whitespace-normal"
                    >
                      <div className="text-[13px] leading-[20px]">
                        <div className="text-[#2F3540]">{tooltipContent.main}</div>
                        {'sub' in tooltipContent && (
                          <div className="text-[#6F7785] text-[12px] leading-[18px] mt-1">{tooltipContent.sub}</div>
                        )}
                      </div>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
              
              {/*  */}
              <input
                ref={keywordInputRef}
                type="text"
                value={keywordInput}
                onChange={(e) => {
                  setKeywordInput(e.target.value);
                  setSearchInput(e.target.value);
                  setShowAdvancedFilter(false);
                  if (e.target.value) {
                    setShowSearchSuggestions(true);
                  } else {
                    setShowSearchSuggestions(false);
                  }
                }}
                onFocus={() => {
                  setShowAdvancedFilter(false);
                  setShowSearchSuggestions(true);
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
                placeholder={filterConditions.length === 0 ? "" : ""}
                className="h-6 px-2 text-[12px] text-[#2F3540] outline-none bg-transparent flex-1 min-w-[200px] placeholder:text-[#A1A7B3]"
              />
              
              {/*  */}
              {filterConditions.length > 0 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleClearAll();
                  }}
                  className="flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#EDF1F7] shrink-0"
                  title=""
                >
                  <X className="w-3 h-3 text-[#6F7785]" />
                </button>
              )}
            </div>

            {/*  */}
            {showValueSelect && activeConditionId && (() => {
              const condition = filterConditions.find(c => c.id === activeConditionId);
              if (!condition || !condition.options) return null;
              // 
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

          {/*  */}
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
                              // 
                              const inputFieldLabels = getInputFieldLabels();
                              const newCondition: FilterCondition = {
                                id: generateId(),
                                fieldKey: field.fieldKey,
                                fieldLabel: field.label,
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
                              // 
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
                              <img src="/input-icon.svg" alt="" className="w-3.5 h-3.5 shrink-0" />
                            ) : (
                              <img src="/select-icon.svg" alt="" className="w-3.5 h-3.5 shrink-0" />
                            )}
                            <span className="text-[12px] text-[#2F3540] truncate">{field.label}</span>
                            <span className="text-[11px] text-[#A1A7B3] truncate shrink-0">({field.fieldKey})</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/*  */}
                {showMoreFilters && (
                  <div className="mt-4">
                    {/*  -  */}
                    <div className="mb-3 flex items-center justify-end">
                      <div className="flex-1 h-px bg-[#E1E5EB] mr-4" />
                      <button
                        onClick={() => setShowMoreFilters(!showMoreFilters)}
                        className="flex items-center gap-1 text-[13px] text-[#1C6EFF] hover:text-[#1458CC]"
                      >
                        <span></span>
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
                    {/*  -  */}
                    <div className="grid grid-cols-4 gap-4">
                      {MORE_FILTER_CATEGORIES.map((category) => (
                        <div key={category.title}>
                          <div className="text-[12px] text-[#6F7785] mb-2">{category.title}</div>
                          <div className="flex flex-col gap-1.5">
                            {category.fields.map((field) => (
                              <button
                                key={field.key}
                                onClick={() => {
                                  // 
                                  const inputFieldLabels = getInputFieldLabels();
                                  const newCondition: FilterCondition = {
                                    id: generateId(),
                                    fieldKey: field.fieldKey,
                                    fieldLabel: field.label,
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
                                  // 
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
                                  <img src="/input-icon.svg" alt="" className="w-3.5 h-3.5 shrink-0" />
                                ) : (
                                  <img src="/select-icon.svg" alt="" className="w-3.5 h-3.5 shrink-0" />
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

                {/*  */}
                {!showMoreFilters && (
                  <div className="mt-4 flex items-center justify-end">
                    <div className="flex-1 h-px bg-[#E1E5EB] mr-4" />
                    <button
                      onClick={() => setShowMoreFilters(!showMoreFilters)}
                      className="flex items-center gap-1 text-[13px] text-[#1C6EFF] hover:text-[#1458CC]"
                    >
                      <span></span>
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

          {/*  */}
          {showSearchSuggestions && searchInput && (
            <div ref={searchSuggestionsRef} className="absolute top-full left-0 mt-1 w-[400px] bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-50">
              <div className="max-h-[280px] overflow-y-auto [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]">
                {/*  */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleKeywordSuggestionSelect('all');
                    setShowSearchSuggestions(false);
                  }}
                  className="w-full text-left group"
                >
                  <div className="px-4 pt-1.5 pb-0.5 text-[12px] text-[#2F3540] group-hover:bg-[#F7F9FC] transition-colors">
                    "{searchInput}"
                  </div>
                  {/*  */}
                  <div className="px-4 pb-1.5 text-[11px] text-[#A1A7B3] group-hover:text-[#6F7785] group-hover:bg-[#F7F9FC] transition-colors truncate">
                    {FILTER_CATEGORIES.flatMap(c => c.fields.filter(f => f.type === 'input')).map(f => f.label).join('')}
                  </div>
                  {/*  */}
                  <div className="border-t border-[#E1E5EB]" />
                </button>
                {/*  */}
                {FILTER_CATEGORIES.flatMap(category => 
                  category.fields.filter(field => field.type === 'input').map(field => (
                    <button
                      key={field.key}
                      onClick={(e) => {
                        e.stopPropagation();
                        // 
                        const inputFieldLabels = getInputFieldLabels();
                        const newCondition: FilterCondition = {
                          id: generateId(),
                          fieldKey: field.fieldKey,
                          fieldLabel: field.label,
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
                      "{field.label}{searchInput}"
                    </button>
                  ))
                )}
              </div>
            </div>
          )}


          {/*  -  */}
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
        </div>

        {/*  */}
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

      {/*  */}
      <div className="flex flex-col mt-2 px-3 max-h-[600px]">
        <div className="rounded-[2px] border border-[#E1E5EB] overflow-hidden bg-white">
          {/*  */}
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
                          
                        </span>
                      )}
                    </td>
                    <td className="px-3 text-[12px] border-b border-[#E8EAED] bg-white">
                      <span className={cn(
                        row.result === '' ? 'text-[#12A679]' :
                        row.result === '-' ? 'text-[#6F7785]' :
                        'text-[#CF171D]'
                      )}>
                        {row.result}
                      </span>
                    </td>
                    <td className="px-3 text-[12px] border-b border-[#E8EAED] sticky right-0 bg-white z-10 border-l-2 border-l-[#E1E5EB]">
                      <button className="text-[#1C6EFF] hover:text-[#4FA1FF]"></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/*  -  */}
        <div className="flex items-center justify-end gap-4 h-10 px-4 border border-t-0 border-[#E1E5EB] rounded-b-[2px] bg-white">
        {/* XX */}
        <span className="text-[12px] text-[#6F7785]"> {totalItems} </span>

        {/*  */}
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className={`w-7 h-7 flex items-center justify-center text-[14px] ${currentPage === 1 ? 'text-[#A1A7B3] cursor-not-allowed' : 'text-[#454C59] hover:bg-[#F7F9FC]'}`}
          >
            &lt;
          </button>
          
          {/*  */}
          {Array.from({ length: totalPages }, (_, i) => i + 1).reduce((acc: (number | string)[], pageNum, idx, arr) => {
            //  +  + 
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
              <span key={`ellipsis-${idx}`} className="w-7 h-7 flex items-center justify-center text-[#A1A7B3]"></span>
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

        {/*  */}
        <div className="flex items-center gap-3">
          {/*  */}
          <div className="flex items-center gap-1.5 text-[12px] text-[#454C59]">
            <span></span>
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
            <span></span>
          </div>

          {/*  */}
          <div className="flex items-center gap-1.5 text-[12px] text-[#454C59]">
            <span></span>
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
            <span></span>
          </div>
        </div>
      </div>
      </div>
    </div>

      {/* 2 */}
      <div>
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3"></h3>
        <div className="border border-[#E1E5EB] rounded-[2px] h-[200px] bg-[#F7F9FC]"></div>
      </div>
    </div>
  );
}

// 
function AdvantageContent() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-[#F7F9FC] rounded-[2px] p-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3"></h3>
        <p className="text-[13px] text-[#6F7785] leading-6">
          
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]"></h3>
        <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#EDF1F7]">
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left"></th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left"></th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E5EB]">
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]"></td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]"></td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]"></td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]"></td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]"> =innot in </td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]"></td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]"></td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]"></td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]"></td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]"></td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]"> is null/is not null</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]"></td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]"></td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]"></td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]"></h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2"></h4>
            <p className="text-[12px] text-[#6F7785]"></p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2"></h4>
            <p className="text-[12px] text-[#6F7785]"></p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2"></h4>
            <p className="text-[12px] text-[#6F7785]"></p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2"></h4>
            <p className="text-[12px] text-[#6F7785]"></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdvancedSearchPage() {
  const [activeTab, setActiveTab] = useState('design-guide');
  
  //  Tab 
  const pageTabs = [
    { value: 'design-guide', label: '' },
    { value: 'demo', label: ' DEMO' },
    { value: 'advantage', label: '' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* PageHeader  */}
      <PageHeader
        title=""
        tabs={pageTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
      
      {/*  -  */}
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
