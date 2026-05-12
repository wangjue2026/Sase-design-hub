'use client';

import { useState, useCallback, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import {
  Search,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  X,
  Trash2,
  FolderOpen,
  Folder,
  Plus,
  Monitor,
  ExternalLink,
  HelpCircle,
} from 'lucide-react';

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
  status: 'online' | 'offline' | 'pending';
  masterId?: string;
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

const DEVICES: DeviceItem[] = [
  { id: 'dev1', name: 'unc-device-1', type: '主', group: 'uncategorized', groupName: '未分类', status: 'online' },
  { id: 'dev2', name: 'sh-device-2', type: null, group: 'shanghai', groupName: '上海', status: 'offline' },
  { id: 'dev3', name: 'gz-device-3', type: null, group: 'guangzhou', groupName: '广州办事处', status: 'online' },
  { id: 'dev4', name: 'sz-device-4', type: '主', group: 'shenzhen', groupName: '深圳办事处', status: 'online' },
  { id: 'dev5', name: 'sz-device-5', type: '备', group: 'shenzhen', groupName: '深圳办事处', status: 'online', masterId: 'dev4' },
  { id: 'dev6', name: 'dg-device-6', type: null, group: 'dongguan', groupName: '东莞办事处', status: 'pending' },
  { id: 'dev7', name: 'gx-device-7', type: null, group: 'guangxi', groupName: '广西', status: 'online' },
  { id: 'dev8', name: 'unc-device-8', type: null, group: 'uncategorized', groupName: '未分类', status: 'offline' },
  { id: 'dev9', name: 'gz-device-9', type: '主', group: 'guangzhou', groupName: '广州办事处', status: 'online' },
  { id: 'dev10', name: 'sh-device-10', type: null, group: 'shanghai', groupName: '上海', status: 'online' },
  { id: 'dev11', name: 'gd-device-11', type: null, group: 'guangdong', groupName: '广东', status: 'offline' },
  { id: 'dev12', name: 'gx-device-12', type: null, group: 'guangxi', groupName: '广西', status: 'pending' },
];

// 主备联动映射
const MASTER_BACKUP_MAP: Record<string, string> = {
  dev4: 'dev5',
  dev5: 'dev4',
};

// 分组包含的设备ID
const GROUP_DEVICES: Record<string, string[]> = {
  uncategorized: ['dev1', 'dev8'],
  shanghai: ['dev2', 'dev10'],
  guangzhou: ['dev3', 'dev9'],
  shenzhen: ['dev4', 'dev5'],
  dongguan: ['dev6'],
  guangxi: ['dev7', 'dev12'],
  guangdong: ['dev11'],
};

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

// 获取组的所有祖先分组ID（不含root）
function getAncestorGroupIds(groupId: string): string[] {
  const ancestors: string[] = [];
  function find(nodes: TreeNode[], target: string, path: string[]): boolean {
    for (const node of nodes) {
      if (node.id === target) {
        ancestors.push(...path.filter(id => id !== 'root'));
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

// ========== 状态标签组件 ==========

function StatusBadge({ status }: { status: DeviceItem['status'] }) {
  const config = {
    online: { dotColor: 'bg-[#52C41A]', text: '在线', textColor: 'text-[#52C41A]' },
    offline: { dotColor: 'bg-[#999999]', text: '离线', textColor: 'text-[#999999]' },
    pending: { dotColor: 'bg-[#FAAD14]', text: '待接入', textColor: 'text-[#FAAD14]' },
  };
  const c = config[status];
  return (
    <div className="flex items-center gap-1">
      <span className={`w-1.5 h-1.5 rounded-full ${c.dotColor} shrink-0`} />
      <span className={`text-[14px] leading-[22px] ${c.textColor}`}>{c.text}</span>
    </div>
  );
}

function DeviceTypeBadge({ type }: { type: DeviceItem['type'] }) {
  if (!type) return null;
  const isMaster = type === '主';
  return (
    <span
      className={`inline-flex items-center justify-center px-1 h-[18px] text-[12px] leading-[18px] font-medium rounded-[4px] shrink-0 ${
        isMaster ? 'bg-[#1890FF] text-white' : 'bg-[#52C41A] text-white'
      }`}
    >
      {type}
    </span>
  );
}

// ========== 树节点组件 ==========

function TreeNodeItem({
  node,
  depth,
  effectiveSelectedDeviceIds,
  selectedGroups,
  disabledGroups,
  expandedNodes,
  onToggleExpand,
  onToggleGroup,
}: {
  node: TreeNode;
  depth: number;
  effectiveSelectedDeviceIds: Set<string>;
  selectedGroups: Set<string>;
  disabledGroups: Set<string>;
  expandedNodes: Set<string>;
  onToggleExpand: (id: string) => void;
  onToggleGroup: (id: string) => void;
}) {
  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = expandedNodes.has(node.id);
  const isDisabled = disabledGroups.has(node.id);
  const isRoot = node.id === 'root';

  // 分组选中状态
  const isGroupChecked = isRoot ? false : selectedGroups.has(node.id);
  // 半选
  const groupDeviceIds = getAllDevicesInGroup(node.id);
  const effectiveSelectedInGroup = groupDeviceIds.filter(id => effectiveSelectedDeviceIds.has(id)).length;
  const isIndeterminate = isRoot ? false : !isGroupChecked && effectiveSelectedInGroup > 0 && effectiveSelectedInGroup < groupDeviceIds.length;

  // 高亮
  const isHighlighted = selectedGroups.has(node.id);

  return (
    <div>
      <div
        className={`flex items-center gap-1 h-[40px] pr-3 cursor-pointer transition-colors ${
          isHighlighted ? 'bg-[#F0F5FF]' : 'hover:bg-[#F5F5F5]'
        } ${isDisabled ? 'opacity-40 pointer-events-none' : ''}`}
        style={{ paddingLeft: `${depth * 24 + 12}px` }}
        onClick={() => {
          if (hasChildren) {
            onToggleExpand(node.id);
          }
          if (!isRoot && !isDisabled) {
            onToggleGroup(node.id);
          }
        }}
      >
        {/* 展开箭头 */}
        {hasChildren ? (
          <button
            className="w-4 h-4 flex items-center justify-center shrink-0"
            onClick={e => {
              e.stopPropagation();
              onToggleExpand(node.id);
            }}
          >
            {isExpanded ? (
              <ChevronDown className="w-3 h-3 text-[#999999]" />
            ) : (
              <ChevronRight className="w-3 h-3 text-[#999999]" />
            )}
          </button>
        ) : (
          <span className="w-4 shrink-0" />
        )}

        {/* Checkbox（非根节点） */}
        {!isRoot && (
          isDisabled ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <div>
                  <Checkbox
                    checked={false}
                    disabled
                    className="rounded-[2px] data-[state=unchecked]:border-[#CCCCCC]"
                  />
                </div>
              </TooltipTrigger>
              <TooltipContent side="right" className="bg-[#333333] text-white text-[12px] rounded-[4px] px-2 py-1">
                该对象所属的父级已被选中，无需单独选择
              </TooltipContent>
            </Tooltip>
          ) : (
            <Checkbox
              checked={isGroupChecked}
              onCheckedChange={() => onToggleGroup(node.id)}
              className="rounded-[2px] data-[state=unchecked]:border-[#CCCCCC] shrink-0"
              {...(isIndeterminate ? { 'data-state': 'indeterminate' as const } : {})}
              onClick={e => e.stopPropagation()}
            />
          )
        )}

        {/* 文件夹图标 */}
        {hasChildren && isExpanded ? (
          <FolderOpen className="w-4 h-4 text-[#FAAD14] shrink-0" />
        ) : (
          <Folder className="w-4 h-4 text-[#FAAD14] shrink-0" />
        )}

        <span className={`text-[14px] leading-[22px] truncate ${isHighlighted ? 'text-[#1890FF] font-medium' : 'text-[#333333]'}`}>
          {node.name}
        </span>
      </div>

      {/* 子节点 */}
      {hasChildren && isExpanded && (
        <div>
          {node.children!.map(child => (
            <TreeNodeItem
              key={child.id}
              node={child}
              depth={depth + 1}
              effectiveSelectedDeviceIds={effectiveSelectedDeviceIds}
              selectedGroups={selectedGroups}
              disabledGroups={disabledGroups}
              expandedNodes={expandedNodes}
              onToggleExpand={onToggleExpand}
              onToggleGroup={onToggleGroup}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ========== 设备多选弹窗组件 ==========

interface DeviceMultiSelectorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (selectedIds: string[]) => void;
}

export function DeviceMultiSelectorModal({
  open,
  onOpenChange,
  onConfirm,
}: DeviceMultiSelectorModalProps) {
  // 已选设备（仅个体选中的，不含通过分组选中的）
  const [selectedDevices, setSelectedDevices] = useState<Set<string>>(new Set());
  // 已选分组
  const [selectedGroups, setSelectedGroups] = useState<Set<string>>(new Set());
  // 禁用的分组（父级被选中时子组禁用）
  const [disabledGroups, setDisabledGroups] = useState<Set<string>>(new Set());
  // 展开的树节点
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['root', 'guangdong']));
  // 搜索关键字
  const [searchKeyword, setSearchKeyword] = useState('');
  // 已选区搜索
  const [selectedSearchKeyword, setSelectedSearchKeyword] = useState('');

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

  // 过滤设备
  const filteredDevices = useMemo(() => {
    if (!searchKeyword.trim()) return DEVICES;
    const kw = searchKeyword.toLowerCase();
    return DEVICES.filter(
      d => d.name.toLowerCase().includes(kw) || d.groupName.toLowerCase().includes(kw)
    );
  }, [searchKeyword]);

  // 过滤已选设备（个体选中且不在已选分组下的设备）
  const selectedIndividualDevices = useMemo(() => {
    return DEVICES.filter(d => selectedDevices.has(d.id) && !isDeviceDisabledByGroup(d));
  }, [selectedDevices, isDeviceDisabledByGroup]);

  // 已选分组条目
  const selectedGroupEntries = useMemo(() => {
    return Array.from(selectedGroups)
      .map(gid => {
        const node = findTreeNode(GROUP_TREE, gid);
        return { id: gid, name: node?.name || gid };
      })
      .filter(g => g.name !== '/');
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
    onConfirm(Array.from(effectiveSelectedDeviceIds));
    onOpenChange(false);
  }, [effectiveSelectedDeviceIds, onConfirm, onOpenChange]);

  // 取消
  const handleCancel = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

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
        className="sm:max-w-[960px] h-[600px] flex flex-col p-0 gap-0 rounded-[8px] overflow-hidden"
        showCloseButton={false}
      >
        {/* 标题栏 - 48px */}
        <div className="flex items-center justify-between px-5 h-12 border-b border-[#E5E5E5] shrink-0">
          <DialogTitle className="text-[16px] font-semibold text-[#333333] m-0 leading-none">
            选择设备
          </DialogTitle>
          <DialogDescription className="sr-only">选择设备弹窗</DialogDescription>
          <button
            className="w-7 h-7 flex items-center justify-center rounded-[4px] text-[#999999] hover:bg-[#F5F5F5] hover:text-[#666666] transition-colors"
            onClick={handleCancel}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 搜索框 - 横跨弹窗顶部，36px高度 */}
        <div className="px-4 py-2 border-b border-[#E5E5E5] shrink-0">
          <div className="relative">
            <Search className="w-4 h-4 text-[#999999] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="搜索设备名称/分组"
              value={searchKeyword}
              onChange={e => setSearchKeyword(e.target.value)}
              className="w-full h-[36px] pl-9 pr-3 text-[14px] bg-[#F5F5F5] border border-[#E5E5E5] rounded-[4px] focus:border-[#1890FF] focus:ring-1 focus:ring-[#1890FF]/20 outline-none placeholder:text-[#999999] transition-colors text-[#333333]"
            />
          </div>
        </div>

        {/* 弹窗主体 - 三栏布局: 25% | 50% | 25% */}
        <div className="flex flex-1 min-h-0">
          {/* 左侧分组树 - 25% */}
          <div className="w-[25%] shrink-0 border-r border-[#E5E5E5] flex flex-col">
            <ScrollArea className="flex-1">
              <div className="py-1">
                {GROUP_TREE.map(node => (
                  <TreeNodeItem
                    key={node.id}
                    node={node}
                    depth={0}
                    effectiveSelectedDeviceIds={effectiveSelectedDeviceIds}
                    selectedGroups={selectedGroups}
                    disabledGroups={disabledGroups}
                    expandedNodes={expandedNodes}
                    onToggleExpand={toggleExpand}
                    onToggleGroup={toggleGroup}
                  />
                ))}
              </div>
            </ScrollArea>
            {/* 底部"设备列表"入口 */}
            <div className="border-t border-[#E5E5E5] shrink-0">
              <button className="flex items-center gap-2 w-full h-[40px] px-3 text-[14px] text-[#666666] hover:bg-[#F5F5F5] hover:text-[#1890FF] transition-colors">
                <Monitor className="w-4 h-4" />
                <span className="flex-1 text-left">设备列表</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* 中间设备表格 - 50% */}
          <div className="w-[50%] shrink-0 flex flex-col min-w-0 border-r border-[#E5E5E5]">
            {/* 表头 - 40px */}
            <div className="flex items-center h-[40px] px-3 bg-[#F5F5F5] text-[14px] text-[#666666] font-medium border-b border-[#E5E5E5] shrink-0">
              <div className="w-10 shrink-0 flex items-center justify-center">
                <Checkbox
                  checked={isAllSelected}
                  onCheckedChange={toggleSelectAll}
                  className="rounded-[2px] data-[state=unchecked]:border-[#CCCCCC]"
                  {...(isSomeSelected ? { 'data-state': 'indeterminate' as const } : {})}
                />
              </div>
              <div className="flex-1 min-w-0">设备名称</div>
              <div className="w-[90px] shrink-0">接入状态</div>
              <div className="w-[80px] shrink-0">所属分组</div>
            </div>

            {/* 表格内容 - 行高48px */}
            <ScrollArea className="flex-1">
              {filteredDevices.map(device => {
                const isChecked = effectiveSelectedDeviceIds.has(device.id);
                const isDisabledByGroup = isDeviceDisabledByGroup(device);
                const isBackup = device.type === '备';
                return (
                  <div
                    key={device.id}
                    className={`flex items-center h-[48px] px-3 border-b border-[#F0F0F0] transition-colors ${
                      isChecked && !isDisabledByGroup ? 'bg-[#F0F5FF]' : 'hover:bg-[#FAFAFA]'
                    } ${isDisabledByGroup ? 'opacity-40' : ''} ${isBackup ? 'pl-10' : ''}`}
                  >
                    <div className="w-10 shrink-0 flex items-center justify-center">
                      {isDisabledByGroup ? (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div>
                              <Checkbox
                                checked={isChecked}
                                disabled
                                className="rounded-[2px] data-[state=unchecked]:border-[#CCCCCC]"
                              />
                            </div>
                          </TooltipTrigger>
                          <TooltipContent side="top" className="bg-[#333333] text-white text-[12px] rounded-[4px] px-2 py-1">
                            该对象所属的父级已被选中，无需单独选择
                          </TooltipContent>
                        </Tooltip>
                      ) : (
                        <Checkbox
                          checked={isChecked}
                          onCheckedChange={() => toggleDevice(device.id)}
                          className="rounded-[2px] data-[state=unchecked]:border-[#CCCCCC]"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex items-center gap-2">
                      <Monitor className="w-4 h-4 text-[#999999] shrink-0" />
                      <DeviceTypeBadge type={device.type} />
                      <span className="text-[14px] text-[#333333] truncate">{device.name}</span>
                    </div>
                    <div className="w-[90px] shrink-0">
                      <StatusBadge status={device.status} />
                    </div>
                    <div className="w-[80px] shrink-0 text-[14px] text-[#666666] truncate">
                      {device.groupName}
                    </div>
                  </div>
                );
              })}
            </ScrollArea>

            {/* 表格底部分页 */}
            <div className="flex items-center justify-between px-3 h-[40px] border-t border-[#E5E5E5] shrink-0 bg-white">
              <span className="text-[14px] text-[#666666]">
                已选 <span className="text-[#1890FF] font-medium">{effectiveSelectedDeviceIds.size}</span> 项
                <span className="mx-1.5 text-[#CCCCCC]">·</span>
                共 {filteredDevices.length} 条
              </span>
              <div className="flex items-center gap-1">
                <button className="w-7 h-7 flex items-center justify-center rounded-[4px] text-[#999999] hover:bg-[#F5F5F5] disabled:opacity-40" disabled>
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button className="w-7 h-7 flex items-center justify-center rounded-[4px] bg-[#1890FF] text-white text-[12px] font-medium">1</button>
                <button className="w-7 h-7 flex items-center justify-center rounded-[4px] text-[#666666] hover:bg-[#F5F5F5] text-[12px]" disabled={filteredDevices.length <= 10}>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 右侧已选区 - 25% */}
          <div className="w-[25%] shrink-0 flex flex-col">
            {/* 已选标题 - 48px */}
            <div className="flex items-center justify-between px-4 h-12 border-b border-[#E5E5E5] shrink-0">
              <span className="text-[16px] font-semibold text-[#333333] leading-none">
                已选(<span className="text-[#1890FF]">{selectedCount}</span>)
              </span>
              <button
                className="flex items-center gap-1 text-[14px] text-[#999999] hover:text-[#CF171D] transition-colors disabled:opacity-40"
                onClick={clearAll}
                disabled={effectiveSelectedDeviceIds.size === 0}
              >
                <Trash2 className="w-3.5 h-3.5" />
                清空
              </button>
            </div>

            {/* 已选搜索 */}
            <div className="px-3 py-2 border-b border-[#E5E5E5] shrink-0">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#999999] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="搜索已选设备"
                  value={selectedSearchKeyword}
                  onChange={e => setSelectedSearchKeyword(e.target.value)}
                  className="w-full h-[32px] pl-8 pr-3 text-[14px] bg-[#F5F5F5] border border-[#E5E5E5] rounded-[4px] focus:border-[#1890FF] outline-none placeholder:text-[#999999] transition-colors text-[#333333]"
                />
              </div>
            </div>

            {/* 已选列表 */}
            <ScrollArea className="flex-1">
              <div className="py-1">
                {effectiveSelectedDeviceIds.size === 0 && (
                  <div className="py-16 text-center text-[14px] text-[#CCCCCC]">
                    暂无已选设备
                  </div>
                )}
                {/* 已选分组条目 */}
                {filteredSelectedItems.groups.map(group => (
                  <div
                    key={group.id}
                    className="flex items-center gap-2 px-3 h-[40px] hover:bg-[#F5F5F5] group transition-colors"
                  >
                    <Folder className="w-4 h-4 text-[#FAAD14] shrink-0" />
                    <span className="flex-1 min-w-0 text-[14px] text-[#1890FF] font-medium truncate">{group.name}</span>
                    <span className="text-[14px] text-[#CCCCCC] shrink-0">-</span>
                    <button
                      className="w-5 h-5 flex items-center justify-center text-[#CCCCCC] hover:text-[#CF171D] opacity-0 group-hover:opacity-100 transition-all shrink-0"
                      onClick={() => removeSelected(group.id, 'group')}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
                {/* 已选个体设备条目 */}
                {orderedSelectedDevices.map(device => {
                  const isBackup = device.type === '备';
                  return (
                    <div
                      key={device.id}
                      className={`flex items-center gap-2 px-3 h-[40px] hover:bg-[#F5F5F5] group transition-colors ${
                        isBackup ? 'pl-7' : ''
                      }`}
                    >
                      {/* 备设备缩进连接线 */}
                      {isBackup && (
                        <div className="w-3 shrink-0 flex flex-col items-center">
                          <div className="w-px h-[10px] bg-[#D9D9D9]" />
                          <div className="w-2 h-px bg-[#D9D9D9]" />
                        </div>
                      )}
                      <Monitor className="w-4 h-4 text-[#999999] shrink-0" />
                      <div className="flex-1 min-w-0 flex items-center gap-1.5">
                        <DeviceTypeBadge type={device.type} />
                        <span className="text-[14px] text-[#333333] truncate">{device.name}</span>
                      </div>
                      <span className="text-[14px] text-[#666666] shrink-0 truncate max-w-[60px]">/{device.groupName}</span>
                      <button
                        className="w-5 h-5 flex items-center justify-center text-[#CCCCCC] hover:text-[#CF171D] opacity-0 group-hover:opacity-100 transition-all shrink-0"
                        onClick={() => removeSelected(device.id, 'device')}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        </div>

        {/* 弹窗底栏 - 48px */}
        <div className="flex items-center justify-between px-5 h-12 border-t border-[#E5E5E5] shrink-0">
          <button className="flex items-center gap-1 text-[14px] text-[#666666] hover:text-[#1890FF] transition-colors">
            <HelpCircle className="w-3.5 h-3.5" />
            设备列表
            <ExternalLink className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-3">
            <button
              className="px-4 h-[36px] text-[14px] rounded-[4px] border border-[#CCCCCC] text-[#333333] hover:border-[#1890FF] hover:text-[#1890FF] transition-colors"
              onClick={handleCancel}
            >
              取消
            </button>
            <button
              className="px-4 h-[36px] text-[14px] rounded-[4px] bg-[#1890FF] text-white hover:bg-[#0E7FD9] transition-colors"
              onClick={handleConfirm}
            >
              确定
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
  const [selectedResult, setSelectedResult] = useState<string[] | null>(null);

  const handleConfirm = useCallback((selectedIds: string[]) => {
    setSelectedResult(selectedIds);
  }, []);

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-[16px] font-semibold text-[#333333] mb-2">设备多选（基础版）</h2>
        <p className="text-[14px] text-[#666666] mb-4">
          点击下方按钮打开设备选择弹窗，支持按分组批量选择设备、主备设备联动选择。
        </p>
      </div>

      <button
        className="inline-flex items-center gap-2 px-4 py-2 bg-[#1890FF] text-white text-[14px] rounded-[4px] hover:bg-[#0E7FD9] transition-colors"
        onClick={() => setModalOpen(true)}
      >
        <Plus className="w-4 h-4" />
        选择设备
      </button>

      {/* 已选结果展示 */}
      {selectedResult && selectedResult.length > 0 && (
        <div className="mt-4">
          <div className="text-[14px] text-[#666666] mb-2">已选择的设备：</div>
          <div className="flex flex-wrap gap-2">
            {selectedResult.map(id => {
              const device = DEVICES.find(d => d.id === id);
              if (!device) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F0F5FF] text-[#1890FF] text-[14px] rounded-[4px]"
                >
                  {device.type && <DeviceTypeBadge type={device.type} />}
                  {device.name}
                  <span className="text-[#999999]">({device.groupName})</span>
                </span>
              );
            })}
          </div>
        </div>
      )}

      <DeviceMultiSelectorModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
