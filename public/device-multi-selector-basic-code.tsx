/**
 * 设备多选-基础版 组件代码块
 * 
 * 使用方式：将此代码复制后，告诉AI"在 xxx 位置，应用以下设备多选的代码块，制作该配置项。"
 * 
 * 技术栈：React + TypeScript + Tailwind CSS
 * 依赖图标库：lucide-react（Search, ChevronLeft, ChevronRight, X, Trash2, List, ExternalLink, Router, Folder）
 * 
 * 本组件为自包含组件，不依赖外部UI组件库（shadcn/ui等），所有UI元素均用原生HTML+Tailwind实现。
 * 设备图标使用 lucide-react 的 Router 图标替代，文件夹图标使用 Folder 图标替代。
 */

'use client';

import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { Search, ChevronLeft, ChevronRight, X, Trash2, List, ExternalLink, Router, Folder } from 'lucide-react';

// ========== 工具函数 ==========
function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(' ');
}

// ========== 数据类型 ==========
interface DeviceItem {
  id: string;
  name: string;
  type: '主' | '备' | null;
  group: string;
  groupName: string;
  status: 'online' | 'offline' | 'pending' | 'fault';
  masterId?: string;
}

interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  isLeaf?: boolean;
}

interface SelectionResult {
  deviceIds: string[];
  groupIds: string[];
}

interface DeviceRowGroup {
  key: string;
  devices: DeviceItem[];
}

// ========== 主备联动映射 ==========
const MASTER_BACKUP_MAP: Record<string, string> = {
  dev4: 'dev5',   dev5: 'dev4',
  dev9: 'dev13',  dev13: 'dev9',
  dev16: 'dev24', dev24: 'dev16',
  dev20: 'dev34', dev34: 'dev20',
  dev28: 'dev42', dev42: 'dev28',
  dev33: 'dev46', dev46: 'dev33',
  dev55: 'dev63', dev63: 'dev55',
  dev65: 'dev52', dev52: 'dev65',
};

// ========== 分组树 ==========
const GROUP_TREE: TreeNode[] = [
  { id: 'root', name: '/', children: [
    { id: 'ungrouped', name: '未分类', isLeaf: true },
    { id: 'shanghai', name: '上海', isLeaf: true },
    { id: 'guangdong', name: '广东', children: [
      { id: 'guangzhou', name: '广州办事处', isLeaf: true },
      { id: 'shenzhen', name: '深圳办事处', isLeaf: true },
      { id: 'dongguan', name: '东莞办事处', isLeaf: true },
    ]},
    { id: 'guangxi', name: '广西', isLeaf: true },
  ]},
];

