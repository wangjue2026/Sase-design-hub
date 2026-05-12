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
  X,
  Trash2,
  FolderOpen,
  Folder,
  Plus,
  Monitor,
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
  masterId?: string; // 备设备关联的主设备ID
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

// 广东的子组
const GUANGDONG_SUB_GROUPS = ['guangzhou', 'shenzhen', 'dongguan'];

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

// ========== 状态标签组件 ==========

function StatusBadge({ status }: { status: DeviceItem['status'] }) {
  const config = {
    online: { dotColor: 'bg-[#12A679]', text: '在线', textColor: 'text-[#12A679]' },
    offline: { dotColor: 'bg-[#6F7785]', text: '离线', textColor: 'text-[#6F7785]' },
    pending: { dotColor: 'bg-[#FDAA1D]', text: '待接入', textColor: 'text-[#FDAA1D]' },
  };
  const c = config[status];
  return (
    <div className="flex items-center gap-1.5">
      <span className={`w-1.5 h-1.5 rounded-full ${c.dotColor} shrink-0`} />
      <span className={`text-xs ${c.textColor}`}>{c.text}</span>
    </div>
  );
}

function DeviceTypeBadge({ type }: { type: DeviceItem['type'] }) {
  if (!type) return null;
  const isMaster = type === '主';
  return (
    <span
      className={`inline-flex items-center justify-center w-5 h-5 text-[10px] font-medium rounded-[2px] shrink-0 ${
        isMaster ? 'bg-[#1C6EFF] text-white' : 'bg-[#FDAA1D] text-white'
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
  selectedDevices,
  selectedGroups,
  disabledGroups,
  expandedNodes,
  onToggleExpand,
  onToggleGroup,
}: {
  node: TreeNode;
  depth: number;
  selectedDevices: Set<string>;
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

  // 计算分组选中状态
  const groupDeviceIds = getAllDevicesInGroup(node.id);
  const selectedInGroup = groupDeviceIds.filter(id => selectedDevices.has(id)).length;
  const allSelected = groupDeviceIds.length > 0 && selectedInGroup === groupDeviceIds.length;
  const someSelected = selectedInGroup > 0 && !allSelected;

  const isGroupChecked = isRoot ? false : allSelected;
  const isIndeterminate = isRoot ? false : someSelected;

  // 判断当前分组是否被点击高亮（用于背景色）
  const isHighlighted = selectedGroups.has(node.id);

  return (
    <div>
      <div
        className={`flex items-center gap-1.5 py-1.5 pr-2 cursor-pointer transition-colors ${
          isHighlighted ? 'bg-[#E8F4FF]' : 'hover:bg-[#F7F9FC]'
        } ${isDisabled ? 'opacity-50 pointer-events-none' : ''}`}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={() => {
          if (hasChildren) {
            onToggleExpand(node.id);
          }
          if (!isRoot) {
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
              <ChevronDown className="w-3 h-3 text-[#6F7785]" />
            ) : (
              <ChevronRight className="w-3 h-3 text-[#6F7785]" />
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
                    className="rounded-[2px] data-[state=unchecked]:border-[#D3D7DE]"
                  />
                </div>
              </TooltipTrigger>
              <TooltipContent side="right" className="bg-[#2F3540] text-white text-xs rounded-[2px] px-2 py-1">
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
          )
        )}

        {/* 文件夹图标 */}
        {hasChildren && isExpanded ? (
          <FolderOpen className="w-3.5 h-3.5 text-[#FDAA1D] shrink-0" />
        ) : (
          <Folder className="w-3.5 h-3.5 text-[#FDAA1D] shrink-0" />
        )}

        <span className={`text-sm truncate ${isHighlighted ? 'text-[#1C6EFF] font-medium' : 'text-[#2F3540]'}`}>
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
              selectedDevices={selectedDevices}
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
  // 已选设备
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

  // 过滤设备
  const filteredDevices = useMemo(() => {
    if (!searchKeyword.trim()) return DEVICES;
    const kw = searchKeyword.toLowerCase();
    return DEVICES.filter(
      d => d.name.toLowerCase().includes(kw) || d.groupName.toLowerCase().includes(kw)
    );
  }, [searchKeyword]);

  // 过滤已选设备
  const filteredSelectedDevices = useMemo(() => {
    const selected = DEVICES.filter(d => selectedDevices.has(d.id));
    if (!selectedSearchKeyword.trim()) return selected;
    const kw = selectedSearchKeyword.toLowerCase();
    return selected.filter(
      d => d.name.toLowerCase().includes(kw) || d.groupName.toLowerCase().includes(kw)
    );
  }, [selectedDevices, selectedSearchKeyword]);

  // 切换设备选中
  const toggleDevice = useCallback((deviceId: string) => {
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
  }, []);

  // 切换分组选中
  const toggleGroup = useCallback((groupId: string) => {
    setSelectedGroups(prevGroups => {
      const nextGroups = new Set(prevGroups);
      const isCurrentlySelected = nextGroups.has(groupId);

      if (isCurrentlySelected) {
        nextGroups.delete(groupId);
        setSelectedDevices(prevDevices => {
          const next = new Set(prevDevices);
          const deviceIds = getAllDevicesInGroup(groupId);
          deviceIds.forEach(id => next.delete(id));
          return next;
        });
        if (groupId === 'guangdong') {
          setDisabledGroups(prev => {
            const next = new Set(prev);
            GUANGDONG_SUB_GROUPS.forEach(sg => next.delete(sg));
            return next;
          });
        }
      } else {
        nextGroups.add(groupId);
        setSelectedDevices(prevDevices => {
          const next = new Set(prevDevices);
          const deviceIds = getAllDevicesInGroup(groupId);
          deviceIds.forEach(id => {
            next.add(id);
            const linked = MASTER_BACKUP_MAP[id];
            if (linked) next.add(linked);
          });
          return next;
        });
        if (groupId === 'guangdong') {
          setDisabledGroups(prev => {
            const next = new Set(prev);
            GUANGDONG_SUB_GROUPS.forEach(sg => next.add(sg));
            return next;
          });
        }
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
    const allSelected = allDevIds.every(id => selectedDevices.has(id));
    if (allSelected) {
      setSelectedDevices(new Set());
      setSelectedGroups(new Set());
      setDisabledGroups(new Set());
    } else {
      setSelectedDevices(new Set(allDevIds));
    }
  }, [selectedDevices]);

  // 移除已选
  const removeSelected = useCallback((deviceId: string) => {
    setSelectedDevices(prev => {
      const next = new Set(prev);
      next.delete(deviceId);
      const linked = MASTER_BACKUP_MAP[deviceId];
      if (linked) next.delete(linked);
      return next;
    });
  }, []);

  // 清空
  const clearAll = useCallback(() => {
    setSelectedDevices(new Set());
    setSelectedGroups(new Set());
    setDisabledGroups(new Set());
  }, []);

  // 确认
  const handleConfirm = useCallback(() => {
    onConfirm(Array.from(selectedDevices));
    onOpenChange(false);
  }, [selectedDevices, onConfirm, onOpenChange]);

  // 取消
  const handleCancel = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  // 计算全选状态
  const allDevIds = DEVICES.map(d => d.id);
  const isAllSelected = allDevIds.length > 0 && allDevIds.every(id => selectedDevices.has(id));
  const isSomeSelected = !isAllSelected && allDevIds.some(id => selectedDevices.has(id));

  // 已选列表中：将备设备紧跟在主设备后面
  const orderedSelectedDevices = useMemo(() => {
    const result: DeviceItem[] = [];
    const processedIds = new Set<string>();
    for (const device of filteredSelectedDevices) {
      if (processedIds.has(device.id)) continue;
      if (device.type === '主') {
        result.push(device);
        processedIds.add(device.id);
        // 找到对应的备设备
        const backupId = MASTER_BACKUP_MAP[device.id];
        if (backupId) {
          const backup = filteredSelectedDevices.find(d => d.id === backupId);
          if (backup) {
            result.push(backup);
            processedIds.add(backup.id);
          }
        }
      } else if (device.type === '备') {
        // 如果备设备的主设备不在列表中，直接添加
        const masterId = device.masterId;
        const master = masterId ? filteredSelectedDevices.find(d => d.id === masterId) : null;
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
  }, [filteredSelectedDevices]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[1000px] h-[660px] flex flex-col p-0 gap-0 rounded-[2px] overflow-hidden"
        showCloseButton={false}
      >
        {/* 标题栏 */}
        <div className="flex items-center justify-between px-5 h-12 border-b border-[#E1E5EB] shrink-0">
          <DialogTitle className="text-base font-semibold text-[#2F3540] m-0">
            选择设备
          </DialogTitle>
          <DialogDescription className="sr-only">选择设备弹窗</DialogDescription>
          <button
            className="w-7 h-7 flex items-center justify-center rounded-[2px] text-[#6F7785] hover:bg-[#F7F9FC] transition-colors"
            onClick={handleCancel}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 弹窗主体 */}
        <div className="flex flex-1 min-h-0">
          {/* 左侧待选区 */}
          <div className="flex-1 flex flex-col border-r border-[#E1E5EB]">
            {/* 搜索框 */}
            <div className="px-3 py-2.5 border-b border-[#E1E5EB]">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#6F7785] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="搜索设备名称/分组"
                  value={searchKeyword}
                  onChange={e => setSearchKeyword(e.target.value)}
                  className="w-full h-8 pl-8 pr-3 text-sm bg-[#F7F9FC] border-none rounded-[2px] focus:ring-2 focus:ring-[#1C6EFF]/30 outline-none placeholder:text-[#B0B5BF]"
                />
              </div>
            </div>

            {/* 分组树 + 设备表格 */}
            <div className="flex flex-1 min-h-0">
              {/* 分组树 */}
              <div className="w-[180px] shrink-0 border-r border-[#E1E5EB] overflow-y-auto">
                <div className="py-1">
                  {GROUP_TREE.map(node => (
                    <TreeNodeItem
                      key={node.id}
                      node={node}
                      depth={0}
                      selectedDevices={selectedDevices}
                      selectedGroups={selectedGroups}
                      disabledGroups={disabledGroups}
                      expandedNodes={expandedNodes}
                      onToggleExpand={toggleExpand}
                      onToggleGroup={toggleGroup}
                    />
                  ))}
                </div>
              </div>

              {/* 设备表格 */}
              <div className="flex-1 flex flex-col min-w-0">
                {/* 表头 */}
                <div className="flex items-center h-9 px-3 bg-[#EDF1F7] text-xs text-[#6F7785] font-medium border-b border-[#E1E5EB] shrink-0">
                  <div className="w-8 shrink-0">
                    <Checkbox
                      checked={isAllSelected}
                      onCheckedChange={toggleSelectAll}
                      className="rounded-[2px] data-[state=unchecked]:border-[#D3D7DE]"
                      {...(isSomeSelected ? { 'data-state': 'indeterminate' as const } : {})}
                    />
                  </div>
                  <div className="flex-1 min-w-0">设备名称</div>
                  <div className="w-[100px] shrink-0">接入状态</div>
                  <div className="w-[100px] shrink-0">所属分组</div>
                </div>

                {/* 表格内容 */}
                <ScrollArea className="flex-1">
                  {filteredDevices.map(device => {
                    const isChecked = selectedDevices.has(device.id);
                    return (
                      <div
                        key={device.id}
                        className={`flex items-center h-10 px-3 border-b border-[#E1E5EB]/30 hover:bg-[#F7F9FC] transition-colors ${
                          isChecked ? 'bg-[#E8F4FF]/40' : ''
                        }`}
                      >
                        <div className="w-8 shrink-0">
                          <Checkbox
                            checked={isChecked}
                            onCheckedChange={() => toggleDevice(device.id)}
                            className="rounded-[2px] data-[state=unchecked]:border-[#D3D7DE]"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex items-center gap-2">
                          <Monitor className="w-3.5 h-3.5 text-[#6F7785] shrink-0" />
                          <DeviceTypeBadge type={device.type} />
                          <span className="text-sm text-[#2F3540] truncate">{device.name}</span>
                        </div>
                        <div className="w-[100px] shrink-0">
                          <StatusBadge status={device.status} />
                        </div>
                        <div className="w-[100px] shrink-0 text-sm text-[#6F7785] truncate">
                          {device.groupName}
                        </div>
                      </div>
                    );
                  })}
                </ScrollArea>

                {/* 表格底部分页 */}
                <div className="flex items-center justify-between px-3 h-10 border-t border-[#E1E5EB] shrink-0 text-xs text-[#6F7785]">
                  <span>
                    已选 <span className="text-[#1C6EFF] font-medium">{selectedDevices.size}</span> 项
                  </span>
                  <div className="flex items-center gap-3">
                    <span>共 {filteredDevices.length} 条</span>
                    <div className="flex items-center gap-1">
                      <button
                        className="w-6 h-6 flex items-center justify-center rounded-[2px] hover:bg-[#F7F9FC] transition-colors disabled:opacity-40"
                        disabled
                      >
                        <ChevronRight className="w-3.5 h-3.5 rotate-180" />
                      </button>
                      <span className="w-6 h-6 flex items-center justify-center bg-[#1C6EFF] text-white rounded-[2px] text-xs">1</span>
                      <button
                        className="w-6 h-6 flex items-center justify-center rounded-[2px] hover:bg-[#F7F9FC] transition-colors disabled:opacity-40"
                        disabled
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span>10 条/页</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧已选区 */}
          <div className="w-[260px] shrink-0 flex flex-col">
            {/* 已选标题 */}
            <div className="flex items-center justify-between px-4 h-12 border-b border-[#E1E5EB] shrink-0">
              <span className="text-sm font-semibold text-[#2F3540]">
                已选(<span className="text-[#1C6EFF]">{selectedDevices.size}</span>)
              </span>
              <button
                className="flex items-center gap-1 text-xs text-[#6F7785] hover:text-[#CF171D] transition-colors disabled:opacity-40"
                onClick={clearAll}
                disabled={selectedDevices.size === 0}
              >
                <Trash2 className="w-3.5 h-3.5" />
                清空
              </button>
            </div>

            {/* 已选搜索 */}
            <div className="px-3 py-2 border-b border-[#E1E5EB]">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#6F7785] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="搜索已选设备"
                  value={selectedSearchKeyword}
                  onChange={e => setSelectedSearchKeyword(e.target.value)}
                  className="w-full h-7 pl-8 pr-3 text-xs bg-[#F7F9FC] border-none rounded-[2px] focus:ring-2 focus:ring-[#1C6EFF]/30 outline-none placeholder:text-[#B0B5BF]"
                />
              </div>
            </div>

            {/* 已选列表表头 */}
            {selectedDevices.size > 0 && (
              <div className="flex items-center px-4 h-8 bg-[#EDF1F7] text-xs text-[#6F7785] font-medium border-b border-[#E1E5EB]/50 shrink-0">
                <div className="flex-1 min-w-0">名称</div>
                <div className="w-[80px] shrink-0">所属分组</div>
                <div className="w-6 shrink-0" />
              </div>
            )}

            {/* 已选列表 */}
            <ScrollArea className="flex-1">
              <div className="py-1">
                {filteredSelectedDevices.length === 0 && selectedDevices.size === 0 && (
                  <div className="py-12 text-center text-sm text-[#B0B5BF]">
                    暂无已选设备
                  </div>
                )}
                {orderedSelectedDevices.map(device => {
                  const isBackup = device.type === '备';
                  return (
                    <div
                      key={device.id}
                      className={`flex items-center gap-2 px-3 py-2 hover:bg-[#F7F9FC] group transition-colors ${
                        isBackup ? 'pl-7' : ''
                      }`}
                    >
                      <div className="flex-1 min-w-0 flex items-center gap-1.5">
                        <DeviceTypeBadge type={device.type} />
                        <span className="text-sm text-[#2F3540] truncate">{device.name}</span>
                      </div>
                      <div className="w-[80px] shrink-0 text-xs text-[#6F7785] truncate">
                        {device.groupName}
                      </div>
                      <button
                        className="w-5 h-5 flex items-center justify-center text-[#B0B5BF] hover:text-[#CF171D] opacity-0 group-hover:opacity-100 transition-all shrink-0"
                        onClick={() => removeSelected(device.id)}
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

        {/* 弹窗底栏 */}
        <div className="flex items-center justify-end px-5 h-14 border-t border-[#E1E5EB] shrink-0 gap-3">
          <button
            className="px-5 py-1.5 text-sm rounded-[2px] border border-[#D3D7DE] text-[#2F3540] hover:bg-[#F7F9FC] transition-colors"
            onClick={handleCancel}
          >
            取消
          </button>
          <button
            className="px-5 py-1.5 text-sm rounded-[2px] bg-[#1C6EFF] text-white hover:bg-[#1458CC] transition-colors"
            onClick={handleConfirm}
          >
            确定
          </button>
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
        <h2 className="text-base font-semibold text-[#2F3540] mb-2">设备多选（基础版）</h2>
        <p className="text-sm text-[#6F7785] mb-4">
          点击下方按钮打开设备选择弹窗，支持按分组批量选择设备、主备设备联动选择。
        </p>
      </div>

      <button
        className="inline-flex items-center gap-2 px-4 py-2 bg-[#1C6EFF] text-white text-sm rounded-[2px] hover:bg-[#1458CC] transition-colors"
        onClick={() => setModalOpen(true)}
      >
        <Plus className="w-4 h-4" />
        选择设备
      </button>

      {/* 已选结果展示 */}
      {selectedResult && selectedResult.length > 0 && (
        <div className="mt-4">
          <div className="text-sm text-[#6F7785] mb-2">已选择的设备：</div>
          <div className="flex flex-wrap gap-2">
            {selectedResult.map(id => {
              const device = DEVICES.find(d => d.id === id);
              if (!device) return null;
              return (
                <span
                  key={id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#E8F4FF] text-[#1C6EFF] text-sm rounded-[2px]"
                >
                  {device.type && <DeviceTypeBadge type={device.type} />}
                  {device.name}
                  <span className="text-[#6F7785]">({device.groupName})</span>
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
