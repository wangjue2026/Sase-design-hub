'use client';

import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import {
  Search,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  X,
  Trash2,
  Plus,
  ExternalLink,
  List,
  Star,
  MoreHorizontal,
  GripVertical,
  Download,
} from 'lucide-react';

// ========== SeerDesign 色彩规范 ==========
// 主色: #1C6EFF, 悬浮 #4FA1FF, 点击 #1458CC
// 灰阶: 背景 #F7F9FC ~ #EDF1F7, 文字 #6F7785 ~ #2F3540
// 边框: #D3D7DE, 激活 #1C6EFF
// 状态: 在线 #12A679, 离线 #6F7785, 待接入 #FDAA1D, 故障 #CF171D
// 圆角: 全局2px (表格除外)
// 投影: 0 4px 16px rgba(30,35,43,0.14)

// ========== 类型定义 ==========

interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  isLeaf?: boolean;
}

interface DeviceItem {
  id: string;
  name: string;
  type: '主' | '备' | null;
  group: string;
  groupName: string;
  status: 'online' | 'offline' | 'pending' | 'fault';
  masterId?: string;
  // 高级版扩展字段
  model?: string;        // 设备型号
  version?: string;      // 设备版本号
  sn?: string;           // 设备SN码
  gatewayId?: string;    // 网关ID
  location?: string;     // 地理位置
  tags?: string[];       // 标签
  dhcp?: string;         // DHCP 地址
  wanIp?: string;        // WAN 口 IP
  assetCode?: string;    // 固资编码
  admin?: string;        // 管理员
  email?: string;        // 邮件地址
  phone?: string;        // 联系电话
  remark?: string;       // 备注
}

// 表格列配置
interface ColumnConfig {
  key: string;
  label: string;
  width?: string;       // 固定宽度，如 '140px'；不设则 flex-1
  visible: boolean;     // 默认是否显示
  type: 'deviceName' | 'status' | 'group' | 'text'; // 渲染类型
}

// 基础版表格列配置
const BASIC_COLUMNS: ColumnConfig[] = [
  { key: 'name', label: '设备名称', width: '200px', visible: true, type: 'deviceName' },
  { key: 'status', label: '接入状态', width: '90px', visible: true, type: 'status' },
  { key: 'groupName', label: '所属分组', width: '160px', visible: true, type: 'group' },
];

// 高级版表格列配置
const ADVANCED_COLUMNS: ColumnConfig[] = [
  { key: 'name', label: '设备名称', width: '240px', visible: true, type: 'deviceName' },
  { key: 'status', label: '接入状态', width: '90px', visible: true, type: 'status' },
  { key: 'model', label: '设备型号', width: '120px', visible: true, type: 'text' },
  { key: 'version', label: '设备版本号', width: '140px', visible: true, type: 'text' },
  { key: 'sn', label: '设备SN码', width: '160px', visible: true, type: 'text' },
  { key: 'gatewayId', label: '网关ID', width: '140px', visible: false, type: 'text' },
  { key: 'location', label: '地理位置', width: '120px', visible: false, type: 'text' },
  { key: 'groupName', label: '所属分组', width: '180px', visible: false, type: 'group' },
  { key: 'tags', label: '标签', width: '120px', visible: false, type: 'text' },
  { key: 'dhcp', label: 'DHCP 地址', width: '140px', visible: false, type: 'text' },
  { key: 'wanIp', label: 'WAN 口 IP', width: '140px', visible: false, type: 'text' },
  { key: 'assetCode', label: '固资编码', width: '120px', visible: false, type: 'text' },
  { key: 'admin', label: '管理员', width: '100px', visible: false, type: 'text' },
  { key: 'email', label: '邮件地址', width: '160px', visible: false, type: 'text' },
  { key: 'phone', label: '联系电话', width: '120px', visible: false, type: 'text' },
  { key: 'remark', label: '备注', width: '120px', visible: false, type: 'text' },
];

// 行分组：主备设备分在一组，确保在表格中始终相邻
interface DeviceRowGroup {
  key: string;
  devices: DeviceItem[];
}

// ========== 模拟数据 ==========

const GROUP_TREE: TreeNode[] = [
  {
    id: 'root',
    name: '/',
    isLeaf: false,
    children: [
      { id: 'uncategorized', name: '未分类', isLeaf: true },
      { id: 'shanghai', name: '上海', isLeaf: true },
      {
        id: 'guangdong',
        name: '广东',
        isLeaf: false,
        children: [
          { id: 'guangzhou', name: '广州办事处', isLeaf: true },
          { id: 'shenzhen', name: '深圳办事处', isLeaf: true },
          { id: 'dongguan', name: '东莞办事处', isLeaf: true },
        ],
      },
      { id: 'guangxi', name: '广西', isLeaf: true },
    ],
  },
];

// 根据分组ID获取完整分组路径，如 "广东/广州办事处"
function getGroupFullPath(groupId: string): string {
  const path: string[] = [];
  function find(nodes: TreeNode[], target: string): boolean {
    for (const node of nodes) {
      if (node.id === target) {
        path.push(node.name);
        return true;
      }
      if (node.children && find(node.children, target)) {
        path.unshift(node.name);
        return true;
      }
    }
    return false;
  }
  find(GROUP_TREE, groupId);
  // 去掉根节点 "/"
  return path.filter(p => p !== '/').join('/');
}

// 高级版设备扩展字段（根据设备前缀生成）
function getAdvancedFields(id: string): Omit<DeviceItem, 'id' | 'name' | 'type' | 'group' | 'groupName' | 'status' | 'masterId'> {
  const num = parseInt(id.replace('dev', ''));
  const prefix = id.match(/dev\d+/)?.[0]?.replace(/\d+/, '') || '';
  const prefixMap: Record<string, string> = {
    unc: 'unc', sh: 'sh', gz: 'gz', sz: 'sz', dg: 'dg', gx: 'gx', gd: 'gd',
  };
  const p = Object.keys(prefixMap).find(k => id.startsWith(`dev${num}`.replace('dev', ''))) || 'gz';

  // 根据编号生成稳定值
  const models = ['AF-2000', 'AF-1000', 'AF-3000', 'SG-6000', 'SG-3000'];
  const versions = ['8.0.92.523', '8.0.91.100', '8.0.90.233', '7.1.85.400', '7.1.84.112'];
  const gatewayIds = ['GW-' + String(num * 1001).padStart(6, '0'), 'GW-' + String(num * 2002).padStart(6, '0')];
  const locations = ['1号机房A排', '2号机房B排', '3号机房C排', '数据中心D区', '机房E区'];
  const tags = ['核心设备', '边缘设备', '测试设备', '生产设备', '备用设备'];
  const dhcpAddrs = [`10.${num % 256}.0.${num}`, `192.168.${num % 256}.${num}`];
  const wanIps = [`172.16.${num % 256}.${num}`, `203.${num % 256}.${num}.1`];
  const assetCodes = ['FA-' + String(num * 10001).padStart(8, '0'), 'ZC-' + String(num * 20002).padStart(8, '0')];
  const admins = ['张管理', '李运维', '王工', '赵网管', '刘负责'];
  const emails = [`admin${num}@example.com`, `ops${num}@company.cn`];
  const phones = ['138' + String(10000000 + num * 1111).slice(0, 8), '139' + String(20000000 + num * 2222).slice(0, 8)];
  const remarks = ['主用线路设备', '备用线路设备', '新上线设备', '待退役设备', '维护中设备'];

  const idx = num % 5;
  return {
    model: models[idx],
    version: versions[idx],
    sn: `SN${String(num * 12345).padStart(12, '0')}`,
    gatewayId: gatewayIds[0],
    location: locations[idx],
    tags: [tags[idx]],
    dhcp: dhcpAddrs[0],
    wanIp: wanIps[0],
    assetCode: assetCodes[0],
    admin: admins[idx],
    email: emails[0],
    phone: phones[0],
    remark: remarks[idx],
  };
}

