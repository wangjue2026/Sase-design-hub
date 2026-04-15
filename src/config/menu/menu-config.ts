/**
 * aTrust 零信任控制中心 - 完整菜单配置
 */

import {
  Search,
  CircleDot,
  LayoutList,
  KeyRound,
  Bell,
  PackageCheck,
} from 'lucide-react';
import type { TopMenu, MenuItem, MenuCategory } from './types';

// ============================================================
// 分类菜单配置 - 左侧导航栏使用
// ============================================================

// UI组件分类
const uiComponentsCategory: MenuItem[] = [
  {
    key: 'advanced-search',
    label: '高级搜索',
    icon: Search,
  },
  {
    key: 'object-selector',
    label: '对象选择器',
    icon: CircleDot,
  },
  {
    key: 'navigation-bar',
    label: '导航栏',
    icon: LayoutList,
  },
];

// 业务规范分类
const businessRulesCategory: MenuItem[] = [
  {
    key: 'authorization-management',
    label: '授权管理',
    icon: KeyRound,
  },
  {
    key: 'alert-management',
    label: '告警管理',
    icon: Bell,
  },
  {
    key: 'delivery-shelf',
    label: '交付上架',
    icon: PackageCheck,
  },
];

// 完整分类配置
export const categoryConfig: MenuCategory[] = [
  {
    key: 'ui-components',
    label: 'UI组件',
    children: uiComponentsCategory,
  },
  {
    key: 'business-rules',
    label: '业务规范',
    children: businessRulesCategory,
  },
];

// ============================================================
// 旧的一级菜单配置（保留用于 TopMenu 类型兼容）
// ============================================================

// 监控中心（保留）
const monitorCenter: MenuItem[] = [
  {
    key: 'device-status',
    label: '设备状态',
  },
];

// 完整菜单配置
export const menuConfig: TopMenu[] = [
  {
    key: 'monitor-center',
    label: '监控中心',
    children: monitorCenter,
  },
];

// 根据订阅模式过滤一级菜单
export function filterTopMenusBySubscription(
  topMenus: TopMenu[],
  mode: string
): TopMenu[] {
  return topMenus.filter((menu) => {
    if (!menu.subscriptionModes) return true;
    return menu.subscriptionModes.includes(mode as any);
  });
}

// 根据订阅模式过滤子菜单
export function filterMenuItemsBySubscription(
  items: MenuItem[],
  mode: string,
  topMenu?: TopMenu
): MenuItem[] {
  let filteredItems = items;

  // 分支组网特殊处理：如果一级菜单有 branchOnlyKeys，则只显示指定的子菜单
  if (mode === 'branch' && topMenu?.branchOnlyKeys) {
    filteredItems = items.filter((item) =>
      topMenu.branchOnlyKeys!.includes(item.key)
    );
  } else {
    // 常规订阅模式过滤
    filteredItems = items.filter((item) => {
      if (!item.subscriptionModes) return true;
      return item.subscriptionModes.includes(mode as any);
    });
  }

  // 递归处理子菜单（不再传递 branchOnlyKeys 逻辑，避免影响更深层次的子菜单）
  return filteredItems.map((item) => ({
    ...item,
    children: item.children
      ? filterMenuItemsBySubscription(item.children, mode)
      : undefined,
  }));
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
      const result = getAllParentKeys(item.key, item.children, [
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
