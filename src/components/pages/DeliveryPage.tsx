'use client';

import { useState } from 'react';
import { BookOpen, Monitor, TrendingUp, Package, CheckCircle, Clock, XCircle, Upload, FileText, Settings, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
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
          交付上架是用于管理产品或服务上架流程的模块，支持从创建、审核到发布的完整生命周期管理。
          确保产品质量和一致性，提升交付效率。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">上架流程</h3>
        
        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#E8F4FF] flex items-center justify-center mb-2">
              <FileText className="w-6 h-6 text-[#1C6EFF]" />
            </div>
            <span className="text-[12px] text-[#2F3540]">资料准备</span>
          </div>
          <div className="flex-1 h-[2px] bg-[#E1E5EB] mx-4" />
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#E8F4FF] flex items-center justify-center mb-2">
              <Settings className="w-6 h-6 text-[#1C6EFF]" />
            </div>
            <span className="text-[12px] text-[#2F3540]">配置审核</span>
          </div>
          <div className="flex-1 h-[2px] bg-[#E1E5EB] mx-4" />
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#E8F4FF] flex items-center justify-center mb-2">
              <CheckCircle className="w-6 h-6 text-[#1C6EFF]" />
            </div>
            <span className="text-[12px] text-[#2F3540]">测试验证</span>
          </div>
          <div className="flex-1 h-[2px] bg-[#E1E5EB] mx-4" />
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-[#12A679] flex items-center justify-center mb-2">
              <Upload className="w-6 h-6 text-white" />
            </div>
            <span className="text-[12px] text-[#2F3540]">正式发布</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">核心功能</h3>
        
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">1</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">产品管理</p>
              <p className="text-[12px] text-[#6F7785] mt-1">产品的增删改查、版本管理</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">2</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">审核流程</p>
              <p className="text-[12px] text-[#6F7785] mt-1">多级审核、驳回修改</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">3</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">版本控制</p>
              <p className="text-[12px] text-[#6F7785] mt-1">版本记录、灰度发布、回滚</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">4</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">发布管理</p>
              <p className="text-[12px] text-[#6F7785] mt-1">定时发布、批量发布、环境管理</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 体验DEMO内容
function DemoContent() {
  const [filterStatus, setFilterStatus] = useState('all');

  // 产品数据
  const products = [
    { 
      id: '1', 
      name: '企业安全网关', 
      version: 'v2.3.1',
      category: '网络安全',
      status: 'published',
      author: '张三',
      updateTime: '2026-03-20 14:30:00',
      description: '企业级网络安全防护产品'
    },
    { 
      id: '2', 
      name: '数据加密系统', 
      version: 'v1.5.0',
      category: '数据安全',
      status: 'pending',
      author: '李四',
      updateTime: '2026-03-22 10:00:00',
      description: '端到端数据加密解决方案'
    },
    { 
      id: '3', 
      name: '身份认证中心', 
      version: 'v3.0.2',
      category: '身份安全',
      status: 'draft',
      author: '王五',
      updateTime: '2026-03-23 09:15:00',
      description: '统一身份认证与授权管理'
    },
    { 
      id: '4', 
      name: '日志审计平台', 
      version: 'v2.1.0',
      category: '安全合规',
      status: 'rejected',
      author: '赵六',
      updateTime: '2026-03-21 16:45:00',
      description: '全方位日志采集与分析'
    },
    { 
      id: '5', 
      name: '威胁检测引擎', 
      version: 'v1.2.5',
      category: '威胁防护',
      status: 'published',
      author: '钱七',
      updateTime: '2026-03-19 11:20:00',
      description: 'AI驱动的威胁智能检测'
    },
  ];

  const filteredProducts = filterStatus === 'all'
    ? products
    : products.filter(p => p.status === filterStatus);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#E8FFF4] text-[#12A679] text-[11px] rounded-[2px]">
            <CheckCircle className="w-3 h-3" />
            已发布
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#FFF4E5] text-[#E8A317] text-[11px] rounded-[2px]">
            <Clock className="w-3 h-3" />
            待审核
          </span>
        );
      case 'draft':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#F7F9FC] text-[#6F7785] text-[11px] rounded-[2px]">
            <FileText className="w-3 h-3" />
            草稿
          </span>
        );
      case 'rejected':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#FFE8E8] text-[#CF171D] text-[11px] rounded-[2px]">
            <XCircle className="w-3 h-3" />
            已驳回
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-4">
      {/* 操作栏 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button 
            size="sm" 
            variant={filterStatus === 'all' ? 'default' : 'outline'}
            className={cn(
              "h-8 text-[12px]",
              filterStatus === 'all' ? "bg-[#1C6EFF]" : ""
            )}
            onClick={() => setFilterStatus('all')}
          >
            全部 ({products.length})
          </Button>
          <Button 
            size="sm" 
            variant={filterStatus === 'published' ? 'default' : 'outline'}
            className={cn(
              "h-8 text-[12px]",
              filterStatus === 'published' ? "bg-[#1C6EFF]" : ""
            )}
            onClick={() => setFilterStatus('published')}
          >
            已发布 ({products.filter(p => p.status === 'published').length})
          </Button>
          <Button 
            size="sm" 
            variant={filterStatus === 'pending' ? 'default' : 'outline'}
            className={cn(
              "h-8 text-[12px]",
              filterStatus === 'pending' ? "bg-[#1C6EFF]" : ""
            )}
            onClick={() => setFilterStatus('pending')}
          >
            待审核 ({products.filter(p => p.status === 'pending').length})
          </Button>
          <Button 
            size="sm" 
            variant={filterStatus === 'draft' ? 'default' : 'outline'}
            className={cn(
              "h-8 text-[12px]",
              filterStatus === 'draft' ? "bg-[#1C6EFF]" : ""
            )}
            onClick={() => setFilterStatus('draft')}
          >
            草稿 ({products.filter(p => p.status === 'draft').length})
          </Button>
        </div>
        <Button size="sm" className="h-8 text-[12px] bg-[#1C6EFF] hover:bg-[#4FA1FF]">
          <Plus className="w-4 h-4 mr-1" />
          新增产品
        </Button>
      </div>

      {/* 产品列表 */}
      <div className="border border-[#E1E5EB] rounded-[2px]">
        <div className="overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#EDF1F7]">
                <th className="px-4 py-2.5 text-[11px] font-medium text-[#454C59] text-left">产品信息</th>
                <th className="px-4 py-2.5 text-[11px] font-medium text-[#454C59] text-left">分类</th>
                <th className="px-4 py-2.5 text-[11px] font-medium text-[#454C59] text-left">版本</th>
                <th className="px-4 py-2.5 text-[11px] font-medium text-[#454C59] text-left">状态</th>
                <th className="px-4 py-2.5 text-[11px] font-medium text-[#454C59] text-left">更新时间</th>
                <th className="px-4 py-2.5 text-[11px] font-medium text-[#454C59] text-left">操作人</th>
                <th className="px-4 py-2.5 text-[11px] font-medium text-[#454C59] text-left">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E5EB]">
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-[#FAFBFC] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[2px] bg-[#E8F4FF] flex items-center justify-center shrink-0">
                        <Package className="w-5 h-5 text-[#1C6EFF]" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-medium text-[#2F3540] truncate">{product.name}</p>
                        <p className="text-[11px] text-[#6F7785] truncate mt-0.5">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-[12px] text-[#6F7785]">{product.category}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-[12px] text-[#2F3540]">{product.version}</span>
                  </td>
                  <td className="px-4 py-3">
                    {getStatusBadge(product.status)}
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-[12px] text-[#6F7785]">{product.updateTime}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-[12px] text-[#6F7785]">{product.author}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="p-1 hover:bg-[#F7F9FC] rounded-[2px] transition-colors" title="查看">
                        <Eye className="w-4 h-4 text-[#6F7785]" />
                      </button>
                      <button className="p-1 hover:bg-[#F7F9FC] rounded-[2px] transition-colors" title="编辑">
                        <Edit className="w-4 h-4 text-[#6F7785]" />
                      </button>
                      <button className="p-1 hover:bg-[#FFE8E8] rounded-[2px] transition-colors" title="删除">
                        <Trash2 className="w-4 h-4 text-[#CF171D]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-12 h-12 text-[#D3D7DE] mx-auto mb-3" />
            <p className="text-[13px] text-[#6F7785]">暂无产品数据</p>
          </div>
        )}
      </div>

      {/* 分页 */}
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-[#6F7785]">共 {filteredProducts.length} 条</span>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center border border-[#D3D7DE] rounded-[2px] text-[#A1A7B3] cursor-not-allowed">
            <span className="text-[12px]">上一页</span>
          </button>
          <button className="w-8 h-8 flex items-center justify-center bg-[#1C6EFF] text-white rounded-[2px] text-[12px]">
            1
          </button>
          <button className="w-8 h-8 flex items-center justify-center border border-[#D3D7DE] rounded-[2px] text-[#A1A7B3] cursor-not-allowed">
            <span className="text-[12px]">下一页</span>
          </button>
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
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">交付上架优势</h3>
        <p className="text-[13px] text-[#6F7785] leading-6">
          提供一站式的产品交付管理方案，覆盖从创建到发布的完整生命周期，提升交付效率和质量。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">能力对比</h3>
        <div className="border border-[#E1E5EB] rounded-[2px] overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-[#EDF1F7]">
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">功能特性</th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">本方案</th>
                <th className="px-4 py-3 text-[12px] font-medium text-[#454C59] text-left">传统方案</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E1E5EB]">
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">流程自动化</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">全流程自动化流转</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">手动传递文档</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">版本管理</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持版本回滚、灰度发布</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">仅简单记录</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">审核机制</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">多级审核、驳回修改</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">单一审核节点</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">发布策略</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持定时、批量、灰度</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">仅手动发布</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">审计追溯</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">完整操作日志</td>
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
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">SaaS 产品发布</h4>
            <p className="text-[12px] text-[#6F7785]">多租户产品快速上架与更新</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">内部工具发布</h4>
            <p className="text-[12px] text-[#6F7785]">企业内部工具的统一管理</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">合作伙伴</h4>
            <p className="text-[12px] text-[#6F7785]">生态产品接入与审核</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">应用市场</h4>
            <p className="text-[12px] text-[#6F7785]">第三方应用的上架与管理</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DeliveryPage() {
  const [activeTab, setActiveTab] = useState('design-guide');

  return (
    <>
      {/* 标题栏 */}
      <div className="h-12 flex items-center px-3 box-border border-b border-[#E1E5EB]">
        <h1 className="text-[16px] font-semibold text-[#2F3540]">交付上架</h1>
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