const DEVICES: DeviceItem[] = [
  { id: 'dev1', name: 'unc-device-1', type: null, group: 'uncategorized', groupName: getGroupFullPath('uncategorized'), status: 'online' },
  { id: 'dev2', name: 'sh-device-2', type: null, group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'offline' },
  { id: 'dev3', name: 'gz-device-3', type: null, group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'online' },
  { id: 'dev4', name: 'sz-device-4', type: '主', group: 'shenzhen', groupName: getGroupFullPath('shenzhen'), status: 'online' },
  { id: 'dev5', name: 'sz-device-5', type: '备', group: 'shenzhen', groupName: getGroupFullPath('shenzhen'), status: 'online', masterId: 'dev4' },
  { id: 'dev6', name: 'dg-device-6', type: null, group: 'dongguan', groupName: getGroupFullPath('dongguan'), status: 'pending' },
  { id: 'dev7', name: 'gx-device-7', type: null, group: 'guangxi', groupName: getGroupFullPath('guangxi'), status: 'online' },
  { id: 'dev8', name: 'unc-device-8', type: null, group: 'uncategorized', groupName: getGroupFullPath('uncategorized'), status: 'offline' },
  { id: 'dev9', name: 'gz-device-9', type: '主', group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'online' },
  { id: 'dev10', name: 'sh-device-10', type: null, group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'online' },
  { id: 'dev11', name: 'gd-device-11', type: null, group: 'guangdong', groupName: getGroupFullPath('guangdong'), status: 'offline' },
  { id: 'dev12', name: 'gx-device-12', type: null, group: 'guangxi', groupName: getGroupFullPath('guangxi'), status: 'pending' },
  { id: 'dev13', name: 'gz-device-13', type: '备', group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'online', masterId: 'dev9' },
  { id: 'dev14', name: 'sh-device-14', type: null, group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'online' },
  { id: 'dev15', name: 'unc-device-15', type: null, group: 'uncategorized', groupName: getGroupFullPath('uncategorized'), status: 'fault' },
  { id: 'dev16', name: 'dg-device-16', type: '主', group: 'dongguan', groupName: getGroupFullPath('dongguan'), status: 'online' },
  { id: 'dev17', name: 'sz-device-17', type: null, group: 'shenzhen', groupName: getGroupFullPath('shenzhen'), status: 'offline' },
  { id: 'dev18', name: 'gx-device-18', type: null, group: 'guangxi', groupName: getGroupFullPath('guangxi'), status: 'online' },
  { id: 'dev19', name: 'gd-device-19', type: null, group: 'guangdong', groupName: getGroupFullPath('guangdong'), status: 'online' },
  { id: 'dev20', name: 'sh-device-20', type: '主', group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'online' },
  { id: 'dev21', name: 'gz-device-21', type: null, group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'pending' },
  { id: 'dev22', name: 'unc-device-22', type: null, group: 'uncategorized', groupName: getGroupFullPath('uncategorized'), status: 'online' },
  { id: 'dev23', name: 'sz-device-23', type: null, group: 'shenzhen', groupName: getGroupFullPath('shenzhen'), status: 'online' },
  { id: 'dev24', name: 'dg-device-24', type: '备', group: 'dongguan', groupName: getGroupFullPath('dongguan'), status: 'online', masterId: 'dev16' },
  { id: 'dev25', name: 'gx-device-25', type: null, group: 'guangxi', groupName: getGroupFullPath('guangxi'), status: 'offline' },
  { id: 'dev26', name: 'gd-device-26', type: null, group: 'guangdong', groupName: getGroupFullPath('guangdong'), status: 'online' },
  { id: 'dev27', name: 'sh-device-27', type: null, group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'fault' },
  { id: 'dev28', name: 'gz-device-28', type: '主', group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'online' },
  { id: 'dev29', name: 'unc-device-29', type: null, group: 'uncategorized', groupName: getGroupFullPath('uncategorized'), status: 'offline' },
  { id: 'dev30', name: 'sz-device-30', type: null, group: 'shenzhen', groupName: getGroupFullPath('shenzhen'), status: 'pending' },
  { id: 'dev31', name: 'dg-device-31', type: null, group: 'dongguan', groupName: getGroupFullPath('dongguan'), status: 'online' },
  { id: 'dev32', name: 'gx-device-32', type: null, group: 'guangxi', groupName: getGroupFullPath('guangxi'), status: 'online' },
  { id: 'dev33', name: 'gd-device-33', type: '主', group: 'guangdong', groupName: getGroupFullPath('guangdong'), status: 'online' },
  { id: 'dev34', name: 'sh-device-34', type: '备', group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'online', masterId: 'dev20' },
  { id: 'dev35', name: 'gz-device-35', type: null, group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'offline' },
  { id: 'dev36', name: 'unc-device-36', type: null, group: 'uncategorized', groupName: getGroupFullPath('uncategorized'), status: 'online' },
  { id: 'dev37', name: 'sz-device-37', type: null, group: 'shenzhen', groupName: getGroupFullPath('shenzhen'), status: 'online' },
  { id: 'dev38', name: 'dg-device-38', type: null, group: 'dongguan', groupName: getGroupFullPath('dongguan'), status: 'pending' },
  { id: 'dev39', name: 'gx-device-39', type: null, group: 'guangxi', groupName: getGroupFullPath('guangxi'), status: 'fault' },
  { id: 'dev40', name: 'gd-device-40', type: null, group: 'guangdong', groupName: getGroupFullPath('guangdong'), status: 'online' },
  { id: 'dev41', name: 'sh-device-41', type: null, group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'online' },
  { id: 'dev42', name: 'gz-device-42', type: '备', group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'online', masterId: 'dev28' },
  { id: 'dev43', name: 'unc-device-43', type: null, group: 'uncategorized', groupName: getGroupFullPath('uncategorized'), status: 'offline' },
  { id: 'dev44', name: 'sz-device-44', type: null, group: 'shenzhen', groupName: getGroupFullPath('shenzhen'), status: 'online' },
  { id: 'dev45', name: 'dg-device-45', type: null, group: 'dongguan', groupName: getGroupFullPath('dongguan'), status: 'online' },
  { id: 'dev46', name: 'gx-device-46', type: '备', group: 'guangxi', groupName: getGroupFullPath('guangxi'), status: 'online', masterId: 'dev33' },
  { id: 'dev47', name: 'gd-device-47', type: null, group: 'guangdong', groupName: getGroupFullPath('guangdong'), status: 'pending' },
  { id: 'dev48', name: 'sh-device-48', type: null, group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'online' },
  { id: 'dev49', name: 'gz-device-49', type: null, group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'offline' },
  { id: 'dev50', name: 'unc-device-50', type: null, group: 'uncategorized', groupName: getGroupFullPath('uncategorized'), status: 'online' },
  { id: 'dev51', name: 'sz-device-51', type: null, group: 'shenzhen', groupName: getGroupFullPath('shenzhen'), status: 'fault' },
  { id: 'dev52', name: 'dg-device-52', type: '备', group: 'dongguan', groupName: getGroupFullPath('dongguan'), status: 'online', masterId: 'dev65' },
  { id: 'dev53', name: 'gx-device-53', type: null, group: 'guangxi', groupName: getGroupFullPath('guangxi'), status: 'online' },
  { id: 'dev54', name: 'gd-device-54', type: null, group: 'guangdong', groupName: getGroupFullPath('guangdong'), status: 'online' },
  { id: 'dev55', name: 'sh-device-55', type: '主', group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'online' },
  { id: 'dev56', name: 'gz-device-56', type: null, group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'pending' },
  { id: 'dev57', name: 'unc-device-57', type: null, group: 'uncategorized', groupName: getGroupFullPath('uncategorized'), status: 'offline' },
  { id: 'dev58', name: 'sz-device-58', type: null, group: 'shenzhen', groupName: getGroupFullPath('shenzhen'), status: 'online' },
  { id: 'dev59', name: 'dg-device-59', type: null, group: 'dongguan', groupName: getGroupFullPath('dongguan'), status: 'online' },
  { id: 'dev60', name: 'gx-device-60', type: null, group: 'guangxi', groupName: getGroupFullPath('guangxi'), status: 'offline' },
  { id: 'dev61', name: 'gd-device-61', type: null, group: 'guangdong', groupName: getGroupFullPath('guangdong'), status: 'online' },
  { id: 'dev62', name: 'sh-device-62', type: null, group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'pending' },
  { id: 'dev63', name: 'gz-device-63', type: '备', group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'online', masterId: 'dev55' },
  { id: 'dev64', name: 'unc-device-64', type: null, group: 'uncategorized', groupName: getGroupFullPath('uncategorized'), status: 'online' },
  { id: 'dev65', name: 'sz-device-65', type: '主', group: 'shenzhen', groupName: getGroupFullPath('shenzhen'), status: 'online' },
  { id: 'dev66', name: 'dg-device-66', type: null, group: 'dongguan', groupName: getGroupFullPath('dongguan'), status: 'fault' },
  { id: 'dev67', name: 'gx-device-67', type: null, group: 'guangxi', groupName: getGroupFullPath('guangxi'), status: 'online' },
  { id: 'dev68', name: 'gd-device-68', type: null, group: 'guangdong', groupName: getGroupFullPath('guangdong'), status: 'offline' },
  { id: 'dev69', name: 'sh-device-69', type: null, group: 'shanghai', groupName: getGroupFullPath('shanghai'), status: 'online' },
  { id: 'dev70', name: 'gz-device-70', type: null, group: 'guangzhou', groupName: getGroupFullPath('guangzhou'), status: 'online' },
];

// 为设备填充高级版扩展字段
DEVICES.forEach(device => {
  const advancedFields = getAdvancedFields(device.id);
  Object.assign(device, advancedFields);
});

// 主备联动映射
const MASTER_BACKUP_MAP: Record<string, string> = {
  dev4: 'dev5', dev5: 'dev4',
  dev9: 'dev13', dev13: 'dev9',
  dev16: 'dev24', dev24: 'dev16',
  dev20: 'dev34', dev34: 'dev20',
  dev28: 'dev42', dev42: 'dev28',
  dev33: 'dev46', dev46: 'dev33',
  dev55: 'dev63', dev63: 'dev55',
  dev65: 'dev52', dev52: 'dev65',
};

// 分组包含的设备ID（自动从 DEVICES 数组派生，确保数据一致）
const GROUP_DEVICES: Record<string, string[]> = {};
DEVICES.forEach(d => {
  if (!GROUP_DEVICES[d.group]) GROUP_DEVICES[d.group] = [];
  GROUP_DEVICES[d.group].push(d.id);
});

// 获取组下所有设备（包含子组）
function getAllDevicesInGroup(groupId: string): string[] {
  const directDevices = GROUP_DEVICES[groupId] || [];
  const node = findTreeNode(GROUP_TREE, groupId);
  if (node?.children) {
    const childDevices = node.children.flatMap(child => getAllDevicesInGroup(child.id));
    return [...directDevices, ...childDevices];
  }
  return directDevices;
}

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

// 获取组的所有后代分组ID（不含自身）
function getDescendantGroupIds(groupId: string): string[] {
  const node = findTreeNode(GROUP_TREE, groupId);
  if (!node?.children) return [];
  return node.children.flatMap(child => [child.id, ...getDescendantGroupIds(child.id)]);
}

// 获取组的所有祖先分组ID（含root）
function getAncestorGroupIds(groupId: string): string[] {
  const ancestors: string[] = [];
  function find(nodes: TreeNode[], target: string, path: string[]): boolean {
    for (const node of nodes) {
      if (node.id === target) {
        ancestors.push(...path);
        return true;
      }
      if (node.children) {
        if (find(node.children, target, [...path, node.id])) return true;
      }
    }
    return false;
  }
  find(GROUP_TREE, groupId, []);
  return ancestors;
}

// 根据匹配的分组ID过滤树（只保留匹配节点及其祖先路径，不展示无关的兄弟节点）
function filterTreeByGroupIds(nodes: TreeNode[], matchedIds: Set<string>): TreeNode[] {
  const result: TreeNode[] = [];
  for (const node of nodes) {
    if (!matchedIds.has(node.id)) {
      // 该节点不匹配，跳过
      continue;
    }
    // 该节点匹配（是匹配分组或其祖先），过滤其子节点
    if (node.children) {
      const filteredChildren = filterTreeByGroupIds(node.children, matchedIds);
      result.push({ ...node, children: filteredChildren });
    } else {
      result.push(node);
    }
  }
  return result;
}

// ========== 状态标签组件 ==========

function StatusBadge({ status }: { status: DeviceItem['status'] }) {
  const config = {
    online: { dotColor: 'bg-[#12A679]', text: '在线', textColor: 'text-[#12A679]' },
    offline: { dotColor: 'bg-[#6F7785]', text: '离线', textColor: 'text-[#6F7785]' },
    pending: { dotColor: 'bg-[#FDAA1D]', text: '待接入', textColor: 'text-[#FDAA1D]' },
    fault: { dotColor: 'bg-[#CF171D]', text: '故障', textColor: 'text-[#CF171D]' },
  };
  const c = config[status];
  return (
    <div className="flex items-center gap-1">
      <span className={`w-1.5 h-1.5 rounded-full ${c.dotColor} shrink-0`} />
      <span className={`text-[12px] leading-[20px] ${c.textColor}`}>{c.text}</span>
    </div>
  );
}

// 主/备标签：主=蓝字#1C6EFF背景#E8F4FF, 备=绿字#12A679背景#E6F9F0
function DeviceTypeBadge({ type }: { type: DeviceItem['type'] }) {
  if (!type) return null;
  const isMaster = type === '主';
  return (
    <span
      className={`inline-flex items-center justify-center px-1 h-[18px] text-[12px] leading-[18px] font-medium rounded-[2px] shrink-0 ${
        isMaster
          ? 'bg-[#E8F4FF] text-[#1C6EFF]'
          : 'bg-[#E6F9F0] text-[#12A679]'
      }`}
    >
      {type}
    </span>
  );
}

// ========== 树节点组件（SeerDesign 树选择规范） ==========
// 节点高度: 32px, 字号: 12px
// 展开/收起: 方形加减号 16×16, 位于竖线上
// 连接线: graphite-l30 #E1E5EB 实线
// 选中态: bg blue-l50 #E8F4FF, 文字 blue #1C6EFF
// 悬浮态: bg graphite-l50 #F7F9FC
//
// 布局说明:
// 一级(root): [switcher +/-][checkbox][icon][name]
// 二级+:     [祖先竖线...][竖线+/-按钮在竖线上][水平连线][checkbox][icon][name]
// 竖线从根节点checkbox下方开始延伸

