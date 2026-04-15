'use client';

import { useState } from 'react';
import { BookOpen, Monitor, TrendingUp, Shield, Users, Check, Plus, Search } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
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
          授权管理是一种用于控制用户对系统功能和数据访问权限的机制。
          通过角色、资源、操作的组合配置，实现精细化的权限控制。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">核心概念</h3>
        
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">1</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">用户 (User)</p>
              <p className="text-[12px] text-[#6F7785] mt-1">系统的实际使用者，可以是个人或服务账户</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">2</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">角色 (Role)</p>
              <p className="text-[12px] text-[#6F7785] mt-1">权限的集合，简化授权管理</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">3</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">资源 (Resource)</p>
              <p className="text-[12px] text-[#6F7785] mt-1">需要被保护的对象，如页面、数据、设备等</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">4</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">操作 (Action)</p>
              <p className="text-[12px] text-[#6F7785] mt-1">对资源的操作，如查看、编辑、删除等</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">权限模型</h3>
        <div className="bg-[#F7F9FC] rounded-[2px] p-4">
          <div className="flex items-center justify-center gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#1C6EFF] rounded-[2px] flex items-center justify-center mx-auto mb-2">
                <Users className="w-8 h-8 text-white" />
              </div>
              <p className="text-[12px] text-[#2F3540]">用户</p>
            </div>
            <div className="text-[#6F7785]">→</div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#12A679] rounded-[2px] flex items-center justify-center mx-auto mb-2">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <p className="text-[12px] text-[#2F3540]">角色</p>
            </div>
            <div className="text-[#6F7785]">→</div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[#E8A317] rounded-[2px] flex items-center justify-center mx-auto mb-2">
                <Check className="w-8 h-8 text-white" />
              </div>
              <p className="text-[12px] text-[#2F3540]">权限</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 体验DEMO内容
function DemoContent() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [permissions, setPermissions] = useState<Record<string, string[]>>({
    'admin': ['user:view', 'user:edit', 'user:delete', 'config:view', 'config:edit', 'log:view'],
    'operator': ['user:view', 'config:view', 'log:view'],
    'viewer': ['user:view', 'config:view'],
  });
  const [searchTerm, setSearchTerm] = useState('');

  // 角色列表
  const roles = [
    { id: 'admin', name: '管理员', desc: '拥有系统全部权限', memberCount: 3 },
    { id: 'operator', name: '运维人员', desc: '负责日常运维操作', memberCount: 8 },
    { id: 'viewer', name: '查看者', desc: '仅可查看数据', memberCount: 15 },
  ];

  // 权限分组
  const permissionGroups = [
    {
      group: '用户管理',
      permissions: [
        { id: 'user:view', name: '查看用户' },
        { id: 'user:edit', name: '编辑用户' },
        { id: 'user:delete', name: '删除用户' },
        { id: 'user:add', name: '新增用户' },
      ],
    },
    {
      group: '配置管理',
      permissions: [
        { id: 'config:view', name: '查看配置' },
        { id: 'config:edit', name: '编辑配置' },
        { id: 'config:export', name: '导出配置' },
      ],
    },
    {
      group: '日志审计',
      permissions: [
        { id: 'log:view', name: '查看日志' },
        { id: 'log:export', name: '导出日志' },
        { id: 'log:delete', name: '删除日志' },
      ],
    },
  ];

  const togglePermission = (roleId: string, permId: string) => {
    setPermissions(prev => ({
      ...prev,
      [roleId]: prev[roleId].includes(permId)
        ? prev[roleId].filter(p => p !== permId)
        : [...prev[roleId], permId]
    }));
  };

  const filteredRoles = roles.filter(r =>
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-3 gap-6">
        {/* 角色列表 */}
        <div className="border border-[#E1E5EB] rounded-[2px]">
          <div className="px-3 py-2 bg-[#EDF1F7] border-b border-[#E1E5EB] flex items-center justify-between">
            <h4 className="text-[13px] font-medium text-[#2F3540]">角色列表</h4>
            <Button size="sm" variant="ghost" className="h-6 px-2 text-[11px]">
              <Plus className="w-3 h-3 mr-1" />
              新增
            </Button>
          </div>
          <div className="p-3">
            {/* 搜索框 */}
            <div className="relative mb-3">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A1A7B3]" />
              <Input
                placeholder="搜索角色..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 h-8 text-[12px] rounded-[2px] border-[#D3D7DE]"
              />
            </div>
            
            {/* 角色列表 */}
            <div className="space-y-1">
              {filteredRoles.map(role => (
                <div
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={cn(
                    "p-2 rounded-[2px] cursor-pointer transition-colors",
                    selectedRole === role.id
                      ? "bg-[#E8F4FF] border border-[#1C6EFF]"
                      : "hover:bg-[#F7F9FC] border border-transparent"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-medium text-[#2F3540]">{role.name}</span>
                    <span className="text-[11px] text-[#6F7785]">{role.memberCount}人</span>
                  </div>
                  <p className="text-[11px] text-[#6F7785] mt-1">{role.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 权限配置 */}
        <div className="col-span-2 border border-[#E1E5EB] rounded-[2px]">
          <div className="px-3 py-2 bg-[#EDF1F7] border-b border-[#E1E5EB]">
            <h4 className="text-[13px] font-medium text-[#2F3540]">
              权限配置
              {selectedRole && (
                <span className="ml-2 text-[#1C6EFF]">
                  - {roles.find(r => r.id === selectedRole)?.name}
                </span>
              )}
            </h4>
          </div>
          <div className="p-3 max-h-[400px] overflow-y-auto">
            {selectedRole ? (
              <div className="space-y-4">
                {permissionGroups.map(group => (
                  <div key={group.group}>
                    <h5 className="text-[12px] font-medium text-[#2F3540] mb-2 flex items-center">
                      <Shield className="w-4 h-4 mr-1 text-[#6F7785]" />
                      {group.group}
                    </h5>
                    <div className="grid grid-cols-3 gap-2">
                      {group.permissions.map(perm => {
                        const isGranted = permissions[selectedRole]?.includes(perm.id);
                        return (
                          <div
                            key={perm.id}
                            onClick={() => togglePermission(selectedRole, perm.id)}
                            className={cn(
                              "flex items-center gap-2 px-2 py-1.5 rounded-[2px] cursor-pointer transition-colors",
                              isGranted
                                ? "bg-[#E8F4FF]"
                                : "hover:bg-[#F7F9FC]"
                            )}
                          >
                            <div className={cn(
                              "w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0",
                              isGranted
                                ? "bg-[#1C6EFF] border-[#1C6EFF]"
                                : "border-[#D3D7DE]"
                            )}>
                              {isGranted && (
                                <Check className="w-3 h-3 text-white" />
                              )}
                            </div>
                            <span className={cn(
                              "text-[12px] truncate",
                              isGranted ? "text-[#1C6EFF]" : "text-[#2F3540]"
                            )}>
                              {perm.name}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Shield className="w-12 h-12 text-[#D3D7DE] mx-auto mb-3" />
                <p className="text-[13px] text-[#6F7785]">请选择一个角色进行权限配置</p>
              </div>
            )}
          </div>
          {selectedRole && (
            <div className="px-3 py-2 border-t border-[#E1E5EB] bg-[#FAFBFC] flex items-center justify-between">
              <span className="text-[11px] text-[#6F7785]">
                已配置 {permissions[selectedRole]?.length || 0} 项权限
              </span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="h-7 text-[11px]">
                  重置
                </Button>
                <Button size="sm" className="h-7 text-[11px] bg-[#1C6EFF] hover:bg-[#4FA1FF]">
                  保存
                </Button>
              </div>
            </div>
          )}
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
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">授权管理优势</h3>
        <p className="text-[13px] text-[#6F7785] leading-6">
          基于 RBAC (基于角色的访问控制) 模型，提供灵活、高效的权限管理方案。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">方案对比</h3>
        <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#EDF1F7]">
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">特性</th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">本方案</th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">传统方案</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E5EB]">
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">权限粒度</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">细粒度到操作级</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">通常仅到模块级</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">管理复杂度</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">低，通过角色批量授权</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">高，需逐个用户配置</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">权限继承</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持角色组合</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">不支持</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">变更效率</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">修改角色即可批量生效</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">需逐个修改</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">审计追溯</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">完整操作记录</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">难以追溯</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">应用场景</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">企业组织</h4>
            <p className="text-[12px] text-[#6F7785]">多部门、多层级的权限管理需求</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">SaaS 平台</h4>
            <p className="text-[12px] text-[#6F7785]">多租户权限隔离与控制</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">运维系统</h4>
            <p className="text-[12px] text-[#6F7785]">分级运维权限管理</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">数据平台</h4>
            <p className="text-[12px] text-[#6F7785]">数据资源访问控制</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AuthorizationPage() {
  const [activeTab, setActiveTab] = useState('design-guide');

  return (
    <>
      {/* 标题栏 */}
      <div className="h-12 flex items-center px-3 box-border border-b border-[#E1E5EB]">
        <h1 className="text-[16px] font-semibold text-[#2F3540]">授权管理</h1>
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
