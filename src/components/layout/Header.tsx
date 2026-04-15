'use client';

import { SearchOutlined } from '@ant-design/icons';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SUBSCRIPTION_MODE_LABELS, type SubscriptionMode, type TopMenu } from '@/config/menu';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface HeaderProps {
  topMenus: TopMenu[];
  currentTopKey: string;
  subscriptionMode: SubscriptionMode;
  onTopMenuChange: (key: string) => void;
  onSubscriptionChange: (mode: SubscriptionMode) => void;
}

export function Header({
  topMenus,
  currentTopKey,
  subscriptionMode,
  onTopMenuChange,
  onSubscriptionChange,
}: HeaderProps) {
  return (
    <header className="aTrust-header h-14 bg-white border-b border-[#EDF1F7] flex items-center shrink-0">
      {/* 左侧：品牌区域 */}
      <div className="brand-area flex items-center shrink-0">
        {/* Logo */}
        <Image
          src="/atrust-logo.png"
          alt="aTrust Logo"
          width={40}
          height={40}
          className="ml-4"
        />
        
        {/* 产品名称 */}
        <span className="ml-3 text-base font-semibold text-[#2F3540]">
          零信任控制中心
        </span>
        
        {/* 订阅切换器 */}
        <Select
          value={subscriptionMode}
          onValueChange={(value: string) => onSubscriptionChange(value as SubscriptionMode)}
        >
          <SelectTrigger
            className="ml-6 w-[120px] h-8 text-sm border-[#D3D7DE] bg-white hover:border-[#1C6EFF] focus:ring-0 focus:ring-offset-0"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(SUBSCRIPTION_MODE_LABELS).map(([value, label]) => (
              <SelectItem key={value} value={value} className="text-sm">
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* 中间：一级菜单 */}
      <div className="nav-center flex-1 flex justify-center">
        <Tabs
          value={currentTopKey}
          onValueChange={onTopMenuChange}
          className="bg-transparent"
        >
          <TabsList className="bg-transparent h-auto p-0 gap-1">
            {topMenus.map((menu) => (
              <TabsTrigger
                key={menu.key}
                value={menu.key}
                className={cn(
                  "px-4 py-1.5 text-sm font-normal rounded-full transition-all",
                  "data-[state=active]:bg-[#1C6EFF] data-[state=active]:text-white data-[state=active]:font-medium",
                  "hover:bg-[#F7F9FC] data-[state=active]:hover:bg-[#1C6EFF]",
                  "text-[#454C59] data-[state=active]:text-white"
                )}
              >
                {menu.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* 右侧：操作区域 */}
      <div className="actions-area flex items-center mr-4 shrink-0">
        {/* 搜索图标 */}
        <button className="p-2 hover:bg-[#F7F9FC] rounded-md transition-colors">
          <SearchOutlined className="text-base text-[#6F7785] cursor-pointer hover:text-[#1C6EFF]" />
        </button>
        
        {/* 用户账号 */}
        <div className="flex items-center gap-2 ml-2 pl-3 border-l border-[#EDF1F7]">
          <Avatar className="w-6 h-6">
            <AvatarFallback className="bg-[#1C6EFF] text-white text-xs">
              A
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-[#2F3540]">Admin</span>
        </div>
      </div>
    </header>
  );
}