// ========== 设备数据 ==========
const DEVICES: DeviceItem[] = [
  { id: 'dev1',  name: 'sh-device-1',  type: null,  group: 'shanghai',  groupName: '/上海',          status: 'online' },
  { id: 'dev2',  name: 'sh-device-2',  type: null,  group: 'shanghai',  groupName: '/上海',          status: 'offline' },
  { id: 'dev3',  name: 'sh-device-3',  type: null,  group: 'shanghai',  groupName: '/上海',          status: 'pending' },
  { id: 'dev4',  name: 'sh-device-4',  type: '主',  group: 'shanghai',  groupName: '/上海',          status: 'online',  masterId: undefined },
  { id: 'dev5',  name: 'sh-device-4-backup', type: '备', group: 'shanghai', groupName: '/上海',      status: 'online',  masterId: 'dev4' },
  { id: 'dev6',  name: 'gz-device-1',  type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'online' },
  { id: 'dev7',  name: 'gz-device-2',  type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'fault' },
  { id: 'dev8',  name: 'gz-device-3',  type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'online' },
  { id: 'dev9',  name: 'gz-device-4',  type: '主',  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'online',  masterId: undefined },
  { id: 'dev10', name: 'gz-device-5',  type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'offline' },
  { id: 'dev11', name: 'sz-device-1',  type: null,  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'online' },
  { id: 'dev12', name: 'sz-device-2',  type: null,  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'pending' },
  { id: 'dev13', name: 'sz-device-3',  type: '备',  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'online',  masterId: 'dev9' },
  { id: 'dev14', name: 'sz-device-4',  type: null,  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'online' },
  { id: 'dev15', name: 'dg-device-1',  type: null,  group: 'dongguan',  groupName: '/广东/东莞办事处', status: 'offline' },
  { id: 'dev16', name: 'dg-device-2',  type: '主',  group: 'dongguan',  groupName: '/广东/东莞办事处', status: 'online',  masterId: undefined },
  { id: 'dev17', name: 'dg-device-3',  type: null,  group: 'dongguan',  groupName: '/广东/东莞办事处', status: 'online' },
  { id: 'dev18', name: 'gx-device-1',  type: null,  group: 'guangxi',   groupName: '/广西',           status: 'online' },
  { id: 'dev19', name: 'gx-device-2',  type: null,  group: 'guangxi',   groupName: '/广西',           status: 'pending' },
  { id: 'dev20', name: 'gx-device-3',  type: '主',  group: 'guangxi',   groupName: '/广西',           status: 'online',  masterId: undefined },
  { id: 'dev21', name: 'ug-device-1',  type: null,  group: 'ungrouped', groupName: '/未分类',          status: 'online' },
  { id: 'dev22', name: 'ug-device-2',  type: null,  group: 'ungrouped', groupName: '/未分类',          status: 'fault' },
  { id: 'dev23', name: 'ug-device-3',  type: null,  group: 'ungrouped', groupName: '/未分类',          status: 'offline' },
  { id: 'dev24', name: 'ug-device-4',  type: '备',  group: 'ungrouped', groupName: '/未分类',          status: 'online',  masterId: 'dev16' },
  { id: 'dev25', name: 'sh-device-5',  type: null,  group: 'shanghai',  groupName: '/上海',           status: 'online' },
  { id: 'dev26', name: 'sh-device-6',  type: null,  group: 'shanghai',  groupName: '/上海',           status: 'online' },
  { id: 'dev27', name: 'sh-device-7',  type: null,  group: 'shanghai',  groupName: '/上海',           status: 'offline' },
  { id: 'dev28', name: 'sh-device-8',  type: '主',  group: 'shanghai',  groupName: '/上海',           status: 'online',  masterId: undefined },
  { id: 'dev29', name: 'gz-device-6',  type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'online' },
  { id: 'dev30', name: 'gz-device-7',  type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'pending' },
  { id: 'dev31', name: 'sz-device-5',  type: null,  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'online' },
  { id: 'dev32', name: 'sz-device-6',  type: null,  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'offline' },
  { id: 'dev33', name: 'sz-device-7',  type: '主',  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'online',  masterId: undefined },
  { id: 'dev34', name: 'gx-device-4',  type: '备',  group: 'guangxi',   groupName: '/广西',           status: 'online',  masterId: 'dev20' },
  { id: 'dev35', name: 'dg-device-4',  type: null,  group: 'dongguan',  groupName: '/广东/东莞办事处', status: 'online' },
  { id: 'dev36', name: 'dg-device-5',  type: null,  group: 'dongguan',  groupName: '/广东/东莞办事处', status: 'pending' },
  { id: 'dev37', name: 'gz-device-8',  type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'online' },
  { id: 'dev38', name: 'gz-device-9',  type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'online' },
  { id: 'dev39', name: 'sh-device-9',  type: null,  group: 'shanghai',  groupName: '/上海',           status: 'fault' },
  { id: 'dev40', name: 'sh-device-10', type: null,  group: 'shanghai',  groupName: '/上海',           status: 'online' },
  { id: 'dev41', name: 'gx-device-5',  type: null,  group: 'guangxi',   groupName: '/广西',           status: 'online' },
  { id: 'dev42', name: 'gx-device-6',  type: '备',  group: 'guangxi',   groupName: '/广西',           status: 'online',  masterId: 'dev28' },
  { id: 'dev43', name: 'sz-device-8',  type: null,  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'online' },
  { id: 'dev44', name: 'sz-device-9',  type: null,  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'pending' },
  { id: 'dev45', name: 'dg-device-6',  type: null,  group: 'dongguan',  groupName: '/广东/东莞办事处', status: 'online' },
  { id: 'dev46', name: 'dg-device-7',  type: '备',  group: 'dongguan',  groupName: '/广东/东莞办事处', status: 'online',  masterId: 'dev33' },
  { id: 'dev47', name: 'ug-device-5',  type: null,  group: 'ungrouped', groupName: '/未分类',          status: 'online' },
  { id: 'dev48', name: 'ug-device-6',  type: null,  group: 'ungrouped', groupName: '/未分类',          status: 'offline' },
  { id: 'dev49', name: 'gz-device-10', type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'online' },
  { id: 'dev50', name: 'gz-device-11', type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'online' },
  { id: 'dev51', name: 'sh-device-11', type: null,  group: 'shanghai',  groupName: '/上海',           status: 'online' },
  { id: 'dev52', name: 'sh-device-12', type: '备',  group: 'shanghai',  groupName: '/上海',           status: 'online',  masterId: 'dev65' },
  { id: 'dev53', name: 'sz-device-10', type: null,  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'online' },
  { id: 'dev54', name: 'sz-device-11', type: null,  group: 'shenzhen',  groupName: '/广东/深圳办事处', status: 'offline' },
  { id: 'dev55', name: 'dg-device-8',  type: '主',  group: 'dongguan',  groupName: '/广东/东莞办事处', status: 'online',  masterId: undefined },
  { id: 'dev56', name: 'dg-device-9',  type: null,  group: 'dongguan',  groupName: '/广东/东莞办事处', status: 'pending' },
  { id: 'dev57', name: 'gx-device-7',  type: null,  group: 'guangxi',   groupName: '/广西',           status: 'online' },
  { id: 'dev58', name: 'gx-device-8',  type: null,  group: 'guangxi',   groupName: '/广西',           status: 'online' },
  { id: 'dev59', name: 'ug-device-7',  type: null,  group: 'ungrouped', groupName: '/未分类',          status: 'fault' },
  { id: 'dev60', name: 'ug-device-8',  type: null,  group: 'ungrouped', groupName: '/未分类',          status: 'online' },
  { id: 'dev61', name: 'gz-device-12', type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'offline' },
  { id: 'dev62', name: 'gz-device-13', type: null,  group: 'guangzhou', groupName: '/广东/广州办事处', status: 'online' },
  { id: 'dev63', name: 'dg-device-10', type: '备',  group: 'dongguan',  groupName: '/广东/东莞办事处', status: 'online',  masterId: 'dev55' },
  { id: 'dev64', name: 'gx-device-9',  type: null,  group: 'guangxi',   groupName: '/广西',           status: 'online' },
  { id: 'dev65', name: 'sh-device-13', type: '主',  group: 'shanghai',  groupName: '/上海',           status: 'online',  masterId: undefined },
];

// ========== 基础版表格列配置 ==========
const BASIC_COLUMNS = [
  { key: 'name',       label: '设备名称', width: '200px' },
  { key: 'status',     label: '接入状态', width: '90px' },
  { key: 'groupName',  label: '所属分组', width: '160px' },
];

// ========== 辅助函数 ==========

/** 获取分组下所有设备ID（含子分组） */
function getAllDevicesInGroup(groupId: string): string[] {
  const ids: string[] = [];
  const collectIds = (node: TreeNode) => {
    if (node.id === groupId) {
      collectDeviceIds(node);
    } else if (node.children) {
      node.children.forEach(collectIds);
    }
  };
  const collectDeviceIds = (node: TreeNode) => {
    DEVICES.filter(d => d.group === node.id).forEach(d => ids.push(d.id));
    if (node.children) node.children.forEach(collectDeviceIds);
  };
  GROUP_TREE.forEach(collectIds);
  return ids;
}

/** 获取分组的所有后代分组ID */
function getDescendantGroupIds(groupId: string): string[] {
  const result: string[] = [];
  const findAndCollect = (nodes: TreeNode[]) => {
    for (const node of nodes) {
      if (node.id === groupId && node.children) {
        const collectAll = (children: TreeNode[]) => {
          for (const child of children) {
            result.push(child.id);
            if (child.children) collectAll(child.children);
          }
        };
        collectAll(node.children);
        return;
      }
      if (node.children) findAndCollect(node.children);
    }
  };
  findAndCollect(GROUP_TREE);
  return result;
}

/** 获取分组的所有祖先分组ID（从近到远） */
function getAncestorGroupIds(groupId: string): string[] {
  const result: string[] = [];
  const find = (nodes: TreeNode[], path: string[]): boolean => {
    for (const node of nodes) {
      if (node.id === groupId) {
        result.push(...path);
        return true;
      }
      if (node.children && find(node.children, [...path, node.id])) return true;
    }
    return false;
  };
  find(GROUP_TREE, []);
  return result;
}

