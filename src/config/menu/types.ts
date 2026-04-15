/**
 * aTrust 零信任控制中心 - 菜单类型定义
 */

// 订阅模式类型
export type SubscriptionMode = 'full' | 'branch' | 'office';

// 订阅模式中文名
export const SUBSCRIPTION_MODE_LABELS: Record<SubscriptionMode, string> = {
  full: '全订阅',
  branch: '分支组网',
  office: '办公安全',
};

// 菜单项类型
export interface MenuItem {
  key: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  children?: MenuItem[];
  // 订阅模式过滤：不设置表示所有模式都显示
  subscriptionModes?: SubscriptionMode[];
}

// 一级菜单类型
export interface TopMenu {
  key: string;
  label: string;
  children: MenuItem[];
  // 订阅模式过滤
  subscriptionModes?: SubscriptionMode[];
  // 分支组网特殊过滤：仅显示指定的子菜单 keys
  branchOnlyKeys?: string[];
}

// 菜单历史状态类型
export interface MenuHistory {
  [topKey: string]: string; // 记录每个一级菜单下最后选中的叶子节点 key
}

// 分类类型 - 用于分组导航项
export interface MenuCategory {
  key: string;
  label: string;
  children: MenuItem[];
}
