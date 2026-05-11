/**
 * SASE Design Hub - 菜单配置
 */

import type { TopMenu, MenuItem } from './types';

// 一级导航
export const TOP_NAV_ITEMS = [
  { key: 'home', label: '首页' },
  { key: 'experience-guide', label: '体验指南' },
  { key: 'business-rule', label: '业务规范' },
  { key: 'ui-component', label: 'UI组件' },
  { key: 'tools-resource', label: '工具与资源' },
] as const;

// UI组件 - 侧边栏菜单
const uiComponentItems: MenuItem[] = [
  {
    key: 'comp-advanced-search',
    label: '高级搜索',
  },
  {
    key: 'comp-device-selector-multi',
    label: '设备选择器（多选）',
  },
  {
    key: 'comp-device-selector-single',
    label: '设备选择器（单选）',
  },
  {
    key: 'comp-user-selector',
    label: '用户选择器',
  },
  {
    key: 'comp-table-operations',
    label: '表格操作',
  },
  {
    key: 'comp-detail-page',
    label: '详情页',
  },
];

// 完整菜单配置（保留兼容）
export const menuConfig: TopMenu[] = [
  {
    key: 'ui-component',
    label: 'UI组件',
    children: uiComponentItems,
  },
  {
    key: 'business-rule',
    label: '业务规范',
    children: [
      {
        key: 'biz-authorization',
        label: '授权管理',
        disabled: true,
      },
      {
        key: 'biz-alert',
        label: '告警管理',
        disabled: true,
      },
      {
        key: 'biz-admin-authorization',
        label: '管理员分级分权',
        disabled: true,
      },
    ],
  },
];

// UI组件侧边栏菜单项
export const UI_COMPONENT_MENU_ITEMS = uiComponentItems;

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