/** 在树中查找节点 */
function findTreeNode(nodes: TreeNode[], id: string): TreeNode | null {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findTreeNode(node.children, id);
      if (found) return found;
    }
  }
  return null;
}

/** 过滤树：只保留指定分组ID的节点及其祖先路径 */
function filterTreeByGroupIds(nodes: TreeNode[], groupIds: Set<string>): TreeNode[] {
  const result: TreeNode[] = [];
  for (const node of nodes) {
    if (groupIds.has(node.id)) {
      const filteredChildren = node.children ? filterTreeByGroupIds(node.children, groupIds) : undefined;
      result.push({ ...node, children: filteredChildren });
    } else if (node.children) {
      const filteredChildren = filterTreeByGroupIds(node.children, groupIds);
      if (filteredChildren.length > 0) {
        result.push({ ...node, children: filteredChildren });
      }
    }
  }
  return result;
}

// ========== 状态标签组件 ==========
function StatusBadge({ status }: { status: DeviceItem['status'] }) {
  const config: Record<string, { color: string; text: string }> = {
    online:  { color: '#12A679', text: '在线' },
    offline: { color: '#6F7785', text: '离线' },
    pending: { color: '#FDAA1D', text: '待接入' },
    fault:   { color: '#CF171D', text: '故障' },
  };
  const { color, text } = config[status] || config.offline;
  return (
    <div className="flex items-center gap-1">
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
      <span className="text-[12px] leading-[20px]" style={{ color }}>{text}</span>
    </div>
  );
}

// ========== 主/备标签组件 ==========
function DeviceTypeBadge({ type }: { type: '主' | '备' | null }) {
  if (!type) return null;
  const isMaster = type === '主';
  return (
    <span
      className="inline-flex items-center px-1 h-[18px] text-[12px] font-medium leading-[18px] rounded-[2px] shrink-0"
      style={{
        backgroundColor: isMaster ? '#E8F4FF' : '#E6F9F0',
        color: isMaster ? '#1C6EFF' : '#12A679',
      }}
    >
      {type}
    </span>
  );
}

// ========== 备设备L型连线组件 ==========
function BackupLConnector({ width = 12, height = 40 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} className="shrink-0" style={{ display: 'block' }}>
      {/* 竖线：从顶部到中间 */}
      <line x1={width / 2} y1={0} x2={width / 2} y2={height / 2} stroke="#8F959E" strokeWidth={1} />
      {/* 水平线：从中间左侧到右端 */}
      <line x1={0} y1={height / 2} x2={width / 2} y2={height / 2} stroke="#8F959E" strokeWidth={1} />
    </svg>
  );
}

