/**
 * aTrust 零信任控制中心 - 完整菜单配置
 */

import type { TopMenu, MenuItem } from './types';

// 新导航结构 - UI组件分类
const uiComponents: MenuItem[] = [
  {
    key: 'ui-advanced-search',
    label: '高级搜索',
    category: 'UI组件',
  },
  {
    key: 'ui-object-selector',
    label: '对象选择器',
    category: 'UI组件',
  },
  {
    key: 'ui-navigation',
    label: '导航栏',
    category: 'UI组件',
  },
];

// 新导航结构 - 业务规范分类
const businessRules: MenuItem[] = [
  {
    key: 'biz-authorization',
    label: '授权管理',
    category: '业务规范',
  },
  {
    key: 'biz-alert',
    label: '告警管理',
    category: '业务规范',
  },
  {
    key: 'biz-delivery',
    label: '交付上架',
    category: '业务规范',
  },
];

// 完整菜单配置
export const menuConfig: TopMenu[] = [
  {
    key: 'ui-component',
    label: 'UI组件',
    children: uiComponents,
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
export function filterMenuItemsBySubscription(
  items: MenuItem[],
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _mode: string,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _topMenu?: TopMenu
): MenuItem[] {
  return items;
}

// 递归查找第一个叶子节点
export function findFirstLeafNode(items: MenuItem[]): string | null {
  for (const item of items) {
    if (item.children && item.children.length > 0) {
      const leaf = findFirstLeafNode(item.children);
      if (leaf) return leaf;
    } else {
      return item.key;
    }
  }
  return null;
}

// 获取所有父级 keys
export function getAllParentKeys(
  targetKey: string,
  items: MenuItem[],
  parentKeys: string[] = []
): string[] {
  for (const item of items) {
    if (item.key === targetKey) {
      return parentKeys;
    }
    if (item.children) {
      const result = getAllParentKeys(targetKey, item.children, [
        ...parentKeys,
        item.key,
      ]);
      if (result.length > 0 || item.children.some((c) => c.key === targetKey)) {
        return result;
      }
    }
  }
  return [];
}

// 根据 key 查找菜单项
export function findMenuItemByKey(
  key: string,
  items: MenuItem[]
): MenuItem | null {
  for (const item of items) {
    if (item.key === key) return item;
    if (item.children) {
      const found = findMenuItemByKey(key, item.children);
      if (found) return found;
    }
  }
  return null;
}
