/**
 * aTrust 零信任控制中心 - 完整菜单配置
 */

import type { TopMenu, MenuItem } from './types';

// 体验愿景
const visionItems: MenuItem[] = [
  {
    key: 'vision-experience',
    label: '体验愿景',
  },
];

// 组件规范分类
const componentSpecs: MenuItem[] = [
  {
    key: 'comp-advanced-search',
    label: '高级搜索',
    category: '组件规范',
  },
  {
    key: 'comp-device-selector-multi',
    label: '设备选择器（多选）',
    category: '组件规范',
  },
  {
    key: 'comp-device-selector-single',
    label: '设备选择器（单选）',
    category: '组件规范',
  },
  {
    key: 'comp-user-selector',
    label: '用户选择器',
    category: '组件规范',
  },
  {
    key: 'comp-table-operations',
    label: '表格操作',
    category: '组件规范',
  },
  {
    key: 'comp-detail-page',
    label: '详情页',
    category: '组件规范',
  },
];

// 业务规范分类
const businessRules: MenuItem[] = [
  {
    key: 'biz-authorization',
    label: '授权管理',
    category: '业务规范',
    disabled: true,
  },
  {
    key: 'biz-alert',
    label: '告警管理',
    category: '业务规范',
    disabled: true,
  },
  {
    key: 'biz-admin-authorization',
    label: '管理员分级分权',
    category: '业务规范',
    disabled: true,
  },
];

// 完整菜单配置
export const menuConfig: TopMenu[] = [
  {
    key: 'vision',
    label: '体验愿景',
    children: visionItems,
  },
  {
    key: 'component-spec',
    label: '组件规范',
    children: componentSpecs,
  },
  {
    key: 'business-rule',
    label: '业务规范',
    children: businessRules,
  },
];

// 根据订阅模式过滤一级菜单（简化版本，新导航不需要过滤）
export function filterTopMenusBySubscription(
  topMenus: TopMenu[],
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _mode: string
): TopMenu[] {
  return topMenus;
}

// 根据订阅模式过滤子菜单（简化版本，新导航不需要过滤）
export function filterMenusBySubscription(
  topMenus: TopMenu[],
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _mode: string
): TopMenu[] {
  return topMenus;
}