// ========== 自定义 Checkbox 组件（替代 shadcn/ui） ==========
function CustomCheckbox({
  checked,
  onCheckedChange,
  disabled,
  className,
  indeterminate,
}: {
  checked: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  indeterminate?: boolean;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      disabled={disabled}
      onClick={() => onCheckedChange?.(!checked)}
      className={cn(
        'w-4 h-4 rounded-[2px] flex items-center justify-center shrink-0 transition-colors',
        checked || indeterminate
          ? 'bg-[#1C6EFF] border-[#1C6EFF]'
          : 'bg-white border border-[#D3D7DE]',
        disabled && 'opacity-40 cursor-not-allowed',
        !disabled && 'cursor-pointer',
        className,
      )}
    >
      {checked && !indeterminate && (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M2 5L4 7L8 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {indeterminate && (
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
          <rect x="1" y="3" width="6" height="2" rx="1" fill="white" />
        </svg>
      )}
    </button>
  );
}

// ========== 自定义 Tooltip 组件 ==========
function CustomTooltip({ text, children }: { text: string; children: React.ReactNode }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && (
        <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-1 px-2 py-1 bg-[#2F3540] text-white text-[12px] rounded-[2px] whitespace-nowrap z-50 pointer-events-none">
          {text}
          <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-[#2F3540]" />
        </div>
      )}
    </div>
  );
}

// ========== 树节点组件 ==========
interface TreeNodeItemProps {
  node: TreeNode;
  depth: number;
  isLast: boolean;
  parentLines: boolean[];
  effectiveSelectedDeviceIds: Set<string>;
  selectedGroups: Set<string>;
  disabledGroups: Set<string>;
  expandedNodes: Set<string>;
  activeGroupId: string | null;
  onToggleExpand: (id: string) => void;
  onToggleGroup: (id: string) => void;
  onActiveGroup: (id: string) => void;
}

/** 树连线布局参数（SeerDesign规范） */
const BASE_OFFSET = 12;         // 根节点偏移
const SWITCHER_W = 20;          // 切换按钮区域宽度
const CHECKBOX_W = 16;          // 复选框宽度
const BUTTON_SIZE = 16;         // +/- 按钮尺寸
const H_BRANCH = 8;             // 水平连线长度
const INDENT = 24;              // 每层缩进量

function TreeNodeItem({
  node, depth, isLast, parentLines,
  effectiveSelectedDeviceIds, selectedGroups, disabledGroups,
  expandedNodes, activeGroupId,
  onToggleExpand, onToggleGroup, onActiveGroup,
}: TreeNodeItemProps) {
  const hasChildren = !!(node.children && node.children.length > 0);
  const isExpanded = expandedNodes.has(node.id);
  const isSelected = selectedGroups.has(node.id);
  const isDisabled = disabledGroups.has(node.id);
  const isActive = activeGroupId === node.id;
  const isRoot = depth === 0;

  // 判断半选态：分组下有部分设备被选中
  const allDevicesInGroup = useMemo(() => getAllDevicesInGroup(node.id), [node.id]);
  const isIndeterminate = !isSelected && allDevicesInGroup.some(id => effectiveSelectedDeviceIds.has(id));

  // 根据深度计算各元素位置
  const switcherX = isRoot
    ? BASE_OFFSET
    : BASE_OFFSET + SWITCHER_W + CHECKBOX_W / 2 + depth * INDENT - INDENT / 2;

  return (
    <div>
      {/* 节点行：32px高 */}
      <div
        className={cn(
          'flex items-center h-[32px] cursor-pointer relative group',
          isActive && 'bg-[#E8F4FF]',
          !isActive && 'hover:bg-[#F7F9FC]',
          isDisabled && 'opacity-40 pointer-events-none',
        )}
        onClick={() => onActiveGroup(node.id)}
      >
        {/* 选中态左竖条 */}
        {isActive && (
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#1C6EFF]" />
        )}

        {/* ===== 连线层（absolute 定位） ===== */}
        <div className="absolute inset-0 pointer-events-none" style={{ paddingLeft: BASE_OFFSET }}>
          {/* 祖先层垂直连线 */}
          {parentLines.map((showLine, i) => {
            const lineX = BASE_OFFSET + SWITCHER_W + CHECKBOX_W / 2 + i * INDENT;
            return showLine ? (
              <div key={`pl-${i}`} className="absolute top-0 bottom-0 w-px bg-[#E1E5EB]" style={{ left: lineX }} />
            ) : null;
          })}

          {/* 当前层竖线 */}
          {!isRoot && (
            <div
              className="absolute w-px bg-[#E1E5EB]"
              style={{
                left: switcherX,
                top: 0,
                height: isLast ? '50%' : '100%',
              }}
            />
          )}

          {/* 当前层水平连线（从竖线到复选框） */}
          {!isRoot && (
            <div
              className="absolute h-px bg-[#E1E5EB]"
              style={{
                left: switcherX,
                top: '50%',
                width: H_BRANCH + CHECKBOX_W / 2,
              }}
            />
          )}
        </div>

        {/* ===== 内容层 ===== */}
        <div className="flex items-center relative z-[1]" style={{ paddingLeft: BASE_OFFSET + depth * INDENT }}>
          {/* 展开/收起按钮 */}
          {hasChildren ? (
            <button
              className="w-4 h-4 flex items-center justify-center rounded-[2px] border border-[#D3D7DE] shrink-0"
              style={{ background: isRoot ? '#F7F9FC' : 'white' }}
              onClick={(e) => { e.stopPropagation(); onToggleExpand(node.id); }}
            >
              {isExpanded ? (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M3 5H7" stroke="#454C59" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M5 3V7M3 5H7" stroke="#454C59" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              )}
            </button>
          ) : (
            /* 叶节点圆点 */
            <div className="w-4 h-4 flex items-center justify-center shrink-0">
              <div className="w-1 h-1 rounded-full bg-[#E1E5EB]" />
            </div>
          )}

          {/* 复选框 */}
          {isDisabled ? (
            <CustomTooltip text="该对象所属的父级已被选中，无需单独选择">
              <div className="ml-1">
                <CustomCheckbox
                  checked={isSelected}
                  onCheckedChange={() => onToggleGroup(node.id)}
                  disabled={true}
                  indeterminate={isIndeterminate}
                />
              </div>
            </CustomTooltip>
          ) : (
            <div className="ml-1">
              <CustomCheckbox
                checked={isSelected}
                onCheckedChange={() => onToggleGroup(node.id)}
                indeterminate={isIndeterminate}
              />
            </div>
          )}

          {/* 文件夹图标 */}
          <Folder className="w-4 h-4 shrink-0 ml-1 text-[#FDAA1D]" />

          {/* 节点文字 */}
          <span className={cn(
            'text-[12px] leading-[20px] truncate ml-1',
            isActive ? 'text-[#1C6EFF] font-semibold' : 'text-[#2F3540]',
          )}>
            {node.name}
          </span>
        </div>
      </div>

      {/* 子节点 */}
      {hasChildren && isExpanded && (
        <div>
          {node.children!.map((child, index) => (
            <TreeNodeItem
              key={child.id}
              node={child}
              depth={depth + 1}
              isLast={index === node.children!.length - 1}
              parentLines={isRoot ? [] : [...parentLines, !isLast]}
              effectiveSelectedDeviceIds={effectiveSelectedDeviceIds}
              selectedGroups={selectedGroups}
              disabledGroups={disabledGroups}
              expandedNodes={expandedNodes}
              activeGroupId={activeGroupId}
              onToggleExpand={onToggleExpand}
              onToggleGroup={onToggleGroup}
              onActiveGroup={onActiveGroup}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ========== 设备多选弹窗组件（基础版） ==========
interface DeviceMultiSelectorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (result: SelectionResult) => void;
}

export function DeviceMultiSelectorModal({
  open,
  onOpenChange,
  onConfirm,
}: DeviceMultiSelectorModalProps) {
  const [selectedDevices, setSelectedDevices] = useState<Set<string>>(new Set());
  const [selectedGroups, setSelectedGroups] = useState<Set<string>>(new Set());
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [disabledGroups, setDisabledGroups] = useState<Set<string>>(new Set());
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['root', 'guangdong']));
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedSearchKeyword, setSelectedSearchKeyword] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // 有效已选设备ID（个体选中 + 分组选中，含主备联动）
  const effectiveSelectedDeviceIds = useMemo(() => {
    const result = new Set<string>();
    selectedDevices.forEach(id => {
      result.add(id);
      const linked = MASTER_BACKUP_MAP[id];
      if (linked) result.add(linked);
    });
    selectedGroups.forEach(gid => {
      getAllDevicesInGroup(gid).forEach(id => {
        result.add(id);
        const linked = MASTER_BACKUP_MAP[id];
        if (linked) result.add(linked);
      });
    });
    return result;
  }, [selectedDevices, selectedGroups]);

  // 检查设备是否因分组选中而禁用
  const isDeviceDisabledByGroup = useCallback((device: DeviceItem) => {
    if (selectedGroups.has(device.group)) return true;
    const ancestors = getAncestorGroupIds(device.group);
    return ancestors.some(a => selectedGroups.has(a));
  }, [selectedGroups]);

  // 过滤设备（搜索时同时包含主备关联设备）
  const filteredDevices = useMemo(() => {
    let result = DEVICES;
    if (activeGroupId) {
      const groupAndDescendants = new Set<string>();
      groupAndDescendants.add(activeGroupId);
      getDescendantGroupIds(activeGroupId).forEach(id => groupAndDescendants.add(id));
      result = result.filter(d => groupAndDescendants.has(d.group));
    }
    if (!searchKeyword.trim()) return result;
    const kw = searchKeyword.toLowerCase();
    const matched = new Set<string>();
    result.forEach(d => {
      if (d.name.toLowerCase().includes(kw) || d.groupName.toLowerCase().includes(kw)) {
        matched.add(d.id);
        const linked = MASTER_BACKUP_MAP[d.id];
        if (linked) matched.add(linked);
      }
    });
    return result.filter(d => matched.has(d.id));
  }, [searchKeyword, activeGroupId]);

  // 搜索时：过滤后的树
  const searchMatchedGroupIds = useMemo(() => {
    if (!searchKeyword.trim()) return null;
    const groupIds = new Set<string>();
    filteredDevices.forEach(d => {
      groupIds.add(d.group);
      getAncestorGroupIds(d.group).forEach(a => groupIds.add(a));
    });
    return groupIds;
  }, [searchKeyword, filteredDevices]);

  const filteredTree = useMemo(() => {
    if (!searchMatchedGroupIds) return GROUP_TREE;
    return filterTreeByGroupIds(GROUP_TREE, searchMatchedGroupIds);
  }, [searchMatchedGroupIds]);

  const searchExpandedNodes = useMemo(() => {
    if (!searchMatchedGroupIds) return null;
    const nodes = new Set(['root']);
    searchMatchedGroupIds.forEach(gid => {
      nodes.add(gid);
      getAncestorGroupIds(gid).forEach(a => nodes.add(a));
    });
    return nodes;
  }, [searchMatchedGroupIds]);

  const effectiveExpandedNodes = searchExpandedNodes ?? expandedNodes;

  // 按主备关系分组
  const filteredRowGroups = useMemo((): DeviceRowGroup[] => {
    const result: DeviceRowGroup[] = [];
    const processed = new Set<string>();
    for (const device of filteredDevices) {
      if (processed.has(device.id)) continue;
      const linkedId = MASTER_BACKUP_MAP[device.id];
      if (linkedId) {
        const partner = filteredDevices.find(d => d.id === linkedId);
        if (partner && !processed.has(partner.id)) {
          if (device.type === '备') {
            result.push({ key: partner.id, devices: [partner, device] });
          } else {
            result.push({ key: device.id, devices: [device, partner] });
          }
          processed.add(device.id);
          processed.add(partner.id);
        } else {
          result.push({ key: device.id, devices: [device] });
          processed.add(device.id);
        }
      } else {
        result.push({ key: device.id, devices: [device] });
        processed.add(device.id);
      }
    }
    return result;
  }, [filteredDevices]);

  // 分页
  const ROW_GROUPS_PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filteredRowGroups.length / ROW_GROUPS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const pagedRowGroups = useMemo(() => {
    const start = (safeCurrentPage - 1) * ROW_GROUPS_PER_PAGE;
    return filteredRowGroups.slice(start, start + ROW_GROUPS_PER_PAGE);
  }, [filteredRowGroups, safeCurrentPage]);

  const pagedDevices = useMemo(() => pagedRowGroups.flatMap(g => g.devices), [pagedRowGroups]);

  // 页码列表
  const pageNumbers = useMemo(() => {
    const pages: (number | 'ellipsis')[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safeCurrentPage > 4) pages.push('ellipsis');
      const start = Math.max(2, safeCurrentPage - 1);
      const end = Math.min(totalPages - 1, safeCurrentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (safeCurrentPage < totalPages - 3) pages.push('ellipsis');
      pages.push(totalPages);
    }
    return pages;
  }, [totalPages, safeCurrentPage]);

  // 已选个体设备
  const selectedIndividualDevices = useMemo(() => {
    return DEVICES.filter(d => selectedDevices.has(d.id) && !isDeviceDisabledByGroup(d));
  }, [selectedDevices, isDeviceDisabledByGroup]);

  // 已选分组条目
  const selectedGroupEntries = useMemo(() => {
    return Array.from(selectedGroups).map(gid => {
      const node = findTreeNode(GROUP_TREE, gid);
      const name = gid === 'root' ? '全部设备' : (node?.name || gid);
      const ancestorIds = getAncestorGroupIds(gid);
      const parentPath = ancestorIds.length > 0
        ? '/' + ancestorIds.map(aid => aid === 'root' ? '全部设备' : (findTreeNode(GROUP_TREE, aid)?.name || aid)).reverse().join('/')
        : (gid === 'root' ? '' : '/');
      return { id: gid, name, parentPath };
    });
  }, [selectedGroups]);

  // 已选区过滤
  const filteredSelectedItems = useMemo(() => {
    const groups = selectedGroupEntries;
    const devices = selectedIndividualDevices;
    if (!selectedSearchKeyword.trim()) return { groups, devices };
    const kw = selectedSearchKeyword.toLowerCase();
    return {
      groups: groups.filter(g => g.name.toLowerCase().includes(kw)),
      devices: devices.filter(d => d.name.toLowerCase().includes(kw) || d.groupName.toLowerCase().includes(kw)),
    };
  }, [selectedGroupEntries, selectedIndividualDevices, selectedSearchKeyword]);

  // 切换设备选中
  const toggleDevice = useCallback((deviceId: string) => {
    const device = DEVICES.find(d => d.id === deviceId);
    if (!device) return;
    if (selectedGroups.has(device.group)) return;
    const ancestors = getAncestorGroupIds(device.group);
    if (ancestors.some(a => selectedGroups.has(a))) return;
    setSelectedDevices(prev => {
      const next = new Set(prev);
      if (next.has(deviceId)) {
        next.delete(deviceId);
        const linked = MASTER_BACKUP_MAP[deviceId];
        if (linked) next.delete(linked);
      } else {
        next.add(deviceId);
        const linked = MASTER_BACKUP_MAP[deviceId];
        if (linked) next.add(linked);
      }
      return next;
    });
  }, [selectedGroups]);

  // 切换分组选中
  const toggleGroup = useCallback((groupId: string) => {
    setSelectedGroups(prevGroups => {
      const nextGroups = new Set(prevGroups);
      if (nextGroups.has(groupId)) {
        nextGroups.delete(groupId);
        const deviceIds = getAllDevicesInGroup(groupId);
        setSelectedDevices(prev => { const n = new Set(prev); deviceIds.forEach(id => n.delete(id)); return n; });
        const descendantIds = getDescendantGroupIds(groupId);
        setDisabledGroups(prev => { const n = new Set(prev); descendantIds.forEach(id => n.delete(id)); return n; });
      } else {
        nextGroups.add(groupId);
        const deviceIds = getAllDevicesInGroup(groupId);
        setSelectedDevices(prev => { const n = new Set(prev); deviceIds.forEach(id => n.delete(id)); return n; });
        const descendantIds = getDescendantGroupIds(groupId);
        setDisabledGroups(prev => { const n = new Set(prev); descendantIds.forEach(id => n.add(id)); return n; });
        descendantIds.forEach(did => nextGroups.delete(did));
      }
      return nextGroups;
    });
  }, []);

  const toggleExpand = useCallback((nodeId: string) => {
    setExpandedNodes(prev => { const n = new Set(prev); n.has(nodeId) ? n.delete(nodeId) : n.add(nodeId); return n; });
  }, []);

  const toggleSelectAll = useCallback(() => {
    const allDevIds = DEVICES.map(d => d.id);
    const allSelected = allDevIds.every(id => effectiveSelectedDeviceIds.has(id));
    if (allSelected) {
      setSelectedDevices(new Set()); setSelectedGroups(new Set()); setDisabledGroups(new Set());
    } else {
      setSelectedDevices(new Set(allDevIds)); setSelectedGroups(new Set()); setDisabledGroups(new Set());
    }
  }, [effectiveSelectedDeviceIds]);

  const removeSelected = useCallback((id: string, type: 'device' | 'group') => {
    if (type === 'group') {
      setSelectedGroups(prev => { const n = new Set(prev); n.delete(id); return n; });
      const deviceIds = getAllDevicesInGroup(id);
      setSelectedDevices(prev => { const n = new Set(prev); deviceIds.forEach(did => n.delete(did)); return n; });
      const descendantIds = getDescendantGroupIds(id);
      setDisabledGroups(prev => { const n = new Set(prev); descendantIds.forEach(did => n.delete(did)); return n; });
    } else {
      setSelectedDevices(prev => { const n = new Set(prev); n.delete(id); const linked = MASTER_BACKUP_MAP[id]; if (linked) n.delete(linked); return n; });
    }
  }, []);

  const clearAll = useCallback(() => {
    setSelectedDevices(new Set()); setSelectedGroups(new Set()); setDisabledGroups(new Set());
  }, []);

  const handleConfirm = useCallback(() => {
    onConfirm({ deviceIds: Array.from(effectiveSelectedDeviceIds), groupIds: Array.from(selectedGroups) });
    onOpenChange(false);
  }, [effectiveSelectedDeviceIds, onConfirm, onOpenChange]);

  const handleCancel = useCallback(() => { onOpenChange(false); }, [onOpenChange]);

  // 全选状态
  const allDevIds = DEVICES.map(d => d.id);
  const isAllSelected = allDevIds.length > 0 && allDevIds.every(id => effectiveSelectedDeviceIds.has(id));
  const isSomeSelected = !isAllSelected && allDevIds.some(id => effectiveSelectedDeviceIds.has(id));

  // 已选列表中：将备设备紧跟在主设备后面
  const orderedSelectedDevices = useMemo(() => {
    const result: DeviceItem[] = [];
    const processedIds = new Set<string>();
    for (const device of filteredSelectedItems.devices) {
      if (processedIds.has(device.id)) continue;
      if (device.type === '主') {
        result.push(device); processedIds.add(device.id);
        const backupId = MASTER_BACKUP_MAP[device.id];
        if (backupId) {
          const backup = filteredSelectedItems.devices.find(d => d.id === backupId);
          if (backup) { result.push(backup); processedIds.add(backup.id); }
        }
      } else if (device.type === '备') {
        const masterId = device.masterId;
        const master = masterId ? filteredSelectedItems.devices.find(d => d.id === masterId) : null;
        if (!master) { result.push(device); processedIds.add(device.id); }
      } else {
        result.push(device); processedIds.add(device.id);
      }
    }
    return result;
  }, [filteredSelectedItems.devices]);

  const selectedCount = selectedGroupEntries.length + selectedIndividualDevices.length;

  if (!open) return null;

  return (
    /* 弹窗遮罩层 */
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 背景遮罩 */}
      <div className="absolute inset-0 bg-black/50" onClick={handleCancel} />

      {/* 弹窗主体：1200×640px */}
      <div
        className="relative bg-white flex flex-col rounded-[2px] overflow-hidden"
        style={{ width: 1200, height: 640, boxShadow: '0 4px 16px rgba(30, 35, 43, 0.14)' }}
      >
        {/* ===== 标题栏 48px ===== */}
        <div className="flex items-center justify-between px-4 h-[48px] shrink-0">
          <span className="text-[16px] font-semibold text-[#2F3540] leading-none">选择设备</span>
          <button
            className="w-6 h-6 flex items-center justify-center rounded-[2px] text-[#6F7785] hover:bg-[#EDF1F7] hover:text-[#2F3540] transition-colors"
            onClick={handleCancel}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ===== 主体区：双栏布局 ===== */}
        <div className="flex flex-1 min-h-0 gap-1 px-4">
          {/* ===== 左侧待选区 ===== */}
          <div className="flex-1 flex flex-col border border-[#D3D7DE] rounded-[2px] overflow-hidden">
            {/* 待选标题 */}
            <div className="flex items-center px-3 h-[40px] shrink-0">
              <span className="text-[12px] font-semibold text-[#2F3540] leading-[20px]">待选</span>
            </div>

            {/* 搜索框 */}
            <div className="px-3 pb-3 shrink-0">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索设备名称/分组"
                  value={searchKeyword}
                  onChange={e => { setSearchKeyword(e.target.value); setCurrentPage(1); }}
                  className="w-full h-[32px] pl-3 pr-9 text-[12px] leading-[20px] bg-white border border-[#D3D7DE] rounded-[2px] focus:border-[#1C6EFF] outline-none focus:shadow-none placeholder:text-[#8F959E] transition-colors text-[#2F3540]"
                />
                <Search className="w-4 h-4 text-[#8F959E] absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* 左树 + 右表 */}
            <div className="flex flex-1 min-h-0 border-t border-[#E1E5EB] overflow-hidden">
              {/* 左侧分组树 260px */}
              <div className="w-[260px] shrink-0 border-r border-[#E1E5EB] flex flex-col overflow-y-auto"
                style={{ scrollbarWidth: 'thin', scrollbarColor: '#D3D7DE transparent' }}
              >
                <div className="py-1">
                  {filteredTree.map((node, index) => (
                    <TreeNodeItem
                      key={node.id}
                      node={node}
                      depth={0}
                      isLast={index === filteredTree.length - 1}
                      parentLines={[]}
                      effectiveSelectedDeviceIds={effectiveSelectedDeviceIds}
                      selectedGroups={selectedGroups}
                      disabledGroups={disabledGroups}
                      expandedNodes={effectiveExpandedNodes}
                      activeGroupId={activeGroupId}
                      onToggleExpand={toggleExpand}
                      onToggleGroup={toggleGroup}
                      onActiveGroup={(id) => setActiveGroupId(prev => prev === id ? null : id)}
                    />
                  ))}
                </div>
              </div>

              {/* 右侧设备表格 */}
              <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex-1 min-h-0 overflow-x-auto overflow-y-auto"
                  style={{ scrollbarWidth: 'thin', scrollbarColor: '#D3D7DE transparent' }}
                >
                  <div>
                    {/* 表头 32px */}
                    <div className="flex items-center h-[32px] bg-[#EDF1F7] border-b border-[#E1E5EB] sticky top-0 z-10">
                      <div className="w-[40px] shrink-0 flex items-center justify-center relative">
                        <CustomCheckbox checked={isAllSelected} onCheckedChange={toggleSelectAll} indeterminate={isSomeSelected} />
                        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-[16px] bg-[#E1E5EB]" />
                      </div>
                      {BASIC_COLUMNS.map((col, colIdx) => (
                        <div
                          key={col.key}
                          className="flex items-center h-[32px] px-3 relative"
                          style={{ width: col.width, minWidth: col.width }}
                        >
                          <span className="text-[12px] text-[#454C59]">{col.label}</span>
                          {colIdx < BASIC_COLUMNS.length - 1 && (
                            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-[16px] bg-[#E1E5EB]" />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* 数据行 */}
                    {pagedDevices.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16">
                        <Router className="w-16 h-16 text-[#D3D7DE] mb-2" />
                        <span className="text-[12px] text-[#8F959E]">暂无设备数据</span>
                      </div>
                    ) : (
                      pagedDevices.map(device => {
                        const isDisabled = isDeviceDisabledByGroup(device);
                        const isChecked = effectiveSelectedDeviceIds.has(device.id);
                        const isBackup = device.type === '备';
                        return (
                          <div
                            key={device.id}
                            className={cn(
                              'flex items-center h-[40px] border-b border-[#E1E5EB]',
                              isChecked && 'bg-[#E8F4FF]',
                              !isChecked && 'hover:bg-[#F7F9FC]',
                              isDisabled && 'opacity-40',
                            )}
                          >
                            {/* 复选框列 */}
                            <div className="w-[40px] shrink-0 flex items-center justify-center">
                              {isDisabled ? (
                                <CustomTooltip text="该对象所属的父级已被选中，无需单独选择">
                                  <CustomCheckbox checked={isChecked} disabled indeterminate={false} />
                                </CustomTooltip>
                              ) : (
                                <CustomCheckbox
                                  checked={isChecked}
                                  onCheckedChange={() => toggleDevice(device.id)}
                                />
                              )}
                            </div>

                            {/* 设备名称列 */}
                            <div className="flex items-center px-3 gap-1.5" style={{ width: '200px', minWidth: '200px' }}>
                              <Router className="w-4 h-4 text-[#1C6EFF] shrink-0" />
                              {isBackup && <BackupLConnector width={12} height={40} />}
                              <DeviceTypeBadge type={device.type} />
                              <span className="text-[12px] text-[#2F3540] truncate">{device.name}</span>
                            </div>

                            {/* 接入状态列 */}
                            <div className="px-3" style={{ width: '90px', minWidth: '90px' }}>
                              <StatusBadge status={device.status} />
                            </div>

                            {/* 所属分组列 */}
                            <div className="px-3" style={{ width: '160px', minWidth: '160px' }}>
                              <span className="text-[12px] text-[#6F7785] truncate block">{device.groupName}</span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* 分页器 40px */}
                <div className="flex items-center justify-between h-[40px] border-t border-[#E1E5EB] shrink-0 px-3">
                  <span className="text-[12px] text-[#6F7785]">共 {filteredDevices.length} 项</span>
                  <div className="flex items-center gap-1">
                    <button
                      className="w-6 h-6 flex items-center justify-center rounded-[2px] disabled:text-[#D3D7DE] disabled:cursor-not-allowed text-[#2F3540] hover:text-[#1C6EFF]"
                      disabled={safeCurrentPage <= 1}
                      onClick={() => setCurrentPage(p => p - 1)}
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    {pageNumbers.map((p, i) =>
                      p === 'ellipsis' ? (
                        <span key={`e-${i}`} className="w-6 h-6 flex items-center justify-center text-[12px] text-[#6F7785]">...</span>
                      ) : (
                        <button
                          key={p}
                          className={cn(
                            'w-6 h-6 flex items-center justify-center text-[12px] rounded-full',
                            p === safeCurrentPage
                              ? 'bg-[#1C6EFF] text-white'
                              : 'text-[#2F3540] hover:text-[#1C6EFF]',
                          )}
                          onClick={() => setCurrentPage(p)}
                        >
                          {p}
                        </button>
                      ),
                    )}
                    <button
                      className="w-6 h-6 flex items-center justify-center rounded-[2px] disabled:text-[#D3D7DE] disabled:cursor-not-allowed text-[#2F3540] hover:text-[#1C6EFF]"
                      disabled={safeCurrentPage >= totalPages}
                      onClick={() => setCurrentPage(p => p + 1)}
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== 右侧已选区 340px ===== */}
          <div className="w-[340px] shrink-0 flex flex-col border border-[#D3D7DE] rounded-[2px] overflow-hidden">
            {/* 已选标题栏 */}
            <div className="flex items-center justify-between px-3 h-[40px] shrink-0">
              <span className="text-[12px] font-semibold text-[#2F3540] leading-[20px]">已选({selectedCount})</span>
              <button
                className={cn(
                  'flex items-center justify-center w-6 h-6 rounded-[2px] transition-colors',
                  selectedCount > 0 ? 'text-[#6F7785] hover:text-[#CF171D]' : 'text-[#D3D7DE] cursor-not-allowed',
                )}
                onClick={clearAll}
                disabled={selectedCount === 0}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 已选搜索框 */}
            <div className="px-3 pb-3 shrink-0">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索已选设备"
                  value={selectedSearchKeyword}
                  onChange={e => setSelectedSearchKeyword(e.target.value)}
                  className="w-full h-[32px] pl-3 pr-9 text-[12px] leading-[20px] bg-white border border-[#D3D7DE] rounded-[2px] focus:border-[#1C6EFF] outline-none focus:shadow-none placeholder:text-[#8F959E] transition-colors text-[#2F3540]"
                />
                <Search className="w-3 h-3 text-[#8F959E] absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* 已选表头 */}
            <div className="flex items-center h-[32px] bg-[#EDF1F7] border-y border-[#E1E5EB] shrink-0 px-3">
              <span className="flex-1 text-[12px] font-medium text-[#454C59]">设备名称</span>
              <span className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-[16px] bg-[#E1E5EB]" />
              <div className="flex items-center" style={{ width: '80px' }}>
                <span className="text-[12px] font-medium text-[#454C59]">所属分组</span>
                <span className="w-px h-[16px] bg-[#E1E5EB] mx-2" />
                <span className="text-[12px] font-medium text-[#454C59]">操作</span>
              </div>
            </div>

            {/* 已选列表 */}
            <div className="flex-1 min-h-0 overflow-y-auto" style={{ scrollbarWidth: 'thin', scrollbarColor: '#D3D7DE transparent' }}>
              {selectedCount === 0 ? (
                <div className="flex flex-col items-center justify-center py-16">
                  <Folder className="w-16 h-16 text-[#D3D7DE] mb-2" />
                  <span className="text-[12px] text-[#8F959E]">暂无已选设备</span>
                  <span className="text-[12px] text-[#B0B5BD] mt-1">请在左侧勾选设备或分组</span>
                </div>
              ) : (
                <>
                  {/* 分组条目 */}
                  {filteredSelectedItems.groups.map(entry => (
                    <div key={entry.id} className="flex items-center h-[40px] border-b border-[#E1E5EB] px-3 hover:bg-[#F7F9FC]">
                      <div className="flex items-center flex-1 min-w-0 gap-1.5">
                        <Folder className="w-3.5 h-3.5 text-[#FDAA1D] shrink-0" />
                        <span className="text-[12px] text-[#2F3540] truncate">{entry.name}</span>
                      </div>
                      <div className="flex items-center shrink-0" style={{ width: '80px' }}>
                        <span className="text-[12px] text-[#6F7785] truncate flex-1">{entry.parentPath}</span>
                        <button
                          className="w-6 h-6 flex items-center justify-center text-[#8F959E] hover:text-[#CF171D] transition-colors shrink-0"
                          onClick={() => removeSelected(entry.id, 'group')}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {/* 设备条目 */}
                  {orderedSelectedDevices.map(device => (
                    <div key={device.id} className="flex items-center h-[40px] border-b border-[#E1E5EB] px-3 hover:bg-[#F7F9FC]">
                      <div className="flex items-center flex-1 min-w-0 gap-1.5">
                        <Router className="w-3.5 h-3.5 text-[#1C6EFF] shrink-0" />
                        {device.type === '备' && <BackupLConnector width={8} height={40} />}
                        <DeviceTypeBadge type={device.type} />
                        <span className="text-[12px] text-[#2F3540] truncate">{device.name}</span>
                      </div>
                      <div className="flex items-center shrink-0" style={{ width: '80px' }}>
                        <span className="text-[12px] text-[#6F7785] truncate flex-1">{device.groupName}</span>
                        <button
                          className="w-6 h-6 flex items-center justify-center text-[#8F959E] hover:text-[#CF171D] transition-colors shrink-0"
                          onClick={() => removeSelected(device.id, 'device')}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>

        {/* ===== 底栏 56px ===== */}
        {/* 注意：确定在左，取消在右（非标准排列，但与实际产品一致） */}
        <div className="flex items-center justify-between px-4 h-[56px] shrink-0">
          <button className="flex items-center gap-1 h-[32px] px-4 border border-[#D3D7DE] rounded-[2px] text-[14px] text-[#2F3540] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors">
            <ExternalLink className="w-3 h-3" />
            设备列表
          </button>
          <div className="flex items-center gap-2">
            <button
              className="w-[72px] h-[32px] bg-[#1C6EFF] hover:bg-[#4FA1FF] active:bg-[#1458CC] text-white text-[14px] rounded-[2px] transition-colors"
              onClick={handleConfirm}
            >
              确定
            </button>
            <button
              className="w-[72px] h-[32px] border border-[#D3D7DE] hover:border-[#1C6EFF] hover:text-[#1C6EFF] text-[#2F3540] text-[14px] rounded-[2px] transition-colors bg-white"
              onClick={handleCancel}
            >
              取消
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ========== 触发器组件 ==========
interface DeviceMultiSelectorTriggerProps {
  onConfirm: (result: SelectionResult) => void;
}

export function DeviceMultiSelectorTrigger({ onConfirm }: DeviceMultiSelectorTriggerProps) {
  const [open, setOpen] = useState(false);
  const [selectedSummary, setSelectedSummary] = useState<string>('');

  const handleConfirm = useCallback((result: SelectionResult) => {
    const selectedDevices = DEVICES.filter(d => result.deviceIds.includes(d.id));
    if (selectedDevices.length === 0) {
      setSelectedSummary('');
    } else if (selectedDevices.length <= 3) {
      setSelectedSummary(selectedDevices.map(d => d.name).join(', '));
    } else {
      const first3 = selectedDevices.slice(0, 3).map(d => d.name).join(', ');
      setSelectedSummary(`${first3}...等${selectedDevices.length}项`);
    }
    onConfirm(result);
  }, [onConfirm]);

  return (
    <div className="flex items-center gap-4" style={{ width: 400 }}>
      <span className="text-[12px] text-[#6F7785] shrink-0">设备</span>
      <div
        className="flex items-center justify-between h-[32px] px-3 border border-[#D3D7DE] rounded-[2px] bg-white cursor-pointer flex-1 min-w-0 hover:border-[#1C6EFF] transition-colors"
        onClick={() => setOpen(true)}
      >
        <span className={cn(
          'text-[12px] flex-1 min-w-0 truncate',
          selectedSummary ? 'text-[#2F3540]' : 'text-[#B0B5BD]',
        )}>
          {selectedSummary || '请选择'}
        </span>
        <List className="w-4 h-4 text-[#6F7785] shrink-0 ml-2" />
      </div>
      <DeviceMultiSelectorModal
        open={open}
        onOpenChange={setOpen}
        onConfirm={handleConfirm}
      />
    </div>
  );
}

// ========== 完整DEMO组件（可直接使用） ==========
export default function DeviceMultiSelectorBasicDemo() {
  const handleConfirm = useCallback((result: SelectionResult) => {
    console.log('Selected:', result);
  }, []);

  return (
    <div className="p-6 border-[10px] border-[#EDF1F7] rounded-[4px] bg-white">
      <DeviceMultiSelectorTrigger onConfirm={handleConfirm} />
    </div>
  );
}
