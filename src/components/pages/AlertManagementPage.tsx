'use client';

import { useState } from 'react';
import { BookOpen, Monitor, TrendingUp, AlertTriangle, Info, CheckCircle, XCircle, Bell } from 'lucide-react';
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
          告警管理是用于监控系统状态、接收异常事件通知并进行处置的模块。
          支持告警分级、规则配置、通知推送、处置记录等功能。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">告警分级</h3>
        
        <div className="grid grid-cols-4 gap-3">
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-[#CF171D]" />
              <span className="text-[12px] font-medium text-[#CF171D]">紧急</span>
            </div>
            <p className="text-[11px] text-[#6F7785]">系统不可用，需立即处理</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-[#E8A317]" />
              <span className="text-[12px] font-medium text-[#E8A317]">重要</span>
            </div>
            <p className="text-[11px] text-[#6F7785]">影响业务，需尽快处理</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-[#1C6EFF]" />
              <span className="text-[12px] font-medium text-[#1C6EFF]">一般</span>
            </div>
            <p className="text-[11px] text-[#6F7785]">轻微异常，影响较小</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-[#6F7785]" />
              <span className="text-[12px] font-medium text-[#6F7785]">提示</span>
            </div>
            <p className="text-[11px] text-[#6F7785]">信息提醒，无需处理</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">核心流程</h3>
        
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">1</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">告警生成</p>
              <p className="text-[12px] text-[#6F7785] mt-1">根据监控规则自动检测并生成告警</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">2</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">通知推送</p>
              <p className="text-[12px] text-[#6F7785] mt-1">根据配置渠道（邮件、短信、IM）发送通知</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">3</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">告警处置</p>
              <p className="text-[12px] text-[#6F7785] mt-1">确认、解决、转交等处置操作</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">4</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">统计分析</p>
              <p className="text-[12px] text-[#6F7785] mt-1">告警趋势、处置效率等数据分析</p>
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
  const [selectedAlerts, setSelectedAlerts] = useState<string[]>([]);

  // 告警数据
  const alerts = [
    { id: '1', level: 'critical', title: '服务器 CPU 使用率超阈值', source: '192.168.1.10', time: '2026-03-23 20:46:58', status: 'pending' },
    { id: '2', level: 'warning', title: '内存使用率达到 85%', source: '192.168.1.15', time: '2026-03-23 20:45:30', status: 'pending' },
    { id: '3', level: 'info', title: '磁盘空间即将不足', source: '192.168.1.20', time: '2026-03-23 20:40:00', status: 'resolved' },
    { id: '4', level: 'critical', title: '数据库连接失败', source: 'db-server-01', time: '2026-03-23 20:30:00', status: 'resolved' },
    { id: '5', level: 'warning', title: '网络延迟异常', source: 'gateway-01', time: '2026-03-23 20:20:00', status: 'ignored' },
  ];

  const filteredAlerts = filterStatus === 'all' 
    ? alerts 
    : alerts.filter(a => filterStatus === 'pending' ? a.status === 'pending' : a.status === filterStatus);

  const toggleSelect = (id: string) => {
    setSelectedAlerts(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedAlerts.length === filteredAlerts.length) {
      setSelectedAlerts([]);
    } else {
      setSelectedAlerts(filteredAlerts.map(a => a.id));
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'critical':
        return <XCircle className="w-4 h-4 text-[#CF171D]" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-[#E8A317]" />;
      case 'info':
        return <Info className="w-4 h-4 text-[#1C6EFF]" />;
      default:
        return <Bell className="w-4 h-4 text-[#6F7785]" />;
    }
  };

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'critical':
        return <span className="px-1.5 py-0.5 bg-[#FFE8E8] text-[#CF171D] text-[10px] rounded-[2px]">紧急</span>;
      case 'warning':
        return <span className="px-1.5 py-0.5 bg-[#FFF4E5] text-[#E8A317] text-[10px] rounded-[2px]">重要</span>;
      case 'info':
        return <span className="px-1.5 py-0.5 bg-[#E8F4FF] text-[#1C6EFF] text-[10px] rounded-[2px]">一般</span>;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-1.5 py-0.5 bg-[#FFF4E5] text-[#E8A317] text-[10px] rounded-[2px]">待处理</span>;
      case 'resolved':
        return <span className="px-1.5 py-0.5 bg-[#E8FFF4] text-[#12A679] text-[10px] rounded-[2px]">已解决</span>;
      case 'ignored':
        return <span className="px-1.5 py-0.5 bg-[#F7F9FC] text-[#6F7785] text-[10px] rounded-[2px]">已忽略</span>;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-4">
      {/* 统计卡片 */}
      <div className="grid grid-cols-4 gap-3">
        <div className="border border-[#E1E5EB] rounded-[2px] p-3 bg-[#FFE8E8]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#CF171D]">紧急告警</p>
              <p className="text-[24px] font-semibold text-[#CF171D] mt-1">
                {alerts.filter(a => a.level === 'critical' && a.status === 'pending').length}
              </p>
            </div>
            <XCircle className="w-8 h-8 text-[#CF171D] opacity-50" />
          </div>
        </div>
        <div className="border border-[#E1E5EB] rounded-[2px] p-3 bg-[#FFF4E5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#E8A317]">重要告警</p>
              <p className="text-[24px] font-semibold text-[#E8A317] mt-1">
                {alerts.filter(a => a.level === 'warning' && a.status === 'pending').length}
              </p>
            </div>
            <AlertTriangle className="w-8 h-8 text-[#E8A317] opacity-50" />
          </div>
        </div>
        <div className="border border-[#E1E5EB] rounded-[2px] p-3 bg-[#E8F4FF]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#1C6EFF]">一般告警</p>
              <p className="text-[24px] font-semibold text-[#1C6EFF] mt-1">
                {alerts.filter(a => a.level === 'info' && a.status === 'pending').length}
              </p>
            </div>
            <Info className="w-8 h-8 text-[#1C6EFF] opacity-50" />
          </div>
        </div>
        <div className="border border-[#E1E5EB] rounded-[2px] p-3 bg-[#E8FFF4]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-[#12A679]">已解决</p>
              <p className="text-[24px] font-semibold text-[#12A679] mt-1">
                {alerts.filter(a => a.status === 'resolved').length}
              </p>
            </div>
            <CheckCircle className="w-8 h-8 text-[#12A679] opacity-50" />
          </div>
        </div>
      </div>

      {/* 告警列表 */}
      <div className="border border-[#E1E5EB] rounded-[2px]">
        <div className="px-3 py-2 bg-[#EDF1F7] border-b border-[#E1E5EB] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h4 className="text-[13px] font-medium text-[#2F3540]">告警列表</h4>
            <span className="text-[11px] text-[#6F7785]">共 {filteredAlerts.length} 条</span>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              variant={filterStatus === 'all' ? 'default' : 'outline'}
              className={cn(
                "h-7 text-[11px]",
                filterStatus === 'all' ? "bg-[#1C6EFF]" : ""
              )}
              onClick={() => setFilterStatus('all')}
            >
              全部
            </Button>
            <Button 
              size="sm" 
              variant={filterStatus === 'pending' ? 'default' : 'outline'}
              className={cn(
                "h-7 text-[11px]",
                filterStatus === 'pending' ? "bg-[#1C6EFF]" : ""
              )}
              onClick={() => setFilterStatus('pending')}
            >
              待处理
            </Button>
            <Button 
              size="sm" 
              variant={filterStatus === 'resolved' ? 'default' : 'outline'}
              className={cn(
                "h-7 text-[11px]",
                filterStatus === 'resolved' ? "bg-[#1C6EFF]" : ""
              )}
              onClick={() => setFilterStatus('resolved')}
            >
              已解决
            </Button>
          </div>
        </div>
        
        {/* 表头 */}
        <div className="flex items-center px-3 py-2 bg-[#FAFBFC] border-b border-[#E1E5EB]">
          <div className="w-8">
            <input
              type="checkbox"
              checked={selectedAlerts.length === filteredAlerts.length && filteredAlerts.length > 0}
              onChange={toggleSelectAll}
              className="w-4 h-4 rounded-[2px] border-[#D3D7DE]"
            />
          </div>
          <div className="flex-1 grid grid-cols-5 gap-2 text-[11px] text-[#6F7785]">
            <span>告警信息</span>
            <span>来源</span>
            <span>级别</span>
            <span>时间</span>
            <span>状态</span>
          </div>
          <div className="w-24 text-center text-[11px] text-[#6F7785]">操作</div>
        </div>

        {/* 告警项 */}
        <div className="divide-y divide-[#E1E5EB]">
          {filteredAlerts.map(alert => (
            <div
              key={alert.id}
              className={cn(
                "flex items-center px-3 py-2.5 transition-colors",
                selectedAlerts.includes(alert.id) ? "bg-[#E8F4FF]" : "hover:bg-[#FAFBFC]"
              )}
            >
              <div className="w-8">
                <input
                  type="checkbox"
                  checked={selectedAlerts.includes(alert.id)}
                  onChange={() => toggleSelect(alert.id)}
                  className="w-4 h-4 rounded-[2px] border-[#D3D7DE]"
                />
              </div>
              <div className="flex-1 grid grid-cols-5 gap-2 items-center">
                <div className="flex items-center gap-2">
                  {getLevelIcon(alert.level)}
                  <span className="text-[12px] text-[#2F3540] truncate">{alert.title}</span>
                </div>
                <span className="text-[12px] text-[#6F7785] truncate">{alert.source}</span>
                <div>{getLevelBadge(alert.level)}</div>
                <span className="text-[12px] text-[#6F7785]">{alert.time}</span>
                <div>{getStatusBadge(alert.status)}</div>
              </div>
              <div className="w-24 flex items-center justify-center gap-2">
                {alert.status === 'pending' && (
                  <>
                    <Button size="sm" variant="ghost" className="h-6 text-[11px] text-[#1C6EFF]">
                      确认
                    </Button>
                    <Button size="sm" variant="ghost" className="h-6 text-[11px] text-[#12A679]">
                      解决
                    </Button>
                  </>
                )}
                <Button size="sm" variant="ghost" className="h-6 text-[11px]">
                  详情
                </Button>
              </div>
            </div>
          ))}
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
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">告警管理优势</h3>
        <p className="text-[13px] text-[#6F7785] leading-6">
          提供全面的告警监控和处置能力，支持多级别告警、智能通知、自动化处置等功能。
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
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">告警分级</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">四级分级，差异化处理</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">仅简单分级</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">智能通知</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">多渠道、按级别、按时间</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">单一渠道</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">聚合抑制</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">智能聚合，避免告警风暴</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">无聚合</td>
              </tr>
              <tr className="bg-[#FAFBFC]">
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">自动处置</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">支持自动化脚本处置</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">仅人工处置</td>
              </tr>
              <tr>
                <td className="px-4 py-3 text-[12px] text-[#2F3540]">统计分析</td>
                <td className="px-4 py-3 text-[12px] text-[#12A679]">多维度数据分析报表</td>
                <td className="px-4 py-3 text-[12px] text-[#6F7785]">简单统计</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">应用场景</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">基础设施监控</h4>
            <p className="text-[12px] text-[#6F7785]">服务器、网络、存储等基础设施告警</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">应用性能监控</h4>
            <p className="text-[12px] text-[#6F7785]">APM、应用错误率、响应时间告警</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">安全告警</h4>
            <p className="text-[12px] text-[#6F7785]">入侵检测、异常访问、敏感操作告警</p>
          </div>
          <div className="border border-[#E1E5EB] rounded-[2px] p-4">
            <h4 className="text-[13px] font-medium text-[#2F3540] mb-2">业务告警</h4>
            <p className="text-[12px] text-[#6F7785]">业务指标异常、订单失败率告警</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AlertManagementPage() {
  const [activeTab, setActiveTab] = useState('design-guide');

  return (
    <>
      {/* 标题栏 */}
      <div className="h-12 flex items-center px-3 box-border border-b border-[#E1E5EB]">
        <h1 className="text-[16px] font-semibold text-[#2F3540]">告警管理</h1>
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
