'use client';

import { useState } from 'react';
import { BookOpen, Monitor, TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';

const PAGE_TABS = [
  { value: 'design-guide', label: '设计指南', icon: BookOpen },
  { value: 'demo', label: '体验 DEMO', icon: Monitor },
  { value: 'advantage', label: '优势对比', icon: TrendingUp },
];

function DesignGuideContent() {
  return (
    <div className="p-6 space-y-6">
      <div className="bg-[#F7F9FC] rounded-[2px] p-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540] mb-3">组件概述</h3>
        <p className="text-[13px] text-[#6F7785] leading-6">
          管理员分级分权是一种权限管理机制，通过将管理员划分为不同级别和权限组，
          实现精细化的管理权限控制，确保系统安全与操作合规。
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="text-[14px] font-semibold text-[#2F3540]">核心概念</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">1</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">超级管理员</p>
              <p className="text-[12px] text-[#6F7785] mt-1">拥有系统所有功能的操作权限，可管理下级管理员</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">2</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">分级管理员</p>
              <p className="text-[12px] text-[#6F7785] mt-1">按组织架构或功能模块划分的管理权限</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#1C6EFF] text-white text-[12px] font-medium shrink-0">3</span>
            <div>
              <p className="text-[13px] font-medium text-[#2F3540]">权限组</p>
              <p className="text-[12px] text-[#6F7785] mt-1">将相关操作权限打包为权限组，便于批量授权</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DemoContent() {
  return (
    <div className="p-6 flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <p className="text-[14px] text-[#6F7785]">管理员分级分权 DEMO 敬请期待</p>
      </div>
    </div>
  );
}

function AdvantageContent() {
  return (
    <div className="p-6 flex items-center justify-center min-h-[400px]">
      <div className="text-center">
        <p className="text-[14px] text-[#6F7785]">优势对比内容敬请期待</p>
      </div>
    </div>
  );
}

export function AdminRolesPage() {
  const [activeTab, setActiveTab] = useState('design-guide');
  const renderContent = () => {
    switch (activeTab) {
      case 'design-guide': return <DesignGuideContent />;
      case 'demo': return <DemoContent />;
      case 'advantage': return <AdvantageContent />;
      default: return <DesignGuideContent />;
    }
  };
  return (
    <div className="h-full flex flex-col">
      <PageHeader title="管理员分级分权" tabs={PAGE_TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="flex-1 overflow-y-auto">{renderContent()}</div>
    </div>
  );
}
