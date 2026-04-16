'use client';

import { useState } from 'react';
import { BookOpen, Monitor, TrendingUp, ChevronRight, Menu } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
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
          导航栏是用户界面中用于在不同页面或功能模块之间进行导航的组件。
          支持多级菜单、展开/收起、选中状态等功能，提供清晰的导航路径。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">结构组成</h3>
        
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">1</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">顶部导航栏</p>
              <p className="text-[12px] text-[#6F7785] mt-1">高度 56px，包含 Logo、菜单切换、用户信息等</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">2</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">侧边导航栏</p>
              <p className="text-[12px] text-[#6F7785] mt-1">宽度 240px（展开）/ 54px（收起），深色背景</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">3</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">菜单项</p>
              <p className="text-[12px] text-[#6F7785] mt-1">支持四级深度，包含图标、文字、展开指示器</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">4</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">分类标题</p>
              <p className="text-[12px] text-[#6F7785] mt-1">灰色展示，作为导航项的分类标识</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">视觉规范</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">侧边栏背景</p>
            <div className="w-full h-8 bg-[#272E38] rounded-[2px] flex items-center justify-center">
              <span className="text-[10px] text-[#A1A7B3]">#272E38</span>
            </div>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">选中态背景</p>
            <div className="w-full h-8 bg-gradient-to-r from-[rgba(28,110,255,0.2)] to-transparent rounded-[2px] flex items-center justify-center">
              <span className="text-[10px] text-[#1C6EFF]">渐变蓝 20%</span>
            </div>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">激活指示条</p>
            <div className="flex gap-2">
              <div className="w-1 h-8 bg-[#1C6EFF] rounded-[2px]" />
              <span className="text-[12px] text-[#2F3540] self-center">3px 蓝色垂直条</span>
            </div>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <p className="text-[12px] text-[#6F7785] mb-2">分类标题</p>
            <div className="text-[11px] text-[#6F7785] uppercase tracking-wide">
              CATEGORY TITLE
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 体验DEMO内容
function DemoContent() {
  const [siderCollapsed, setSiderCollapsed] = useState(false);
  const [selectedKey, setSelectedKey] = useState('ui-advanced-search');

  // 模拟菜单数据
  const menuData = [
    {
      key: 'ui-component',
      label: 'UI组件',
      isCategory: true,
      children: [
        { key: 'ui-advanced-search', label: '高级搜索' },
        { key: 'ui-object-selector', label: '对象选择器' },
        { key: 'ui-navigation', label: '导航栏' },
      ],
    },
    {
      key: 'business-rule',
      label: '业务规范',
      isCategory: true,
      children: [
        { key: 'biz-authorization', label: '授权管理' },
        { key: 'biz-alert', label: '告警管理' },
        { key: 'biz-delivery', label: '交付上架' },
      ],
    },
  ];

  return (
    <div className="space-y-4">
      {/* 预览区域 */}
      <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden">
        <div className="bg-[#F7F9FC] px-3 py-2 border-b border-[#E1E5EB]">
          <h4 className="text-[13px] font-medium text-[#2F3540]">导航栏预览</h4>
        </div>
        <div className="h-[400px] flex">
          {/* 模拟侧边栏 */}
          <div
            className={cn(
              "h-full bg-[#272E38] flex flex-col transition-all duration-300",
              siderCollapsed ? "w-[54px]" : "w-[240px]"
            )}
          >
            {/* 标题栏 */}
            <div className="h-12 flex items-center justify-between px-4 border-b border-[#1E2530]">
              {!siderCollapsed && (
                <span className="text-[16px] font-normal text-[#A1A7B3]">
                  控制台
                </span>
              )}
              <button
                onClick={() => setSiderCollapsed(!siderCollapsed)}
                className="p-1.5 hover:bg-[rgba(255,255,255,0.05)] rounded transition-colors"
              >
                {siderCollapsed ? (
                  <ChevronRight className="w-4 h-4 text-[#A1A7B3]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#A1A7B3] rotate-180" />
                )}
              </button>
            </div>
            
            {/* 菜单 */}
            <nav className="flex-1 overflow-y-auto py-2">
              {menuData.map(item => (
                <div key={item.key}>
                  {/* 分类标题 */}
                  {item.isCategory && (
                    <div className="px-4 py-2 mt-2 first:mt-0">
                      <span className="text-[11px] text-[#6F7785] uppercase tracking-wide">
                        {item.label}
                      </span>
                    </div>
                  )}
                  
                  {/* 子菜单 */}
                  {item.children?.map(child => {
                    const isSelected = selectedKey === child.key;
                    return (
                      <div
                        key={child.key}
                        onClick={() => setSelectedKey(child.key)}
                        className={cn(
                          "flex items-center h-9 px-3 cursor-pointer transition-colors relative",
                          isSelected && [
                            "bg-gradient-to-r from-[rgba(28,110,255,0.2)] to-transparent",
                            "before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-[#1C6EFF]",
                          ],
                          !isSelected && "hover:bg-[rgba(255,255,255,0.05)]"
                        )}
                      >
                        <span
                          className={cn(
                            "text-[13px] transition-colors",
                            isSelected ? "text-white font-semibold" : "text-[#EDF1F7] font-normal"
                          )}
                        >
                          {child.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>
          
          {/* 主内容区 */}
          <div className="flex-1 bg-white p-4">
            <div className="text-center py-20">
              <p className="text-[14px] text-[#2F3540]">
                当前选中：<span className="text-[#1C6EFF] font-medium">
                  {menuData.flatMap(m => m.children || []).find(m => m.key === selectedKey)?.label}
                </span>
              </p>
              <p className="text-[12px] text-[#A1A7B3] mt-2">
                侧边栏当前状态：{siderCollapsed ? '收起 (54px)' : '展开 (240px)'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 交互说明 */}
      <div className="border border-[#E1E5EB] rounded-[2px] p-4">
        <h4 className="text-[13px] font-medium text-[#2F3540] mb-3">交互说明</h4>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-start gap-2">
            <div className="w-8 h-8 bg-[#F7F9FC] rounded-[2px] flex items-center justify-center">
              <Menu className="w-4 h-4 text-[#6F7785]" />
            </div>
            <div>
              <p className="text-[12px] font-medium text-[#2F3540]">展开/收起</p>
              <p className="text-[11px] text-[#6F7785]">点击切换按钮控制侧边栏宽度</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-8 h-8 bg-[#F7F9FC] rounded-[2px] flex items-center justify-center">
              <ChevronRight className="w-4 h-4 text-[#6F7785]" />
            </div>
            <div>
              <p className="text-[12px] font-medium text-[#2F3540]">hover展开</p>
              <p className="text-[11px] text-[#6F7785]">收起时hover可临时展开</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <div className="w-8 h-8 bg-[#E8F4FF] rounded-[2px] flex items-center justify-center">
              <div className="w-1 h-4 bg-[#1C6EFF]" />
            </div>
            <div>
              <p className="text-[12px] font-medium text-[#2F3540]">选中态</p>
              <p className="text-[11px] text-[#6F7785]">左侧3px蓝色指示条</p>
            </div>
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
          导航栏组件提供了清晰的导航结构和良好的用户体验，支持多种布局和交互方式。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">功能对比</h3>
        <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#EDF1F7]">
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">功能特性</th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">本导航栏</th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">普通导航</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E5EB]">
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">多级菜单</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持四级深度</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">通常仅支持二级</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">收起展开</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持 hover 临时展开</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">部分支持</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">状态记忆</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">跨菜单切换记忆</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">不支持</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">分类标识</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持灰色分类标题</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">不支持</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">选中态</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">渐变背景 + 激活条</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">仅背景色变化</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">使用场景</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">企业后台</h4>
            <p className="text-[12px] text-[#6F7785]">复杂的业务系统，需要多级导航</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">控制台</h4>
            <p className="text-[12px] text-[#6F7785]">设备或系统管理界面</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">管理后台</h4>
            <p className="text-[12px] text-[#6F7785]">权限管理、配置中心</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">组件库导航</h4>
            <p className="text-[12px] text-[#6F7785]">UI组件和业务规范展示</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NavigationPage() {
  const [activeTab, setActiveTab] = useState('design-guide');

  return (
    <>
      {/* 标题栏 */}
      <div className="h-12 flex items-center px-3 box-border border-b border-[#E1E5EB]">
        <h1 className="text-[16px] font-semibold text-[#2F3540]">导航栏</h1>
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