function TreeNodeItem({
  node,
  depth,
  isLast,
  parentLines,
  effectiveSelectedDeviceIds,
  selectedGroups,
  disabledGroups,
  expandedNodes,
  activeGroupId,
  onToggleExpand,
  onToggleGroup,
  onActiveGroup,
}: {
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
}) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expandedNodes.has(node.id);
  const isDisabled = disabledGroups.has(node.id);
  const isRoot = node.id === 'root';

  // 分组选中状态（根节点也支持勾选）
  const isGroupChecked = selectedGroups.has(node.id);
  // 半选
  const groupDeviceIds = getAllDevicesInGroup(node.id);
  const effectiveSelectedInGroup = groupDeviceIds.filter(id => effectiveSelectedDeviceIds.has(id)).length;
  const isIndeterminate = !isGroupChecked && effectiveSelectedInGroup > 0 && effectiveSelectedInGroup < groupDeviceIds.length;

  // 高亮（激活态）— 点击树节点筛选表格用，与复选框选中无关
  const isActive = activeGroupId === node.id;

  // ===== SeerDesign 树连线参数 =====
  // 根节点布局: BASE_OFFSET(12) + switcher(20) + checkbox(16) = 48
  // 根节点checkbox中心 = 12 + 20 + 8 = 40 → 竖线起点
  // 子节点: +/-按钮在竖线上(覆盖竖线), 水平连线到checkbox
  const BASE_OFFSET = 12;
  const SWITCHER_W = 20;
  const CHECKBOX_W = 16;
  const BUTTON_SIZE = 16; // +/- 按钮尺寸
  const H_BRANCH = 8;     // 水平连线长度(按钮右边缘到checkbox左边缘)

  // 根节点checkbox中心x = 面板padding + switcher + checkbox/2
  const ROOT_LINE_X = BASE_OFFSET + SWITCHER_W + CHECKBOX_W / 2; // = 40

  // 每层缩进量 = 从父级line_x到子级line_x的距离
  // 子级checkbox中心 = 父级line_x + BUTTON_SIZE/2 + H_BRANCH + CHECKBOX_W/2
  // 子级line_x = 父级line_x + BUTTON_SIZE/2 + H_BRANCH + CHECKBOX_W/2
  const INDENT = BUTTON_SIZE / 2 + H_BRANCH + CHECKBOX_W / 2; // = 8 + 8 + 8 = 24

  // 当前节点的竖线x位置（用于子节点的连线）
  // depth0: ROOT_LINE_X=40, depth1: 40+24=64, depth2: 40+48=88
  const ownLineX = ROOT_LINE_X + depth * INDENT;

  // 非根节点的paddingLeft = 父级竖线x + BUTTON_SIZE/2 + H_BRANCH
  // = ownLineX - CHECKBOX_W/2
  const contentPadLeft = isRoot ? BASE_OFFSET : ownLineX - CHECKBOX_W / 2;

  // +/- 按钮SVG图标
  const minusIcon = (
    <svg width="8" height="2" viewBox="0 0 8 2" fill="none">
      <path d="M0 1H8" stroke="#454C59" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
  const plusIcon = (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
      <path d="M0 4H8" stroke="#454C59" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M4 0V8" stroke="#454C59" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );

  return (
    <div>
      <div
        className={`relative flex items-center h-[32px] pr-2 cursor-pointer transition-colors ${
          isActive
            ? 'bg-[#E8F4FF]'
            : 'hover:bg-[#F7F9FC]'
        } ${isDisabled ? 'opacity-40 pointer-events-none' : ''}`}
        style={{ paddingLeft: `${contentPadLeft}px` }}
        onClick={() => {
          if (!isDisabled) {
            onActiveGroup(node.id);
          }
        }}
      >
        {/* 激活态左侧2px竖条 - SeerDesign selected */}
        {isActive && (
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#1C6EFF]" />
        )}

        {/* ===== 树连线 - SeerDesign: #E1E5EB 实线 ===== */}
        {!isRoot && (
          <>
            {/* 祖先层的垂直连线 */}
            {parentLines.map((showLine, i) => (
              showLine && (
                <div
                  key={i}
                  className="absolute w-px bg-[#E1E5EB]"
                  style={{
                    left: `${ROOT_LINE_X + i * INDENT}px`,
                    top: 0,
                    bottom: 0,
                  }}
                />
              )
            ))}
            {/* 当前层从父级延伸下来的竖线 */}
            <div
              className="absolute w-px bg-[#E1E5EB]"
              style={{
                left: `${ROOT_LINE_X + (depth - 1) * INDENT}px`,
                top: 0,
                bottom: isLast ? '50%' : 0,
              }}
            />
            {/* +/- 按钮放在竖线上（覆盖竖线的交汇点） */}
            {hasChildren ? (
              <button
                className="absolute flex items-center justify-center rounded-[2px] border border-[#D3D7DE] bg-white hover:bg-[#F7F9FC] transition-colors z-[1]"
                style={{
                  width: BUTTON_SIZE,
                  height: BUTTON_SIZE,
                  left: `${ROOT_LINE_X + (depth - 1) * INDENT - BUTTON_SIZE / 2}px`,
                  top: '50%',
                  transform: 'translateY(-50%)',
                }}
                onClick={e => {
                  e.stopPropagation();
                  onToggleExpand(node.id);
                }}
              >
                {isExpanded ? minusIcon : plusIcon}
              </button>
            ) : (
              // 叶子节点：竖线上不显示按钮，用小圆点标记连接点
              <div
                className="absolute w-[4px] h-[4px] rounded-full bg-[#E1E5EB] z-[1]"
                style={{
                  left: `${ROOT_LINE_X + (depth - 1) * INDENT - 2}px`,
                  top: '50%',
                  transform: 'translateY(-50%)',
                }}
              />
            )}
            {/* 水平连线（从竖线/按钮右边缘到checkbox） */}
            <div
              className="absolute h-px bg-[#E1E5EB]"
              style={{
                left: `${ROOT_LINE_X + (depth - 1) * INDENT + BUTTON_SIZE / 2}px`,
                top: '50%',
                width: `${H_BRANCH}px`,
              }}
            />
          </>
        )}

        {/* 根节点: 独立switcher区域 */}
        {isRoot && (
          <div className="shrink-0 flex items-center justify-center" style={{ width: SWITCHER_W, height: 32 }}>
            {hasChildren ? (
              <button
                className="w-4 h-4 flex items-center justify-center rounded-[2px] border border-[#D3D7DE] bg-[#F7F9FC] hover:bg-[#EDF1F7] transition-colors"
                onClick={e => {
                  e.stopPropagation();
                  onToggleExpand(node.id);
                }}
              >
                {isExpanded ? minusIcon : plusIcon}
              </button>
            ) : (
              <span className="w-4 h-4" />
            )}
          </div>
        )}

        {/* 根节点展开时: 竖线从checkbox下方延伸（到子节点区域） */}
        {isRoot && hasChildren && isExpanded && (
          <div
            className="absolute w-px bg-[#E1E5EB]"
            style={{
              left: `${ROOT_LINE_X}px`,
              top: '50%',
              bottom: 0,
            }}
          />
        )}

        {/* Checkbox - SeerDesign: 16×16 圆角2px */}
        {isDisabled ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="shrink-0">
                  <Checkbox
                    checked={false}
                    disabled
                    className="rounded-[2px] data-[state=unchecked]:border-[#D3D7DE]"
                  />
                </div>
              </TooltipTrigger>
              <TooltipContent side="right" className="bg-[#2F3540] text-white text-[12px] rounded-[2px] px-2 py-1">
                该对象所属的父级已被选中，无需单独选择
              </TooltipContent>
            </Tooltip>
          ) : (
            <Checkbox
              checked={isGroupChecked}
              onCheckedChange={() => onToggleGroup(node.id)}
              className="rounded-[2px] data-[state=unchecked]:border-[#D3D7DE] shrink-0"
              {...(isIndeterminate ? { 'data-state': 'indeterminate' as const } : {})}
              onClick={e => e.stopPropagation()}
            />
          )}

        {/* 文件夹图标 - SeerDesign: 16×16 节点图标 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/icon-folder.svg" alt="" className="w-4 h-4 shrink-0 ml-1" />

        {/* 节点文字 - SeerDesign: 12px/400, 选中态 blue 12px/600 */}
        <span className={`text-[12px] leading-[20px] truncate ml-1 ${isActive ? 'text-[#1C6EFF] font-semibold' : 'text-[#2F3540]'}`}>
          {node.name}
        </span>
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
              parentLines={isRoot
                ? []  // 根节点的子级: 根自身不产生parentLine(竖线由子级自己渲染)
                : [...parentLines, !isLast]
              }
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

// ========== 设备多选弹窗组件 ==========

interface SelectionResult {
  deviceIds: string[];
  groupIds: string[];
}

interface DeviceMultiSelectorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (result: SelectionResult) => void;
  variant?: 'basic' | 'advanced';
}

// 高级筛选条件
interface AdvancedFilterCondition {
  id: string;
  fieldKey: string;
  fieldLabel: string;
  operator: string;
  value: string;
  step: 'value' | 'done';
  type: 'input' | 'select';
  options?: string[];
}

// 高级筛选字段配置 - 分组
interface FilterFieldGroup {
  groupLabel: string;
  fields: { key: string; fieldKey: string; label: string; type: 'input' | 'select'; options?: string[] }[];
}

const ADVANCED_FILTER_GROUPS: FilterFieldGroup[] = [
  {
    groupLabel: '基础标识信息',
    fields: [
      { key: 'name', fieldKey: 'device.name', label: '设备名称', type: 'input' },
      { key: 'model', fieldKey: 'device.model', label: '设备型号', type: 'select', options: ['AF-2000', 'AF-1000', 'SG-500', 'SG-300'] },
      { key: 'version', fieldKey: 'device.version', label: '版本号', type: 'select', options: ['8.0.92.523', '7.5.80.412', '6.3.55.301', '9.1.10.100'] },
      { key: 'sn', fieldKey: 'device.sn', label: 'SN码', type: 'input' },
      { key: 'assetCode', fieldKey: 'device.assetCode', label: '固资编码', type: 'input' },
      { key: 'tags', fieldKey: 'device.tags', label: '标签', type: 'select', options: ['核心设备', '边缘设备', '测试设备', '生产设备'] },
    ],
  },
  {
    groupLabel: '管理与联系信息',
    fields: [
      { key: 'groupName', fieldKey: 'device.group', label: '所属分组', type: 'select', options: ['/未分类组', '/上海组', '/广东', '/广东/广州办事处', '/广东/深圳办事处', '/广东/东莞办事处', '/广西'] },
      { key: 'admin', fieldKey: 'device.admin', label: '管理员', type: 'input' },
      { key: 'email', fieldKey: 'device.email', label: '邮件地址', type: 'input' },
      { key: 'phone', fieldKey: 'device.phone', label: '联系电话', type: 'input' },
      { key: 'location', fieldKey: 'device.location', label: '地理位置', type: 'select', options: ['上海', '广州', '深圳', '东莞', '南宁', '北京', '杭州'] },
      { key: 'remark', fieldKey: 'device.remark', label: '备注', type: 'input' },
    ],
  },
  {
    groupLabel: '网络连接信息',
    fields: [
      { key: 'status', fieldKey: 'device.status', label: '接入状态', type: 'select', options: ['在线', '离线'] },
      { key: 'dhcp', fieldKey: 'device.dhcp', label: 'DHCP地址', type: 'select', options: ['192.168.1.0/24', '10.0.0.0/8', '172.16.0.0/16'] },
      { key: 'wanIp', fieldKey: 'device.wanIp', label: 'WAN口IP', type: 'select', options: ['192.168.1.x', '10.0.x.x', '172.16.x.x'] },
      { key: 'gatewayId', fieldKey: 'device.gatewayId', label: '网关ID', type: 'input' },
    ],
  },
];

// 展平的字段列表（兼容现有逻辑）
const ADVANCED_FILTER_FIELDS = ADVANCED_FILTER_GROUPS.flatMap(g => g.fields);

export function DeviceMultiSelectorModal({
  open,
  onOpenChange,
  onConfirm,
  variant = 'basic',
}: DeviceMultiSelectorModalProps) {
  // 已选设备（仅个体选中的，不含通过分组选中的）
  const [selectedDevices, setSelectedDevices] = useState<Set<string>>(new Set());
  // 已选分组
  const [selectedGroups, setSelectedGroups] = useState<Set<string>>(new Set());
  // 当前高亮的分组（点击树节点筛选表格用）
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  // 关键词搜索建议下拉框（输入关键词时出现）
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  // 高级版关键词输入值
  const [advancedKeyword, setAdvancedKeyword] = useState('');
  // 禁用的分组（父级被选中时子组禁用）
  const [disabledGroups, setDisabledGroups] = useState<Set<string>>(new Set());
  // 展开的树节点
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['root', 'guangdong']));
  // 搜索关键字
  const [searchKeyword, setSearchKeyword] = useState('');
  // 已选区搜索
  const [selectedSearchKeyword, setSelectedSearchKeyword] = useState('');
  // 分页
  const [currentPage, setCurrentPage] = useState(1);

  // === 高级搜索状态（advanced variant） ===
  const [advancedConditions, setAdvancedConditions] = useState<AdvancedFilterCondition[]>([]);
  const [showAdvancedPanel, setShowAdvancedPanel] = useState(false);
  const [activeConditionId, setActiveConditionId] = useState<string | null>(null);
  const [showOperatorDropdown, setShowOperatorDropdown] = useState(false);
  const [showValueSelect, setShowValueSelect] = useState(false);
  const [selectedValue, setSelectedValue] = useState('');
  const [dropdownPosition, setDropdownPosition] = useState<{top: number; left: number}>({top: 0, left: 0});
  const [filterPanelPosition, setFilterPanelPosition] = useState<{top: number; left: number}>({top: 0, left: 0});
  const operatorDropdownRef = useRef<HTMLDivElement>(null);
  const advancedSearchRef = useRef<HTMLDivElement>(null);
  const advancedPanelRef = useRef<HTMLDivElement>(null);
  const valueSelectRef = useRef<HTMLDivElement>(null);
  const operatorRef = useRef<HTMLSpanElement>(null);
  const searchSuggestionsRef = useRef<HTMLDivElement>(null);
  const keywordInputRef = useRef<HTMLInputElement>(null);

  // 高级版表格列可见性状态
  const [advancedColumnVisibility, setAdvancedColumnVisibility] = useState<Record<string, boolean>>(() => {
    const vis: Record<string, boolean> = {};
    ADVANCED_COLUMNS.forEach(c => { vis[c.key] = c.visible; });
    return vis;
  });
  const [showColumnEditor, setShowColumnEditor] = useState(false);
  const columnEditorRef = useRef<HTMLDivElement>(null);

  // 点击外部关闭高级搜索下拉
  useEffect(() => {
    if (variant !== 'advanced') return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        advancedSearchRef.current && !advancedSearchRef.current.contains(target) &&
        (!advancedPanelRef.current || !advancedPanelRef.current.contains(target)) &&
        (!valueSelectRef.current || !valueSelectRef.current.contains(target)) &&
        (!operatorDropdownRef.current || !operatorDropdownRef.current.contains(target)) &&
        (!searchSuggestionsRef.current || !searchSuggestionsRef.current.contains(target))
      ) {
        setActiveConditionId(null);
        setShowOperatorDropdown(false);
        setShowValueSelect(false);
        setShowAdvancedPanel(false);
        setShowSearchSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [variant]);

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
  // activeGroupId 筛选：点击树节点时，只展示该组及其子组下的设备
  const filteredDevices = useMemo(() => {
    let result = DEVICES;

    // 按activeGroupId筛选（树节点点击）
    if (activeGroupId) {
      const groupAndDescendants = new Set<string>();
      groupAndDescendants.add(activeGroupId);
      getDescendantGroupIds(activeGroupId).forEach(id => groupAndDescendants.add(id));
      result = result.filter(d => groupAndDescendants.has(d.group));
    }

    if (variant === 'advanced') {
      // 高级搜索：按筛选条件过滤
      const doneConditions = advancedConditions.filter(c => c.step === 'done' && c.value);
      if (doneConditions.length === 0) return result;
      const matched = new Set<string>();
      result.forEach(d => {
        // 合并基础字段和高级字段，确保所有筛选字段都能被匹配
        const fullDevice = { ...d, ...getAdvancedFields(d.id) };
        const isMatch = doneConditions.every(cond => {
          const fieldValue = (fullDevice as unknown as Record<string, unknown>)[cond.fieldKey];
          if (fieldValue === undefined || fieldValue === null) return false;
          const strValue = String(fieldValue).toLowerCase();
          const searchValue = cond.value.toLowerCase();
          if (cond.operator === '=') return strValue === searchValue;
          if (cond.operator === '≠') return strValue !== searchValue;
          if (cond.operator === '包含') return strValue.includes(searchValue);
          if (cond.operator === '不包含') return !strValue.includes(searchValue);
          return strValue.includes(searchValue); // 默认模糊匹配
        });
        if (isMatch) {
          matched.add(d.id);
          const linked = MASTER_BACKUP_MAP[d.id];
          if (linked) matched.add(linked);
        }
      });
      return result.filter(d => matched.has(d.id));
    }
    // 基础搜索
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
  }, [variant, searchKeyword, advancedConditions, activeGroupId]);

  // 搜索时：计算匹配设备所属的分组ID集合（含祖先分组）
  const searchMatchedGroupIds = useMemo(() => {
    const hasBasicSearch = variant === 'basic' && searchKeyword.trim();
    const hasAdvancedSearch = variant === 'advanced' && advancedConditions.some(c => c.step === 'done' && c.value);
    if (!hasBasicSearch && !hasAdvancedSearch) return null; // null表示不过滤
    const groupIds = new Set<string>();
    filteredDevices.forEach(d => {
      groupIds.add(d.group);
      // 添加所有祖先分组
      const ancestors = getAncestorGroupIds(d.group);
      ancestors.forEach(a => groupIds.add(a));
    });
    return groupIds;
  }, [variant, searchKeyword, advancedConditions, filteredDevices]);

  // 搜索时：过滤后的树（只展示匹配设备所属的分组及其祖先路径）
  const filteredTree = useMemo(() => {
    if (!searchMatchedGroupIds) return GROUP_TREE;
    return filterTreeByGroupIds(GROUP_TREE, searchMatchedGroupIds);
  }, [searchMatchedGroupIds]);

  // 搜索时：自动展开到匹配的分组节点
  const searchExpandedNodes = useMemo(() => {
    if (!searchMatchedGroupIds) return null; // null表示不覆盖
    const nodes = new Set(['root']);
    // 展开所有匹配分组及其祖先
    searchMatchedGroupIds.forEach(gid => {
      nodes.add(gid);
      const ancestors = getAncestorGroupIds(gid);
      ancestors.forEach(a => nodes.add(a));
    });
    return nodes;
  }, [searchMatchedGroupIds]);

  // 实际使用的展开节点（搜索时覆盖手动展开状态）
  const effectiveExpandedNodes = searchExpandedNodes ?? expandedNodes;

  // 将设备按主备关系分组，确保备设备紧跟在主设备后面
  const filteredRowGroups = useMemo((): DeviceRowGroup[] => {
    const result: DeviceRowGroup[] = [];
    const processed = new Set<string>();

    for (const device of filteredDevices) {
      if (processed.has(device.id)) continue;

      const linkedId = MASTER_BACKUP_MAP[device.id];
      if (linkedId) {
        const partner = filteredDevices.find(d => d.id === linkedId);
        if (partner && !processed.has(partner.id)) {
          // 主设备在前，备设备在后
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

  // 分页计算（按行组分页，保证主备设备不被分页拆开）
  const ROW_GROUPS_PER_PAGE = 10;
  const totalPages = Math.max(1, Math.ceil(filteredRowGroups.length / ROW_GROUPS_PER_PAGE));
  // 搜索关键字变化时自动重置页码
  const safeCurrentPage = Math.min(currentPage, totalPages);

  // 根据variant决定展示的列
  const currentColumns = useMemo(() => {
    if (variant === 'advanced') {
      return ADVANCED_COLUMNS.filter(c => advancedColumnVisibility[c.key] !== false);
    }
    return BASIC_COLUMNS;
  }, [variant, advancedColumnVisibility]);

  // 计算表格最小宽度：所有可见列宽度之和 + 复选框列宽度 + 更多按钮宽度
  const calculateMinWidth = () => {
    if (variant !== 'advanced') return undefined;
    const colsWidth = currentColumns.reduce((sum, col) => sum + parseInt(col.width || '0', 10), 0);
    return colsWidth + 32 + 32; // checkbox(32) + more button(32)
  };

  const pagedRowGroups = useMemo(() => {
    const start = (safeCurrentPage - 1) * ROW_GROUPS_PER_PAGE;
    return filteredRowGroups.slice(start, start + ROW_GROUPS_PER_PAGE);
  }, [filteredRowGroups, safeCurrentPage]);
  const pagedDevices = useMemo(() => {
    return pagedRowGroups.flatMap(g => g.devices);
  }, [pagedRowGroups]);

  // 生成页码列表（含省略号）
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

  // 过滤已选设备（个体选中且不在已选分组下的设备）
  const selectedIndividualDevices = useMemo(() => {
    return DEVICES.filter(d => selectedDevices.has(d.id) && !isDeviceDisabledByGroup(d));
  }, [selectedDevices, isDeviceDisabledByGroup]);

  // 已选分组条目
  const selectedGroupEntries = useMemo(() => {
    return Array.from(selectedGroups)
      .map(gid => {
        const node = findTreeNode(GROUP_TREE, gid);
        const name = gid === 'root' ? '全部设备' : (node?.name || gid);
        // 获取所属分组路径（父级名称）
        const ancestorIds = getAncestorGroupIds(gid);
        const parentPath = ancestorIds.length > 0
          ? '/' + ancestorIds.map(aid => aid === 'root' ? '全部设备' : (findTreeNode(GROUP_TREE, aid)?.name || aid)).reverse().join('/')
          : (gid === 'root' ? '' : '/');
        return { id: gid, name, parentPath };
      });
  }, [selectedGroups]);

  // 已选区过滤（搜索）
  const filteredSelectedItems = useMemo(() => {
    const groups = selectedGroupEntries;
    const devices = selectedIndividualDevices;
    if (!selectedSearchKeyword.trim()) return { groups, devices };
    const kw = selectedSearchKeyword.toLowerCase();
    return {
      groups: groups.filter(g => g.name.toLowerCase().includes(kw)),
      devices: devices.filter(
        d => d.name.toLowerCase().includes(kw) || d.groupName.toLowerCase().includes(kw)
      ),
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
      const isCurrentlySelected = nextGroups.has(groupId);

      if (isCurrentlySelected) {
        nextGroups.delete(groupId);
        const deviceIds = getAllDevicesInGroup(groupId);
        setSelectedDevices(prevDevices => {
          const next = new Set(prevDevices);
          deviceIds.forEach(id => next.delete(id));
          return next;
        });
        const descendantIds = getDescendantGroupIds(groupId);
        setDisabledGroups(prev => {
          const next = new Set(prev);
          descendantIds.forEach(id => next.delete(id));
          return next;
        });
      } else {
        nextGroups.add(groupId);
        const deviceIds = getAllDevicesInGroup(groupId);
        setSelectedDevices(prevDevices => {
          const next = new Set(prevDevices);
          deviceIds.forEach(id => next.delete(id));
          return next;
        });
        const descendantIds = getDescendantGroupIds(groupId);
        setDisabledGroups(prev => {
          const next = new Set(prev);
          descendantIds.forEach(id => next.add(id));
          return next;
        });
        descendantIds.forEach(did => {
          nextGroups.delete(did);
        });
      }

      return nextGroups;
    });
  }, []);

  // 切换树节点展开
  const toggleExpand = useCallback((nodeId: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  }, []);

  // 全选/取消全选
  const toggleSelectAll = useCallback(() => {
    const allDevIds = DEVICES.map(d => d.id);
    const allSelected = allDevIds.every(id => effectiveSelectedDeviceIds.has(id));
    if (allSelected) {
      setSelectedDevices(new Set());
      setSelectedGroups(new Set());
      setDisabledGroups(new Set());
    } else {
      setSelectedDevices(new Set(allDevIds));
      setSelectedGroups(new Set());
      setDisabledGroups(new Set());
    }
  }, [effectiveSelectedDeviceIds]);

  // 移除已选
  const removeSelected = useCallback((id: string, type: 'device' | 'group') => {
    if (type === 'group') {
      setSelectedGroups(prev => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      const deviceIds = getAllDevicesInGroup(id);
      setSelectedDevices(prev => {
        const next = new Set(prev);
        deviceIds.forEach(did => next.delete(did));
        return next;
      });
      const descendantIds = getDescendantGroupIds(id);
      setDisabledGroups(prev => {
        const next = new Set(prev);
        descendantIds.forEach(did => next.delete(did));
        return next;
      });
    } else {
      setSelectedDevices(prev => {
        const next = new Set(prev);
        next.delete(id);
        const linked = MASTER_BACKUP_MAP[id];
        if (linked) next.delete(linked);
        return next;
      });
    }
  }, []);

  // 清空
  const clearAll = useCallback(() => {
    setSelectedDevices(new Set());
    setSelectedGroups(new Set());
    setDisabledGroups(new Set());
  }, []);

  // 确认
  const handleConfirm = useCallback(() => {
    onConfirm({ deviceIds: Array.from(effectiveSelectedDeviceIds), groupIds: Array.from(selectedGroups) });
    onOpenChange(false);
  }, [effectiveSelectedDeviceIds, onConfirm, onOpenChange]);

  // 取消
  const handleCancel = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  // === 高级搜索处理函数 ===
  const generateAdvancedId = () => `adv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const addAdvancedCondition = useCallback((field: typeof ADVANCED_FILTER_FIELDS[number]) => {
    const newId = generateAdvancedId();
    const newCondition: AdvancedFilterCondition = {
      id: newId,
      fieldKey: field.key,
      fieldLabel: field.label,
      operator: '=',
      value: '',
      step: 'value',
      type: field.type,
      options: field.options,
    };
    setAdvancedConditions(prev => [...prev, newCondition]);
    setShowAdvancedPanel(false);
    setActiveConditionId(newId);
    setShowOperatorDropdown(false);
    setShowSearchSuggestions(false);
    setAdvancedKeyword('');
    if (keywordInputRef.current) keywordInputRef.current.value = '';
    if (field.type === 'select' && field.options && field.options.length > 0) {
      setTimeout(() => {
        setSelectedValue('');
        setShowValueSelect(true);
      }, 0);
    } else {
      setTimeout(() => keywordInputRef.current?.focus(), 0);
    }
  }, []);

  const removeAdvancedCondition = useCallback((id: string) => {
    setAdvancedConditions(prev => prev.filter(c => c.id !== id));
    if (activeConditionId === id) {
      setActiveConditionId(null);
      setShowOperatorDropdown(false);
      setShowValueSelect(false);
    }
  }, [activeConditionId]);

  const updateAdvancedCondition = useCallback((id: string, updates: Partial<AdvancedFilterCondition>) => {
    setAdvancedConditions(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  const handleAdvancedOperatorSelect = useCallback((id: string, operator: string) => {
    updateAdvancedCondition(id, { operator });
    setShowOperatorDropdown(false);
  }, [updateAdvancedCondition]);

  const handleAdvancedValueConfirm = useCallback((id: string) => {
    const condition = advancedConditions.find(c => c.id === id);
    if (condition && condition.value.trim()) {
      updateAdvancedCondition(id, { step: 'done' });
    }
    setActiveConditionId(null);
    setShowValueSelect(false);
    setShowOperatorDropdown(false);
  }, [advancedConditions, updateAdvancedCondition]);

  const handleAdvancedValueChange = useCallback((id: string, value: string) => {
    updateAdvancedCondition(id, { value });
  }, [updateAdvancedCondition]);

  const handleAdvancedValueSelect = useCallback((id: string, value: string) => {
    updateAdvancedCondition(id, { value, step: 'done' });
    setShowValueSelect(false);
    setActiveConditionId(null);
  }, [updateAdvancedCondition]);

  const clearAdvancedConditions = useCallback(() => {
    setAdvancedConditions([]);
    setActiveConditionId(null);
    setShowOperatorDropdown(false);
    setShowValueSelect(false);
  }, []);

  // 高级版列可见性切换
  const toggleColumnVisibility = useCallback((key: string) => {
    setAdvancedColumnVisibility(prev => {
      const newVis = { ...prev };
      newVis[key] = !newVis[key];
      return newVis;
    });
  }, []);

  // 重置列可见性到默认
  const resetColumnVisibility = useCallback(() => {
    const vis: Record<string, boolean> = {};
    ADVANCED_COLUMNS.forEach(c => { vis[c.key] = c.visible; });
    setAdvancedColumnVisibility(vis);
  }, []);

  // 列编辑浮层外部点击关闭
  useEffect(() => {
    if (!showColumnEditor) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (columnEditorRef.current && !columnEditorRef.current.contains(e.target as Node)) {
        setShowColumnEditor(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showColumnEditor]);

  // 计算全选状态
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
        result.push(device);
        processedIds.add(device.id);
        const backupId = MASTER_BACKUP_MAP[device.id];
        if (backupId) {
          const backup = filteredSelectedItems.devices.find(d => d.id === backupId);
          if (backup) {
            result.push(backup);
            processedIds.add(backup.id);
          }
        }
      } else if (device.type === '备') {
        const masterId = device.masterId;
        const master = masterId ? filteredSelectedItems.devices.find(d => d.id === masterId) : null;
        if (!master) {
          result.push(device);
          processedIds.add(device.id);
        }
      } else {
        result.push(device);
        processedIds.add(device.id);
      }
    }
    return result;
  }, [filteredSelectedItems.devices]);

  // 计算已选计数（分组+个体设备）
  const selectedCount = selectedGroupEntries.length + selectedIndividualDevices.length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[1200px] h-[640px] flex flex-col p-0 gap-0 rounded-[2px] overflow-hidden shadow-[0_4px_16px_rgba(30,35,43,0.14)]"
        showCloseButton={false}
      >
        {/* ===== 标题栏 56px ===== */}
        <div className="flex items-center justify-between px-4 h-[48px] shrink-0">
          <DialogTitle className="text-[16px] font-semibold text-[#2F3540] m-0 leading-none">
            选择设备
          </DialogTitle>
          <DialogDescription className="sr-only">选择设备弹窗</DialogDescription>
          <button
            className="w-6 h-6 flex items-center justify-center rounded-[2px] text-[#6F7785] hover:bg-[#EDF1F7] hover:text-[#2F3540] transition-colors"
            onClick={handleCancel}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* ===== 弹窗主体 - 两栏布局: 待选区 + 已选区，间隔4px，与弹框外边距16px ===== */}
        <div className="flex flex-1 min-h-0 gap-1 px-4">
          {/* ===== 左侧：待选区 ===== */}
          <div className="flex-1 flex flex-col border border-[#D3D7DE] rounded-[2px] overflow-hidden">
            {/* 待选标题 */}
            <div className="flex items-center px-3 h-[40px] shrink-0">
              <span className="text-[12px] font-semibold text-[#2F3540] leading-[20px]">待选</span>
            </div>

            {/* 搜索区域 - 在待选区标题下方 */}
            <div className="px-3 pb-3 shrink-0">
              {variant === 'basic' ? (
                /* 基础版：简单搜索框 */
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
              ) : (
                /* 高级版：高级搜索框 - 与高级搜索页面一致 */
                <div ref={advancedSearchRef} className="relative flex items-center">
                  {/* 搜索输入区域 - 左侧圆角 */}
                  <div
                    className={cn(
                      "relative min-h-8 bg-[#F7F8FA] border border-[#D3D7DE] rounded-l-[2px] flex-1",
                      showAdvancedPanel ? "border-[#1C6EFF]" : "hover:border-[#1C6EFF]"
                    )}
                    onClick={(e) => {
                      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                      setFilterPanelPosition({ top: rect.bottom + 4, left: rect.left });
                      // 只有输入框没有文字时才打开筛选面板
                      if (!keywordInputRef.current?.value) {
                        setShowAdvancedPanel(true);
                        setShowSearchSuggestions(false);
                      }
                      setShowOperatorDropdown(false);
                      setShowValueSelect(false);
                      setTimeout(() => keywordInputRef.current?.focus(), 0);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        // 触发搜索
                      }
                    }}
                    tabIndex={0}
                  >
                    <div className="flex flex-wrap items-center gap-1 px-2 min-h-[32px] w-full">
                      {/* 筛选条件标签 */}
                      {advancedConditions.map(condition => {
                        const tagContent = (
                          <div
                            key={condition.id}
                            className={cn(
                              "flex items-center h-6 bg-white border rounded-[2px] text-[12px] shrink-0",
                              activeConditionId === condition.id ? "border-[#1C6EFF]" : "border-[#D3D7DE]"
                            )}
                          >
                            <span className="px-2 text-[#2F3540] whitespace-nowrap">{condition.fieldLabel}:</span>
                            {/* 运算符 - 可点击 */}
                            {condition.operator && (
                              <span
                                ref={operatorRef}
                                className="text-[#1C6EFF] px-1 cursor-pointer hover:bg-[#EDF1F7] rounded-[2px] text-[12px]"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (activeConditionId === condition.id && showOperatorDropdown) {
                                    setShowOperatorDropdown(false);
                                  } else {
                                    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                    setDropdownPosition({ top: rect.bottom + 4, left: rect.left });
                                    setActiveConditionId(condition.id);
                                    setShowOperatorDropdown(true);
                                    setShowAdvancedPanel(false);
                                    setShowValueSelect(false);
                                  }
                                }}
                              >
                                {condition.operator}
                              </span>
                            )}
                            {/* 值 */}
                            {condition.step === 'done' ? (
                              <span
                                className="text-[#2F3540] px-1 cursor-pointer hover:bg-[#EDF1F7] rounded-[2px] max-w-[120px] truncate"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                  setDropdownPosition({ top: rect.bottom + 4, left: rect.left });
                                  setActiveConditionId(condition.id);
                                  if (condition.type === 'select' && condition.options) {
                                    setSelectedValue('');
                                    setShowValueSelect(true);
                                    setShowOperatorDropdown(false);
                                    setShowAdvancedPanel(false);
                                  } else {
                                    updateAdvancedCondition(condition.id, { step: 'value' });
                                    setShowOperatorDropdown(false);
                                    setShowValueSelect(false);
                                    setShowAdvancedPanel(false);
                                    setTimeout(() => keywordInputRef.current?.focus(), 0);
                                  }
                                }}
                              >
                                {condition.value}
                              </span>
                            ) : (
                              /* 输入中的值 */
                              condition.type === 'input' ? (
                                <input
                                  ref={keywordInputRef}
                                  type="text"
                                  className="w-24 px-1 bg-transparent outline-none text-[#2F3540] placeholder:text-[#A1A7B3]"
                                  value={condition.value}
                                  onChange={(e) => handleAdvancedValueChange(condition.id, e.target.value)}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      handleAdvancedValueConfirm(condition.id);
                                    }
                                  }}
                                  onBlur={() => {
                                    if (condition.value.trim()) {
                                      handleAdvancedValueConfirm(condition.id);
                                    }
                                  }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveConditionId(condition.id);
                                    setShowOperatorDropdown(false);
                                  }}
                                  placeholder="请输入"
                                  autoFocus
                                />
                              ) : (
                                <span
                                  className={cn(
                                    "cursor-pointer text-[12px] px-1",
                                    condition.value ? "text-[#2F3540]" : "text-[#A1A7B3]"
                                  )}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveConditionId(condition.id);
                                    setSelectedValue('');
                                    setShowValueSelect(true);
                                    setShowOperatorDropdown(false);
                                    setShowAdvancedPanel(false);
                                  }}
                                >
                                  {condition.value || '请选择'}
                                </span>
                              )
                            )}
                            {/* 删除按钮 */}
                            <button
                              className="flex items-center justify-center w-4 h-4 rounded-full hover:bg-[#E8EAED] transition-colors ml-1 mr-0.5 shrink-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeAdvancedCondition(condition.id);
                              }}
                            >
                              <X className="w-2.5 h-2.5 text-[#6F7785]" />
                            </button>
                          </div>
                        );
                        return tagContent;
                      })}
                      {/* 关键字输入 */}
                      <input
                        ref={keywordInputRef}
                        type="text"
                        placeholder={advancedConditions.length === 0 ? "点击选择筛选条件或直接输入搜索内容，按回车键进行检索" : ""}
                        className="h-8 px-2 text-[12px] text-[#2F3540] outline-none bg-transparent flex-1 min-w-[200px] placeholder:text-[#A1A7B3]"
                        onClick={(e) => {
                          e.stopPropagation();
                          const hasText = !!(e.currentTarget as HTMLInputElement).value;
                          if (hasText) {
                            setShowSearchSuggestions(true);
                            setShowAdvancedPanel(false);
                          } else {
                            setShowAdvancedPanel(true);
                            setShowSearchSuggestions(false);
                          }
                          setShowOperatorDropdown(false);
                          setShowValueSelect(false);
                        }}
                        onChange={(e) => {
                          setAdvancedKeyword(e.target.value);
                          const hasText = !!e.target.value;
                          if (hasText) {
                            setShowSearchSuggestions(true);
                            setShowAdvancedPanel(false);
                          } else {
                            setShowSearchSuggestions(false);
                            setShowAdvancedPanel(true);
                          }
                        }}
                        onFocus={() => {
                          const hasText = !!(keywordInputRef.current?.value);
                          if (hasText) {
                            setShowSearchSuggestions(true);
                            setShowAdvancedPanel(false);
                          } else {
                            setShowAdvancedPanel(true);
                            setShowSearchSuggestions(false);
                          }
                          setShowOperatorDropdown(false);
                        }}
                      />
                      {/* 清空按钮 */}
                      {advancedConditions.length > 0 && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            clearAdvancedConditions();
                          }}
                          className="flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#EDF1F7] shrink-0"
                          title="清空所有筛选条件"
                        >
                          <X className="w-3 h-3 text-[#6F7785]" />
                        </button>
                      )}
                    </div>

                    {/* 运算符下拉框 - 通过Portal渲染到body，避免overflow-hidden裁剪 */}
                    {showOperatorDropdown && activeConditionId && (() => {
                      const condition = advancedConditions.find(c => c.id === activeConditionId);
                      if (!condition) return null;
                      const operators = condition.type === 'select' ? ['=', '≠'] : ['=', '≠', '包含', '不包含'];
                      return createPortal(
                        <div
                          ref={operatorDropdownRef}
                          className="fixed bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-[9999] w-[130px]"
                          style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
                          onMouseDown={(e) => e.stopPropagation()}
                        >
                          {operators.map(op => (
                            <button
                              key={op}
                              className={cn(
                                "w-full px-3 py-2 text-[12px] text-left hover:bg-[#F7F9FC] transition-colors",
                                condition.operator === op ? "bg-[#F7F9FC] text-[#1C6EFF]" : "text-[#2F3540]"
                              )}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleAdvancedOperatorSelect(condition.id, op);
                              }}
                            >
                              {op}
                            </button>
                          ))}
                        </div>,
                        document.body
                      );
                    })()}

                    {/* 选择类筛选项的下拉框 - 通过Portal渲染到body */}
                    {showValueSelect && activeConditionId && (() => {
                      const condition = advancedConditions.find(c => c.id === activeConditionId);
                      if (!condition || !condition.options) return null;
                      return createPortal(
                        <div
                          ref={valueSelectRef}
                          className="fixed bg-white border border-[#E1E5EB] rounded-[2px] shadow-lg z-[9999] w-[200px]"
                          style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
                        >
                          <div className="max-h-[200px] overflow-y-auto [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-[#D3D7DE] [&::-webkit-scrollbar-thumb]:rounded-[3px] hover:[&::-webkit-scrollbar-thumb]:bg-[#A1A7B3]">
                            {condition.options.map((option) => (
                              <button
                                key={option}
                                className={cn(
                                  "w-full px-3 py-2 text-[12px] text-left hover:bg-[#F7F9FC] transition-colors",
                                  condition.value === option ? "bg-[#F7F9FC] text-[#1C6EFF]" : "text-[#2F3540]"
                                )}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAdvancedValueSelect(condition.id, option);
                                }}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        </div>,
                        document.body
                      );
                    })()}

                    {/* 关键词搜索建议 - 通过Portal渲染到body */}
                    {showSearchSuggestions && advancedKeyword && (
                      createPortal(
                        <div
                          ref={searchSuggestionsRef}
                          className="fixed bg-white border border-[#E1E5EB] rounded-[2px] shadow-[0_4px_16px_rgba(30,35,43,0.14)] z-[9999] w-[360px] max-h-[280px] overflow-y-auto"
                          style={{ top: filterPanelPosition.top, left: filterPanelPosition.left }}
                          onClick={(e) => e.stopPropagation()}
                          onMouseDown={(e) => e.stopPropagation()}
                        >
                          <div className="px-3 py-2 text-xs text-[#6F7785] border-b border-[#EDF1F7]">
                            以"{advancedKeyword}"搜索
                          </div>
                          <div className="py-1">
                            {ADVANCED_FILTER_FIELDS.filter(f => f.type === 'input').map((field) => (
                              <div
                                key={field.key}
                                className="px-3 py-1.5 text-sm text-[#2F3540] hover:bg-[#EDF1F7] cursor-pointer"
                                onClick={() => {
                                  // 选择该字段进行搜索，直接创建完成的筛选条件
                                  const newConditions = [...advancedConditions];
                                  const existIdx = newConditions.findIndex(c => c.fieldKey === field.key && c.step === 'value');
                                  if (existIdx >= 0) {
                                    newConditions[existIdx] = { ...newConditions[existIdx], value: advancedKeyword, step: 'done' };
                                  } else {
                                    newConditions.push({
                                      id: `cond_${Date.now()}_${field.key}`,
                                      fieldKey: field.key,
                                      fieldLabel: field.label,
                                      operator: '=',
                                      value: advancedKeyword,
                                      step: 'done',
                                      type: field.type || 'input',
                                    });
                                  }
                                  setAdvancedConditions(newConditions);
                                  setAdvancedKeyword('');
                                  setShowSearchSuggestions(false);
                                  if (keywordInputRef.current) keywordInputRef.current.value = '';
                                }}
                              >
                                以"{field.label}: {advancedKeyword}"搜索
                              </div>
                            ))}
                          </div>
                        </div>,
                        document.body
                      )
                    )}

                    {/* 高级筛选面板 - 通过Portal渲染到body，避免overflow-hidden裁剪 */}
                    {showAdvancedPanel && (
                      createPortal(
                        <div
                          ref={advancedPanelRef}
                          className="fixed bg-white border border-[#E1E5EB] rounded-[2px] shadow-[0_4px_16px_rgba(30,35,43,0.14)] z-[9999] w-[620px]"
                          style={{ top: filterPanelPosition.top, left: filterPanelPosition.left }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="p-4 flex gap-4">
                            {ADVANCED_FILTER_GROUPS.map((group) => (
                              <div key={group.groupLabel} className="flex-1 min-w-0">
                                <div className="text-[12px] text-[#6F7785] mb-2 font-semibold">{group.groupLabel}</div>
                                <div className="space-y-2">
                                  {group.fields.map((field) => (
                                    <button
                                      key={field.key}
                                      onClick={() => addAdvancedCondition(field)}
                                      className="w-full h-[32px] px-3 py-1 rounded-[2px] flex items-center gap-2 transition-colors text-left bg-white border border-[#D3D7DE] hover:border-[#1C6EFF]"
                                    >
                                      {field.type === 'input' ? (
                                        <img src="/input-icon.svg" alt="输入" className="w-3.5 h-3.5 shrink-0" />
                                      ) : (
                                        <img src="/select-icon.svg" alt="选择" className="w-3.5 h-3.5 shrink-0" />
                                      )}
                                      <span className="text-[12px] text-[#2F3540] truncate">{field.label}</span>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>,
                        document.body
                      )
                    )}
                  </div>

                  {/* 蓝色搜索按钮 - 右侧圆角与输入区连接 */}
                  <button
                    className="flex items-center justify-center w-8 h-8 bg-[#1C6EFF] hover:bg-[#4FA1FF] transition-colors rounded-r-[2px] shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                      // 触发搜索
                    }}
                  >
                    <Search className="w-4 h-4 text-white" />
                  </button>

                  {/* 收藏按钮 */}
                  <button
                    className="ml-2 flex items-center justify-center w-8 h-8 border border-[#D3D7DE] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors bg-white rounded-[2px] shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    title="收藏筛选条件"
                  >
                    <Star className="w-4 h-4 text-[#6F7785]" />
                  </button>

                  {/* 更多下拉按钮 */}
                  <button
                    className="ml-2 flex items-center justify-center w-8 h-8 border border-[#D3D7DE] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors bg-white rounded-[2px] shrink-0"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    title="更多选项"
                  >
                    <ChevronDown className="w-4 h-4 text-[#6F7785]" />
                  </button>
                </div>
              )}
            </div>

            {/* 左树 + 右表 内容区 */}
            <div className="flex flex-1 min-h-0 border-t border-[#E1E5EB] overflow-hidden">
              {/* 左侧分组树 180px */}
              <div className="w-[260px] shrink-0 border-r border-[#E1E5EB] flex flex-col">
                <ScrollArea className="flex-1">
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
                </ScrollArea>
              </div>

              {/* 右侧设备表格 flex-1 - SeerDesign 表格规范 */}
              <div className="flex-1 min-w-0 flex flex-col">
                {/* 可横向滚动表格区域 - 仅表头和数据行在此滚动 */}
                <div className="flex-1 min-h-0 overflow-x-auto">
                  <div style={{ minWidth: calculateMinWidth() }}>
                    {/* 表头 - SeerDesign: 高度32px, 背景#EDF1F7, 文字12px/400/#454C59 */}
                    <div className="flex items-center h-[32px] bg-[#EDF1F7] border-b border-[#E1E5EB] sticky top-0 z-10" style={{ minWidth: calculateMinWidth() }}>
                      {/* 多选框列 - 居中 40px */}
                      <div className="w-[40px] shrink-0 flex items-center justify-center relative">
                        <Checkbox
                          checked={isAllSelected}
                          onCheckedChange={toggleSelectAll}
                          className="rounded-[2px] data-[state=unchecked]:border-[#D3D7DE]"
                          {...(isSomeSelected ? { 'data-state': 'indeterminate' as const } : {})}
                        />
                        {/* 表头纵向分割线 16px高 #E1E5EB */}
                        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-[16px] bg-[#E1E5EB]" />
                      </div>
                      {currentColumns.map((col, colIdx) => (
                        <div
                          key={col.key}
                          className="shrink-0 flex items-center px-3 relative"
                          style={{ width: col.width }}
                        >
                          <span className="text-[12px] leading-[20px] text-[#454C59] font-normal truncate">{col.label}</span>
                          {colIdx < currentColumns.length - 1 && (
                            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-[16px] bg-[#E1E5EB]" />
                          )}
                        </div>
                      ))}
                      {/* 高级版：更多按钮 - 表头右侧 */}
                      {variant === 'advanced' && (
                        <div className="relative ml-auto shrink-0" ref={columnEditorRef}>
                          <button
                            className={cn(
                              'flex items-center justify-center w-[28px] h-[28px] rounded-[2px] transition-colors mr-1',
                              showColumnEditor ? 'bg-[#E8F4FF] text-[#1C6EFF]' : 'hover:bg-[#D3D7DE]/50 text-[#6F7785]'
                            )}
                            onClick={() => setShowColumnEditor(!showColumnEditor)}
                          >
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                          {/* 列编辑浮层 */}
                          {showColumnEditor && (
                            <div className="absolute right-0 top-full mt-1 bg-white border border-[#D3D7DE] rounded-[2px] shadow-[0_4px_16px_rgba(30,35,43,0.14)] z-50 w-[240px]" style={{ maxHeight: '400px' }}>
                              {/* 浮层头部 */}
                              <div className="flex items-center justify-between px-3 py-2 border-b border-[#E1E5EB]">
                                <div className="flex items-center gap-1">
                                  <MoreHorizontal className="w-3.5 h-3.5 text-[#6F7785]" />
                                  <span className="text-[12px] leading-[20px] text-[#2F3540] font-semibold">布局设置</span>
                                </div>
                              </div>
                              {/* 全部字段标题 + 重置 */}
                              <div className="flex items-center justify-between px-3 py-1.5 border-l-[3px] border-l-[#1C6EFF]">
                                <span className="text-[12px] leading-[20px] text-[#1C6EFF] font-semibold">全部字段</span>
                                <button
                                  className="text-[12px] leading-[20px] text-[#1C6EFF] hover:text-[#4FA1FF] transition-colors"
                                  onClick={resetColumnVisibility}
                                >
                                  重置
                                </button>
                              </div>
                              {/* 字段列表 */}
                              <div className="overflow-y-auto" style={{ maxHeight: '320px' }}>
                                {ADVANCED_COLUMNS.map(col => {
                                  const isVisible = advancedColumnVisibility[col.key] !== false;
                                  return (
                                    <div
                                      key={col.key}
                                      className="flex items-center gap-2 px-3 py-1.5 hover:bg-[#F7F9FC] transition-colors cursor-pointer"
                                      onClick={() => toggleColumnVisibility(col.key)}
                                    >
                                      <GripVertical className="w-3.5 h-3.5 text-[#B0B5BD] shrink-0 cursor-grab" />
                                      <Checkbox
                                        checked={isVisible}
                                        className="rounded-[2px] data-[state=unchecked]:border-[#D3D7DE]"
                                        onCheckedChange={() => toggleColumnVisibility(col.key)}
                                      />
                                      <span className={cn(
                                        'text-[12px] leading-[20px] truncate',
                                        isVisible ? 'text-[#2F3540]' : 'text-[#8F959E]'
                                      )}>
                                        {col.label}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* 表格内容 - SeerDesign: 行高40px, 文字12px/400/#2F3540, 单元格间距12px */}
                    {filteredDevices.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-12">
                        {/* 空状态插图 - 灰色设备 */}
                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="mb-3">
                          <rect x="16" y="18" width="32" height="28" rx="2" fill="#EDF1F7" stroke="#D3D7DE" strokeWidth="1.5" />
                          <rect x="24" y="46" width="16" height="3" rx="1" fill="#D3D7DE" />
                          <rect x="20" y="49" width="24" height="2" rx="1" fill="#E1E5EB" />
                          <circle cx="32" cy="32" r="6" fill="white" stroke="#D3D7DE" strokeWidth="1.5" />
                          <path d="M30 32L31.5 33.5L34 30.5" stroke="#B0B5BD" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <div className="text-[12px] leading-[20px] text-[#8F959E]">暂无设备数据</div>
                      </div>
                    ) : pagedDevices.map(device => {
                      const isChecked = effectiveSelectedDeviceIds.has(device.id);
                      const isDisabledByGroup = isDeviceDisabledByGroup(device);
                      const isBackup = device.type === '备';

                      return (
                        <div
                          key={device.id}
                          className={`flex items-center h-[40px] border-b border-[#E1E5EB] transition-colors ${
                            isDisabledByGroup ? 'opacity-40' : isChecked ? 'bg-[#E8F4FF]' : 'hover:bg-[#F7F9FC]'
                          }`}
                        >
                          {/* 多选框列 - 居中 40px */}
                          <div className="w-[40px] shrink-0 flex items-center justify-center">
                            {isDisabledByGroup ? (
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <div>
                                    <Checkbox
                                      checked={isChecked}
                                      disabled
                                      className="rounded-[2px] data-[state=unchecked]:border-[#D3D7DE]"
                                    />
                                  </div>
                                </TooltipTrigger>
                                <TooltipContent side="top" className="bg-[#2F3540] text-white text-[12px] rounded-[2px] px-2 py-1">
                                  该对象所属的父级已被选中，无需单独选择
                                </TooltipContent>
                              </Tooltip>
                            ) : (
                              <Checkbox
                                checked={isChecked}
                                onCheckedChange={() => toggleDevice(device.id)}
                                className="rounded-[2px] data-[state=unchecked]:border-[#D3D7DE]"
                              />
                            )}
                          </div>
                          {/* 动态列渲染 */}
                          {currentColumns.map((col) => {
                            if (col.key === 'name') {
                              return (
                                <div key={col.key} className="shrink-0 flex items-center gap-2 px-3" style={{ width: col.width }}>
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img src="/icon-device.svg" alt="" className="w-4 h-4 shrink-0" />
                                  {isBackup && (
                                    <span className="relative shrink-0" style={{ width: 12, height: 40 }}>
                                      <span className="absolute w-px bg-[#8F959E]" style={{ left: 0, top: 0, height: '50%' }} />
                                      <span className="absolute h-px bg-[#8F959E]" style={{ left: 0, top: '50%', width: 12 }} />
                                    </span>
                                  )}
                                  <DeviceTypeBadge type={device.type} />
                                  <span className="text-[12px] leading-[20px] text-[#2F3540] truncate">{device.name}</span>
                                </div>
                              );
                            }
                            if (col.key === 'status') {
                              return (
                                <div key={col.key} className="shrink-0 px-3" style={{ width: col.width }}>
                                  <StatusBadge status={device.status} />
                                </div>
                              );
                            }
                            if (col.key === 'groupName') {
                              return (
                                <div key={col.key} className="shrink-0 px-3 text-[12px] leading-[20px] text-[#6F7785] truncate" style={{ width: col.width }}>
                                  {device.groupName}
                                </div>
                              );
                            }
                            // 其他高级版字段
                            return (
                              <div key={col.key} className="shrink-0 px-3 text-[12px] leading-[20px] text-[#2F3540] truncate" style={{ width: col.width }}>
                                {(device as unknown as Record<string, unknown>)[col.key] as string || '-'}
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 分页器 - 在滚动区域外部，固定在底部 */}
                <div className="flex items-center justify-between px-3 h-[40px] border-t border-[#E1E5EB] shrink-0 bg-white">
                  <span className="text-[12px] leading-[20px] text-[#6F7785]">
                    共 {filteredDevices.length} 项
                  </span>
                  <div className="flex items-center gap-0.5">
                    {/* 上一页 */}
                    <button
                      className="w-6 h-6 flex items-center justify-center text-[#6F7785] hover:text-[#2F3540] disabled:text-[#D3D7DE] disabled:cursor-not-allowed rounded-[2px]"
                      disabled={safeCurrentPage <= 1}
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    {/* 页码 */}
                    {pageNumbers.map((p, idx) =>
                      p === 'ellipsis' ? (
                        <span key={`ellipsis-${idx}`} className="w-6 h-6 flex items-center justify-center text-[12px] leading-none text-[#6F7785]">...</span>
                      ) : (
                        <button
                          key={p}
                          className={`w-6 h-6 flex items-center justify-center rounded-full text-[12px] leading-none transition-colors ${
                            p === safeCurrentPage
                              ? 'bg-[#1C6EFF] text-white'
                              : 'text-[#2F3540] hover:text-[#1C6EFF] hover:border hover:border-[#1C6EFF]'
                          }`}
                          onClick={() => setCurrentPage(p)}
                        >
                          {p}
                        </button>
                      )
                    )}
                    {/* 下一页 */}
                    <button
                      className="w-6 h-6 flex items-center justify-center text-[#6F7785] hover:text-[#2F3540] disabled:text-[#D3D7DE] disabled:cursor-not-allowed rounded-[2px]"
                      disabled={safeCurrentPage >= totalPages}
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== 右侧：已选区 ===== */}
          <div className="w-[340px] shrink-0 flex flex-col border border-[#D3D7DE] rounded-[2px] overflow-hidden">
            {/* 已选标题栏 */}
            <div className="flex items-center justify-between px-3 h-[40px] shrink-0">
              <span className="text-[12px] font-semibold text-[#2F3540] leading-[20px]">
                已选(<span className="text-[#2F3540]">{selectedCount}</span>)
              </span>
              <button
                className="flex items-center gap-1 text-[#6F7785] hover:text-[#CF171D] transition-colors disabled:opacity-40"
                onClick={clearAll}
                disabled={effectiveSelectedDeviceIds.size === 0}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* 已选搜索 */}
            <div className="px-3 pb-3 shrink-0">
              <div className="relative">
                <input
                  type="text"
                  placeholder="搜索已选设备"
                  value={selectedSearchKeyword}
                  onChange={e => setSelectedSearchKeyword(e.target.value)}
                  className="w-full h-[32px] pl-3 pr-8 text-[12px] leading-[20px] bg-white border border-[#D3D7DE] rounded-[2px] focus:border-[#1C6EFF] outline-none focus:shadow-none placeholder:text-[#8F959E] transition-colors text-[#2F3540]"
                />
                <Search className="w-3 h-3 text-[#8F959E] absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* 已选列表 - 表格结构 */}
            <div className="flex-1 min-h-0 flex flex-col border-t border-[#E1E5EB]">
              {/* 表头 - 始终显示 */}
              <div className="shrink-0 flex items-center h-[32px] bg-[#EDF1F7] border-b border-[#E1E5EB] px-3">
                <span className="flex-1 min-w-0 text-[12px] leading-[20px] text-[#454C59] font-medium">设备名称</span>
                <span className="w-[80px] shrink-0 text-[12px] leading-[20px] text-[#454C59] font-medium relative">
                  所属分组
                  <span className="absolute right-full top-1/2 -translate-y-1/2 h-[16px] w-px bg-[#E1E5EB]" style={{ marginRight: '12px' }} />
                </span>
                <span className="w-[32px] shrink-0 text-[12px] leading-[20px] text-[#454C59] font-medium relative">
                  操作
                  <span className="absolute right-full top-1/2 -translate-y-1/2 h-[16px] w-px bg-[#E1E5EB]" style={{ marginRight: '12px' }} />
                </span>
              </div>
              {/* 内容区 */}
                {filteredSelectedItems.groups.length === 0 && filteredSelectedItems.devices.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center py-12">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="mb-3">
                      <rect x="12" y="16" width="40" height="36" rx="2" fill="#EDF1F7" />
                      <path d="M12 22V18C12 16.8954 12.8954 16 14 16H26L30 22H12Z" fill="#D3D7DE" />
                      <rect x="22" y="28" width="20" height="20" rx="2" fill="white" stroke="#D3D7DE" strokeWidth="1.5" />
                      <path d="M28 38L31 41L37 35" stroke="#B0B5BD" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <div className="text-[12px] leading-[20px] text-[#8F959E]">暂无已选设备</div>
                    <div className="text-[12px] leading-[20px] text-[#B0B5BD] mt-1">请在左侧勾选设备或分组</div>
                  </div>
                ) : (
                  <ScrollArea className="flex-1 min-h-0 overflow-hidden">
                    {/* 已选分组条目 */}
                    {filteredSelectedItems.groups.map(group => (
                      <div
                        key={group.id}
                        className="flex items-center h-[40px] border-b border-[#E1E5EB] px-3 hover:bg-[#F7F9FC] group transition-colors"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <div className="flex-1 min-w-0 flex items-center gap-1.5">
                          <img src="/icon-folder.svg" alt="" className="w-3.5 h-3.5 shrink-0" />
                          <span className="text-[12px] leading-[20px] text-[#2F3540] truncate">{group.name}</span>
                        </div>
                        <span className="w-[80px] shrink-0 text-[12px] leading-[20px] text-[#6F7785] truncate">{group.parentPath}</span>
                        <div className="w-[32px] shrink-0 flex items-center justify-center">
                          <button
                            className="w-4 h-4 flex items-center justify-center text-[#8F959E] hover:text-[#CF171D] transition-colors"
                            onClick={() => removeSelected(group.id, 'group')}
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                    {/* 已选个体设备条目 */}
                    {orderedSelectedDevices.map(device => {
                      const isBackup = device.type === '备';
                      return (
                        <div
                          key={device.id}
                          className="flex items-center h-[40px] border-b border-[#E1E5EB] px-3 hover:bg-[#F7F9FC] group transition-colors"
                        >
                          <div className="flex-1 min-w-0 flex items-center gap-1.5 relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/icon-device.svg" alt="" className="w-3.5 h-3.5 shrink-0" />
                            {/* 备设备：实线灰色L型连线，在设备图标右侧，连接上方和右侧 */}
                            {isBackup && (
                              <span className="relative shrink-0" style={{ width: 8, height: 40 }}>
                                <span className="absolute w-px bg-[#8F959E]" style={{ left: 0, top: 0, height: '50%' }} />
                                <span className="absolute h-px bg-[#8F959E]" style={{ left: 0, top: '50%', width: 8 }} />
                              </span>
                            )}
                            <DeviceTypeBadge type={device.type} />
                            <span className="text-[12px] leading-[20px] text-[#2F3540] truncate">{device.name}</span>
                          </div>
                          <span className="w-[80px] shrink-0 text-[12px] leading-[20px] text-[#6F7785] truncate">/{device.groupName}</span>
                          <div className="w-[32px] shrink-0 flex items-center justify-center">
                            <button
                              className="w-4 h-4 flex items-center justify-center text-[#8F959E] hover:text-[#CF171D] transition-colors"
                              onClick={() => removeSelected(device.id, 'device')}
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </ScrollArea>
                )}
            </div>
          </div>
        </div>

        {/* ===== 底栏 56px ===== */}
        <div className="flex items-center justify-between px-4 h-[56px] shrink-0">
          <button className="flex items-center gap-1.5 h-[32px] px-4 text-[14px] text-[#2F3540] border border-[#D3D7DE] rounded-[2px] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors">
            设备列表
            <ExternalLink className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-[8px]">
            <button
              className="w-[72px] h-[32px] text-[14px] rounded-[2px] bg-[#1C6EFF] text-white hover:bg-[#4FA1FF] active:bg-[#1458CC] transition-colors"
              onClick={handleConfirm}
            >
              确定
            </button>
            <button
              className="w-[72px] h-[32px] text-[14px] rounded-[2px] border border-[#D3D7DE] text-[#2F3540] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors"
              onClick={handleCancel}
            >
              取消
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ========== 体验DEMO内容组件 ==========

export function DeviceMultiSelectorDemo() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedResult, setSelectedResult] = useState<{
    deviceIds: string[];
    groupIds: string[];
  } | null>(null);

  const [modal2Open, setModal2Open] = useState(false);
  const [selectedResult2, setSelectedResult2] = useState<{
    deviceIds: string[];
    groupIds: string[];
  } | null>(null);

  const handleConfirm = useCallback((result: { deviceIds: string[]; groupIds: string[] }) => {
    setSelectedResult(result);
  }, []);

  const handleConfirm2 = useCallback((result: { deviceIds: string[]; groupIds: string[] }) => {
    setSelectedResult2(result);
  }, []);

  // 构建显示文本
  const getDisplayText = useCallback(() => {
    if (!selectedResult) return '';
    const { deviceIds, groupIds } = selectedResult;
    const items: string[] = [];

    // 先添加分组名
    groupIds.forEach(gid => {
      if (gid === 'root') return;
      const group = findTreeNode(GROUP_TREE, gid);
      if (group) items.push(group.name);
    });

    // 再添加设备名（不展示所属分组）
    deviceIds.forEach(did => {
      const device = DEVICES.find(d => d.id === did);
      if (device) items.push(device.name);
    });

    if (items.length === 0) return '';
    if (items.length <= 3) return items.join(', ');
    return `${items.slice(0, 3).join(', ')}...等${items.length}项`;
  }, [selectedResult]);

  const getDisplayText2 = useCallback(() => {
    if (!selectedResult2) return '';
    const { deviceIds, groupIds } = selectedResult2;
    const items: string[] = [];

    // 先添加分组名
    groupIds.forEach(gid => {
      if (gid === 'root') return;
      const group = findTreeNode(GROUP_TREE, gid);
      if (group) items.push(group.name);
    });

    // 再添加设备名（不展示所属分组）
    deviceIds.forEach(did => {
      const device = DEVICES.find(d => d.id === did);
      if (device) items.push(device.name);
    });

    if (items.length === 0) return '';
    if (items.length <= 3) return items.join(', ');
    return `${items.slice(0, 3).join(', ')}...等${items.length}项`;
  }, [selectedResult2]);

  return (
    <div>
      {/* 第一份：设备多选-基础版 */}
      <div className="mb-8">
        {/* 标题与描述 */}
        <div className="mb-4">
          <h3 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold">设备多选-基础版</h3>
          <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">通用的设备多选组件样式，适用于大部分场景。</p>
          {/* 体验Tips */}
          <div className="mt-3 bg-[#F7F9FC] rounded-[2px] px-3 py-2">
            <span className="text-[12px] leading-[20px] text-[#2F3540] font-semibold">体验Tips：</span>
            <div className="mt-1 space-y-0.5">
              <p className="text-[12px] leading-[20px] text-[#6F7785]">1.直接勾选对象：在表格中勾选设备，在左树勾选设备分组；</p>
              <p className="text-[12px] leading-[20px] text-[#6F7785]">2.搜索后勾选：输入设备/分组名称后，勾选对象；</p>
              <p className="text-[12px] leading-[20px] text-[#6F7785]">3.勾选主备关系设备：勾选任一具有主备关系的设备，关联设备会一并勾选，搜索时关联设备也会展示。</p>
            </div>
          </div>
        </div>

        {/* DEMO 外框 */}
        <div className="border-[10px] border-[#EDF1F7] rounded-[4px] p-6 bg-white">
          {/* 选择器：标签 + 外框 水平排列 */}
          <div className="flex items-center gap-4 w-[400px]">
            <span className="text-[12px] leading-[20px] text-[#6F7785] flex-shrink-0">设备</span>
            <div
              className="flex items-center justify-between h-[32px] px-3 border border-[#D3D7DE] rounded-[2px] bg-white cursor-pointer hover:border-[#1C6EFF] transition-colors group flex-1 min-w-0"
              onClick={() => setModalOpen(true)}
            >
              {selectedResult && (selectedResult.deviceIds.length > 0 || selectedResult.groupIds.filter(id => id !== 'root').length > 0) ? (
                <span className="text-[12px] leading-[20px] text-[#2F3540] truncate flex-1 min-w-0">
                  {getDisplayText()}
                </span>
              ) : (
                <span className="text-[12px] leading-[20px] text-[#B0B5BD]">请选择</span>
              )}
              <List className="w-4 h-4 text-[#6F7785] group-hover:text-[#1C6EFF] transition-colors flex-shrink-0 ml-2" />
            </div>
          </div>
        </div>
        {/* 应用组件DEMO 卡片 */}
        <div className="mt-4 bg-[#F7F9FC] rounded-[2px] p-4">
          <h4 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold">应用组件DEMO</h4>
          <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">使用以下技能/代码块，在AI工具中快速实现该组件。</p>

          <div className="mt-3 space-y-3">
            {/* 1. Skill技能 */}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[12px] leading-[20px] text-[#2F3540] font-semibold">1.Skill技能</span>
              </div>
              <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
                将Skill技能文件发给AI后，告诉AI"在 xxx 位置，应用设备多选skill，制作该配置项。"
              </p>
              <div className="mt-2">
                <span className="text-[12px] leading-[20px] text-[#6F7785]">Skill文件：</span>
                <a
                  href="/device-multi-selector-basic.md"
                  download="device-multi-selector-basic.md"
                  className="inline-flex items-center gap-1.5 ml-1 h-[28px] px-3 border border-[#D3D7DE] rounded-[2px] bg-white text-[12px] text-[#2F3540] hover:border-[#1C6EFF] hover:text-[#1C6EFF] transition-colors cursor-pointer no-underline"
                >
                  <Download className="w-3.5 h-3.5" />
                  设备多选
                </a>
              </div>
            </div>

            {/* 2. 代码块 */}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[12px] leading-[20px] text-[#2F3540] font-semibold">2.代码块</span>
              </div>
              <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">
                将以下代码复制后，告诉AI"在 xxx 位置，应用以下设备多选的代码块，制作该配置项。"
              </p>
              <div className="mt-2">
                <span className="text-[12px] leading-[20px] text-[#6F7785]">代码块：</span>
                <div className="mt-1 h-[300px] bg-[#1E232B] rounded-[2px] border border-[#2A303A] p-3 overflow-auto">
                  <pre className="text-[12px] leading-[20px] text-[#8F959E] font-mono">
                    <code>{''}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 第二份：设备多选-高级版 */}
      <div>
        {/* 标题与描述 */}
        <div className="mb-4">
          <h3 className="text-[14px] leading-[22px] text-[#2F3540] font-semibold">设备多选-高级版</h3>
          <p className="text-[12px] leading-[20px] text-[#6F7785] mt-1">若选择设备需要其他字段，以及更为复杂的筛选需求，这里提供高级版的设备选择组件，以"SMG-配置下发"模块的通用需求为例：</p>
          {/* 体验Tips */}
          <div className="mt-3 bg-[#F7F9FC] rounded-[2px] px-3 py-2">
            <span className="text-[12px] leading-[20px] text-[#2F3540] font-semibold">体验Tips：</span>
            <div className="mt-1 space-y-0.5">
              <p className="text-[12px] leading-[20px] text-[#6F7785]">1.直接勾选对象：在表格中勾选设备，在左树勾选设备分组；</p>
              <p className="text-[12px] leading-[20px] text-[#6F7785]">2.搜索后勾选：输入设备/分组名称后，勾选对象；</p>
              <p className="text-[12px] leading-[20px] text-[#6F7785]">3.勾选主备关系设备：勾选任一具有主备关系的设备，关联设备会一并勾选，搜索时关联设备也会展示。</p>
            </div>
          </div>
        </div>

        {/* DEMO 外框 */}
        <div className="border-[10px] border-[#EDF1F7] rounded-[4px] p-6 bg-white">
          {/* 选择器：标签 + 外框 水平排列 */}
          <div className="flex items-center gap-4 w-[400px]">
            <span className="text-[12px] leading-[20px] text-[#6F7785] flex-shrink-0">设备</span>
            <div
              className="flex items-center justify-between h-[32px] px-3 border border-[#D3D7DE] rounded-[2px] bg-white cursor-pointer hover:border-[#1C6EFF] transition-colors group flex-1 min-w-0"
              onClick={() => setModal2Open(true)}
            >
              {selectedResult2 && (selectedResult2.deviceIds.length > 0 || selectedResult2.groupIds.filter(id => id !== 'root').length > 0) ? (
                <span className="text-[12px] leading-[20px] text-[#2F3540] truncate flex-1 min-w-0">
                  {getDisplayText2()}
                </span>
              ) : (
                <span className="text-[12px] leading-[20px] text-[#B0B5BD]">请选择</span>
              )}
              <List className="w-4 h-4 text-[#6F7785] group-hover:text-[#1C6EFF] transition-colors flex-shrink-0 ml-2" />
            </div>
          </div>
        </div>
      </div>

      <DeviceMultiSelectorModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onConfirm={handleConfirm}
      />
      <DeviceMultiSelectorModal
        open={modal2Open}
        onOpenChange={setModal2Open}
        onConfirm={handleConfirm2}
        variant="advanced"
      />
    </div>
  );
}
