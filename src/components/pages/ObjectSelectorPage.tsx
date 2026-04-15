'use client';

import { useState } from 'react';
import { BookOpen, Monitor, TrendingUp, Users, Folder, Check, Search } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

// Tab配置
const PAGE_TABS = [
  { value: 'design-guide', label: '设计指南', icon: BookOpen },
  { value: 'demo', label: '体验 DEMO', icon: Monitor },
  { value: 'advantage', label: '优势对比', icon: TrendingUp },
];

// 设计指南内容
function DesignGuideContent() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-[#F7F9FC] rounded-[2px] p-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">组件概述</h3>
        <p className="text-[13px] text-[#6F7785] leading-6">
          对象选择器是一种用于从树形结构或列表中选择一个或多个对象的组件。
          支持单选、多选、搜索过滤等功能，适用于用户选择、部门选择、资源选择等场景。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">交互流程</h3>
        
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">1</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">展开选择器</p>
              <p className="text-[12px] text-[#6F7785] mt-1">点击触发按钮，展开对象选择面板</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">2</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">浏览对象</p>
              <p className="text-[12px] text-[#6F7785] mt-1">通过树形结构或列表浏览可选择的对象</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">3</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">搜索筛选</p>
              <p className="text-[12px] text-[#6F7785] mt-1">使用搜索框快速定位目标对象</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">4</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">确认选择</p>
              <p className="text-[12px] text-[#6F7785] mt-1">勾选目标对象后点击确认，完成选择</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">视觉规范</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">选中态</p>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-[2px] bg-[#1C6EFF] flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-[12px] text-[#2F3540]">蓝色背景 + 白色勾选图标</span>
            </div>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">悬停态</p>
            <div className="px-2 py-1 bg-[#F7F9FC] rounded-[2px]">
              <span className="text-[12px] text-[#2F3540]">背景色 #F7F9FC</span>
            </div>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">圆角</p>
            <p className="text-[12px] text-[#2F3540] font-medium">全局锁定 2px</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">搜索框</p>
            <p className="text-[12px] text-[#2F3540]">高度 32px，圆角 2px</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 体验DEMO内容
function DemoContent() {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [selectedDepts, setSelectedDepts] = useState<string[]>([]);
  const [userSearch, setUserSearch] = useState('');
  const [deptSearch, setDeptSearch] = useState('');

  // 模拟用户数据
  const users = [
    { id: '1', name: '张三', dept: '研发部', avatar: 'Z' },
    { id: '2', name: '李四', dept: '产品部', avatar: 'L' },
    { id: '3', name: '王五', dept: '设计部', avatar: 'W' },
    { id: '4', name: '赵六', dept: '市场部', avatar: 'Z' },
    { id: '5', name: '钱七', dept: '运营部', avatar: 'Q' },
  ];

  // 模拟部门数据
  const departments = [
    { id: 'd1', name: '总公司', children: [
      { id: 'd1-1', name: '研发部', children: [
        { id: 'd1-1-1', name: '前端组' },
        { id: 'd1-1-2', name: '后端组' },
      ]},
      { id: 'd1-2', name: '产品部' },
      { id: 'd1-3', name: '设计部' },
    ]},
    { id: 'd2', name: '分公司', children: [
      { id: 'd2-1', name: '市场部' },
      { id: 'd2-2', name: '运营部' },
    ]},
  ];

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.dept.toLowerCase().includes(userSearch.toLowerCase())
  );

  const toggleUser = (id: string) => {
    setSelectedUsers(prev => 
      prev.includes(id) ? prev.filter(uid => uid !== id) : [...prev, id]
    );
  };

  const toggleDept = (id: string) => {
    setSelectedDepts(prev => 
      prev.includes(id) ? prev.filter(did => did !== id) : [...prev, id]
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-2 gap-6">
        {/* 用户选择器 */}
        <div className="border border-[#E1E5EB] rounded-[2px]">
          <div className="px-3 py-2 bg-[#EDF1F7] border-b border-[#E1E5EB]">
            <h4 className="text-[13px] font-medium text-[#2F3540]">选择用户</h4>
          </div>
          <div className="p-3">
            {/* 搜索框 */}
            <div className="relative mb-3">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A7B3]" />
              <Input
                placeholder="搜索用户..."
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="pl-8 h-8 text-[12px] rounded-[2px] border-[#D3D7DE]"
              />
            </div>
            
            {/* 用户列表 */}
            <div className="space-y-1 max-h-[240px] overflow-y-auto">
              {filteredUsers.map(user => (
                <div
                  key={user.id}
                  onClick={() => toggleUser(user.id)}
                  className={cn(
                    "flex items-center gap-2 px-2 py-1.5 rounded-[2px] cursor-pointer transition-colors",
                    selectedUsers.includes(user.id)
                      ? "bg-[#E8F4FF]"
                      : "hover:bg-[#F7F9FC]"
                  )}
                >
                  <div className={cn(
                    "w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0",
                    selectedUsers.includes(user.id)
                      ? "bg-[#1C6EFF] border-[#1C6EFF]"
                      : "border-[#D3D7DE]"
                  )}>
                    {selectedUsers.includes(user.id) && (
                      <Check className="w-3 h-3 text-white" />
                    )}
                  </div>
                  <div className="w-7 h-7 rounded-full bg-[#1C6EFF] flex items-center justify-center text-white text-[11px] font-medium">
                    {user.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-[#2F3540] truncate">{user.name}</p>
                    <p className="text-[11px] text-[#6F7785] truncate">{user.dept}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {selectedUsers.length > 0 && (
            <div className="px-3 py-2 border-t border-[#E1E5EB] bg-[#FAFBFC]">
              <p className="text-[11px] text-[#6F7785]">
                已选择 {selectedUsers.length} 个用户
              </p>
            </div>
          )}
        </div>

        {/* 部门选择器 */}
        <div className="border border-[#E1E5EB] rounded-[2px]">
          <div className="px-3 py-2 bg-[#EDF1F7] border-b border-[#E1E5EB]">
            <h4 className="text-[13px] font-medium text-[#2F3540]">选择部门</h4>
          </div>
          <div className="p-3">
            {/* 搜索框 */}
            <div className="relative mb-3">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A7B3]" />
              <Input
                placeholder="搜索部门..."
                value={deptSearch}
                onChange={(e) => setDeptSearch(e.target.value)}
                className="pl-8 h-8 text-[12px] rounded-[2px] border-[#D3D7DE]"
              />
            </div>
            
            {/* 部门树 */}
            <div className="space-y-1 max-h-[240px] overflow-y-auto">
              {departments.map(dept => (
                <DeptItem
                  key={dept.id}
                  dept={dept}
                  selectedDepts={selectedDepts}
                  onToggle={toggleDept}
                  searchTerm={deptSearch}
                />
              ))}
            </div>
          </div>
          {selectedDepts.length > 0 && (
            <div className="px-3 py-2 border-t border-[#E1E5EB] bg-[#FAFBFC]">
              <p className="text-[11px] text-[#6F7785]">
                已选择 {selectedDepts.length} 个部门
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 选中结果展示 */}
      <div className="border border-[#E1E5EB] rounded-[2px]">
        <div className="px-3 py-2 bg-[#EDF1F7] border-b border-[#E1E5EB]">
          <h4 className="text-[13px] font-medium text-[#2F3540]">已选结果</h4>
        </div>
        <div className="p-3">
          <div className="flex flex-wrap gap-2">
            {selectedUsers.map(uid => {
              const user = users.find(u => u.id === uid);
              return user && (
                <span
                  key={uid}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-[#E8F4FF] text-[#1C6EFF] text-[12px] rounded-[2px]"
                >
                  <Users className="w-3 h-3" />
                  {user.name}
                  <button
                    onClick={() => toggleUser(uid)}
                    className="hover:text-[#CF171D] transition-colors"
                  >
                    ×
                  </button>
                </span>
              );
            })}
            {selectedDepts.map(did => (
              <span
                key={did}
                className="inline-flex items-center gap-1 px-2 py-1 bg-[#E8F4FF] text-[#1C6EFF] text-[12px] rounded-[2px]"
              >
                <Folder className="w-3 h-3" />
                {did}
                <button
                  onClick={() => toggleDept(did)}
                  className="hover:text-[#CF171D] transition-colors"
                >
                  ×
                </button>
              </span>
            ))}
            {selectedUsers.length === 0 && selectedDepts.length === 0 && (
              <p className="text-[12px] text-[#6F7785]">请选择对象</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 部门树项接口
interface DeptNode {
  id: string;
  name: string;
  children?: DeptNode[];
}

// 部门树项组件
function DeptItem({ 
  dept, 
  selectedDepts, 
  onToggle, 
  searchTerm,
  level = 0 
}: { 
  dept: DeptNode;
  selectedDepts: string[];
  onToggle: (id: string) => void;
  searchTerm: string;
  level?: number;
}) {
  const hasChildren = dept.children && dept.children.length > 0;
  const isSelected = selectedDepts.includes(dept.id);
  
  const matchesSearch = dept.name.toLowerCase().includes(searchTerm.toLowerCase());
  const childMatches = hasChildren && dept.children?.some((child: DeptNode) => 
    child.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (child.children && child.children.some((grandChild: DeptNode) => 
      grandChild.name.toLowerCase().includes(searchTerm.toLowerCase())
    ))
  );

  if (searchTerm && !matchesSearch && !childMatches) {
    return null;
  }

  return (
    <div>
      <div
        onClick={() => onToggle(dept.id)}
        className={cn(
          "flex items-center gap-2 px-2 py-1.5 rounded-[2px] cursor-pointer transition-colors",
          isSelected
            ? "bg-[#E8F4FF]"
            : "hover:bg-[#F7F9FC]"
        )}
        style={{ paddingLeft: `${8 + level * 16}px` }}
      >
        <div className={cn(
          "w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0",
          isSelected
            ? "bg-[#1C6EFF] border-[#1C6EFF]"
            : "border-[#D3D7DE]"
        )}>
          {isSelected && (
            <Check className="w-3 h-3 text-white" />
          )}
        </div>
        <Folder className="w-4 h-4 text-[#6F7785] shrink-0" />
        <span className="text-[12px] text-[#2F3540] truncate">{dept.name}</span>
      </div>
      {hasChildren && (
        <div className="mt-1">
          {dept.children?.map((child: DeptNode) => (
            <DeptItem
              key={child.id}
              dept={child}
              selectedDepts={selectedDepts}
              onToggle={onToggle}
              searchTerm={searchTerm}
              level={level + 1}
            />
          ))}
        </div>
      )}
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
          对象选择器组件提供了灵活、高效的对象选择方案，支持多种选择模式和交互方式。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">功能对比</h3>
        <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#EDF1F7]">
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">功能特性</th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">对象选择器</th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">普通下拉框</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E5EB]">
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">树形结构</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">不支持</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">多选模式</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">部分支持</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">搜索过滤</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持实时搜索</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">支持</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">批量选择</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持全选/取消全选</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">不支持</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">结果预览</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">已选标签展示</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">仅显示数量</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">使用场景</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">用户授权</h4>
            <p className="text-[12px] text-[#6F7785]">选择用户或部门进行权限分配</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">资源分配</h4>
            <p className="text-[12px] text-[#6F7785]">选择服务器或设备进行资源配置</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">消息推送</h4>
            <p className="text-[12px] text-[#6F7785]">选择接收人或接收部门</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">数据筛选</h4>
            <p className="text-[12px] text-[#6F7785]">选择筛选条件进行数据过滤</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ObjectSelectorPage() {
  const [activeTab, setActiveTab] = useState('design-guide');

  return (
    <>
      {/* 标题栏 */}
      <div className="h-12 flex items-center px-3 box-border border-b border-[#E1E5EB]">
        <h1 className="text-[16px] font-semibold text-[#2F3540]">对象选择器</h1>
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
            <DemoContent />
          </TabsContent>

          <TabsContent value="advantage" className="mt-4">
            <AdvantageContent />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
