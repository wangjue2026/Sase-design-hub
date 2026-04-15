/**
 * aTrust 零信任控制中心 - 完整菜单配置
 */

import {
  Activity,
  Globe,
  Shield,
  Wifi,
  Database,
  Briefcase,
  Settings,
  FileText,
  Monitor,
  Users,
  AlertTriangle,
  Flame,
  Network,
  Zap,
  Radio,
  Bug,
  Lock,
  Eye,
  Server,
  ShieldCheck,
  Filter,
  BarChart3,
  Globe2,
  AppWindow,
  Terminal,
  Smartphone,
  Laptop,
  FileCheck,
  UserCheck,
  Key,
  Clock,
  Package,
  HardDrive,
  CloudUpload,
  FolderSync,
  UserCog,
  Cog,
  LayoutGrid,
  Wrench,
  ArrowUpCircle,
  ServerCog,
  Plug,
  Router,
  ScrollText,
} from 'lucide-react';
import type { TopMenu, MenuItem } from './types';

// 监控中心
const monitorCenter: MenuItem[] = [
  {
    key: 'device-status',
    label: '设备状态',
    icon: Monitor,
  },
  {
    key: 'user-monitor',
    label: '用户监控',
    icon: Users,
    subscriptionModes: ['full', 'office'], // 分支组网隐藏
    children: [
      { key: 'online-list', label: '在线列表' },
      { key: 'user-status', label: '用户状态' },
      { key: 'brute-force-ip', label: '爆破锁定IP' },
      { key: 'idle-account', label: '闲置账号' },
    ],
  },
  {
    key: 'device-monitor',
    label: '设备监控',
    icon: Activity,
  },
  {
    key: 'alert-management',
    label: '告警管理',
    icon: AlertTriangle,
    children: [
      { key: 'alert-list', label: '告警列表' },
      { key: 'alert-settings', label: '告警设置' },
      { key: 'email-alert-config', label: '邮件告警配置' },
    ],
  },
];

// 全球安全互联
const globalSecurity: MenuItem[] = [
  {
    key: 'firewall-management',
    label: '防火墙集中管理',
    icon: Flame,
    children: [
      { key: 'topn', label: 'TOPN' },
      { key: 'policy-management', label: '策略管理' },
      { key: 'template-management', label: '模版管理' },
      { key: 'device-view', label: '设备视图' },
    ],
  },
  {
    key: 'network-orchestration',
    label: '组网编排',
    icon: Network,
    children: [
      { key: 'orchestration', label: '组网编排' },
      { key: 'sdwan-config', label: 'SD-WAN选路配置' },
      { key: 'auto-bypass', label: '自动避障事件' },
    ],
  },
  {
    key: 'global-acceleration',
    label: '全球加速',
    icon: Zap,
    children: [
      { key: 'acceleration-usage', label: '加速用量分析' },
      { key: 'acceleration-config', label: '加速配置' },
      { key: 'acceleration-resource', label: '加速资源' },
    ],
  },
  {
    key: 'task-management',
    label: '下发任务管理',
    icon: FolderSync,
  },
];

// 零信任安全接入
const zeroTrustAccess: MenuItem[] = [
  {
    key: 'security-overview',
    label: '安全概览',
    icon: ShieldCheck,
  },
  {
    key: 'security-radar',
    label: '安全雷达',
    icon: Radio,
    children: [
      { key: 'defense-visual', label: '防线可视' },
      { key: 'entity-investigation', label: '实体调查' },
      { key: 'behavior-insight', label: '行为洞察' },
    ],
  },
  {
    key: 'threat-trap',
    label: '威胁诱捕',
    icon: Bug,
    children: [
      { key: 'honeypot-host', label: '蜜罐主机' },
      { key: 'trap-policy', label: '诱捕策略' },
      { key: 'trap-log', label: '诱捕日志' },
    ],
  },
  {
    key: 'malware-detection',
    label: '恶意识别',
    icon: Shield,
    children: [
      { key: 'malware-file-analysis', label: '恶意文件分析' },
      { key: 'malware-traffic', label: '恶意流量检测' },
      { key: 'malware-sample', label: '恶意样本库' },
    ],
  },
  {
    key: 'disposal-policy',
    label: '处置策略',
    icon: Filter,
  },
  {
    key: 'security-baseline',
    label: '安全基线',
    icon: Lock,
    children: [
      { key: 'app-protection-policy', label: '应用防护策略' },
      { key: 'online-admission-policy', label: '上线准入策略' },
    ],
  },
  {
    key: 'service-stealth',
    label: '服务隐身',
    icon: Eye,
    children: [
      { key: 'spa-protection', label: 'SPA防护' },
      { key: 'security-code', label: '安全码管理' },
    ],
  },
  {
    key: 'virtual-network',
    label: '虚拟网络域',
    icon: Globe,
    children: [
      { key: 'network-domain', label: '网络域管理' },
      { key: 'network-switch-policy', label: '网络切换策略' },
    ],
  },
  {
    key: 'third-party-integration',
    label: '第三方安全集成',
    icon: Plug,
  },
  {
    key: 'trusted-process',
    label: '可信进程',
    icon: Terminal,
  },
];

// 互联网安全访问
const internetAccess: MenuItem[] = [
  {
    key: 'internet-access-overview',
    label: '互联网安全访问概览',
    icon: Globe2,
  },
  {
    key: 'internet-behavior-analysis',
    label: '上网行为分析',
    icon: BarChart3,
  },
  {
    key: 'internet-control-analysis',
    label: '上网管控分析',
    icon: Filter,
  },
  {
    key: 'cloud-threat-analysis',
    label: '云威胁情报分析',
    icon: CloudUpload,
  },
  {
    key: 'risk-terminal-analysis',
    label: '风险终端分析',
    icon: AlertTriangle,
  },
  {
    key: 'internet-app-control',
    label: '互联网应用管控',
    icon: AppWindow,
  },
  {
    key: 'internet-app-audit',
    label: '互联网应用审计',
    icon: FileText,
  },
  {
    key: 'threat-management',
    label: '威胁管理',
    icon: Shield,
    children: [
      { key: 'risk-warning', label: '风险预警' },
      { key: 'risk-trend', label: '风险趋势' },
    ],
  },
  {
    key: 'access-management',
    label: '接入管理',
    icon: Wifi,
    children: [
      { key: 'access-source', label: '接入源' },
      { key: 'access-object', label: '接入对象' },
    ],
  },
  {
    key: 'ssl-decrypt-config',
    label: 'SSL解密配置',
    icon: Lock,
  },
  {
    key: 'redirect-settings',
    label: '重定向设置',
    icon: ArrowUpCircle,
  },
];

// 数据安全
const dataSecurity: MenuItem[] = [
  {
    key: 'uem',
    label: 'UEM',
    icon: Smartphone,
    children: [
      {
        key: 'mobile-data-security',
        label: '移动数据安全',
        children: [
          { key: 'mobile-terminal-control', label: '终端管控' },
          { key: 'mobile-app-control', label: '应用管控' },
          { key: 'mobile-data-control', label: '数据管控' },
        ],
      },
      {
        key: 'pc-data-security',
        label: 'PC数据安全',
        children: [
          { key: 'pc-terminal-control', label: '终端管控' },
          { key: 'pc-app-control', label: '应用管控' },
          { key: 'pc-data-control', label: '数据管控' },
        ],
      },
      {
        key: 'approval-management',
        label: '审批管理',
        children: [
          { key: 'approval-process', label: '审批流程' },
          { key: 'approval-record', label: '审批记录' },
        ],
      },
      { key: 'uem-advanced-settings', label: 'UEM高级设置' },
      { key: 'uem-license-stats', label: 'UEM授权终端统计' },
    ],
  },
  {
    key: 'data-leak-prevention',
    label: '数据防泄密',
    icon: Database,
    children: [
      { key: 'dlp-overview', label: '数据防泄密概览' },
      { key: 'data-outbound-analysis', label: '数据外发分析' },
      { key: 'leak-incident-analysis', label: '泄密事件分析' },
      { key: 'leak-risk-user', label: '泄密风险用户' },
      { key: 'leak-trace-center', label: '泄密追溯中心' },
      { key: 'terminal-leak-audit', label: '终端泄密审计' },
      { key: 'terminal-leak-control', label: '终端泄密管控' },
      { key: 'leak-analysis-rule', label: '泄密分析规则' },
      { key: 'sensitive-object', label: '敏感对象定义' },
      { key: 'dlp-advanced-config', label: '高级配置' },
    ],
  },
];

// 业务管理
const businessManagement: MenuItem[] = [
  {
    key: 'user-role',
    label: '用户与角色',
    icon: UserCheck,
  },
  {
    key: 'auth-management',
    label: '认证管理',
    icon: Key,
    children: [
      { key: 'auth-server', label: '认证服务器' },
      { key: 'auth-policy', label: '认证策略' },
    ],
  },
  {
    key: 'app-management',
    label: '应用管理',
    icon: AppWindow,
    children: [
      { key: 'app-list', label: '应用列表' },
      { key: 'app-authorization', label: '应用授权' },
      { key: 'app-permission-approval', label: '应用权限审批' },
    ],
  },
  {
    key: 'terminal-management',
    label: '终端管理',
    icon: Laptop,
    children: [
      { key: 'terminal-asset', label: '终端资产' },
      { key: 'software-management', label: '软件管理' },
      { key: 'terminal-control', label: '终端管控' },
      { key: 'terminal-log', label: '终端日志获取' },
    ],
  },
  {
    key: 'device-management',
    label: '设备管理',
    icon: HardDrive,
    children: [
      { key: 'device-list', label: '设备列表' },
      { key: 'device-backup', label: '设备备份' },
      { key: 'version-upgrade', label: '版本补丁包升级' },
      { key: 'rule-upgrade', label: '规则库升级' },
    ],
  },
  {
    key: 'policy-management',
    label: '策略管理',
    icon: FileCheck,
    children: [
      { key: 'global-policy', label: '全局策略' },
      { key: 'user-policy', label: '用户策略' },
    ],
  },
  {
    key: 'object-management',
    label: '对象管理',
    icon: Package,
    children: [
      { key: 'network-area', label: '网络区域' },
      { key: 'ip-address', label: 'IP地址' },
      { key: 'file-type-group', label: '文件类型组' },
      { key: 'terminal-app-library', label: '终端应用库' },
      { key: 'app-recognition-library', label: '应用识别库' },
      { key: 'url-category-library', label: 'URL分类库' },
      { key: 'process-library', label: '进程库' },
      { key: 'time-plan', label: '时间计划' },
    ],
  },
];

// 系统管理
const systemManagement: MenuItem[] = [
  {
    key: 'admin-config',
    label: '管理员配置',
    icon: UserCog,
    children: [
      { key: 'admin-account', label: '管理员账号' },
      { key: 'admin-auth', label: '管理员认证' },
    ],
  },
  {
    key: 'system-config',
    label: '系统配置',
    icon: Cog,
  },
  {
    key: 'client-personalization',
    label: '客户端个性配置',
    icon: Laptop,
  },
  {
    key: 'network-deployment',
    label: '网络部署',
    icon: Network,
  },
  {
    key: 'cluster-management',
    label: '集群管理',
    icon: Network,
  },
  {
    key: 'feature-center',
    label: '特性中心',
    icon: LayoutGrid,
  },
  {
    key: 'upgrade-management',
    label: '升级管理',
    icon: ArrowUpCircle,
  },
  {
    key: 'system-ops',
    label: '系统运维',
    icon: Wrench,
  },
  {
    key: 'extension-integration',
    label: '扩展能力对接',
    icon: Plug,
  },
  {
    key: 'proxy-gateway',
    label: '代理网关管理',
    icon: Router,
  },
  {
    key: 'sangfor-integration',
    label: '深信服联动设备',
    icon: ServerCog,
  },
];

// 审计中心
const auditCenter: MenuItem[] = [
  {
    key: 'firewall-log',
    label: '防火墙集中管理日志',
    icon: ScrollText,
    subscriptionModes: ['full', 'branch'], // 办公安全隐藏
    children: [
      { key: 'firewall-behavior-log', label: '行为日志' },
      { key: 'firewall-security-log', label: '安全日志' },
      { key: 'firewall-operation-log', label: '操作日志' },
      { key: 'firewall-system-log', label: '系统日志' },
    ],
  },
  {
    key: 'zero-trust-log',
    label: '零信任安全接入日志',
    icon: Shield,
    subscriptionModes: ['full', 'office'], // 分支组网隐藏
  },
  {
    key: 'internet-access-log',
    label: '互联网安全访问日志',
    icon: Globe2,
    subscriptionModes: ['full', 'office'], // 分支组网隐藏
    children: [
      { key: 'internet-behavior-log', label: '上网行为日志' },
      { key: 'threat-protection-log', label: '威胁防护日志' },
    ],
  },
  {
    key: 'dlp-log',
    label: '数据防泄密日志',
    icon: Database,
    subscriptionModes: ['full', 'office'], // 分支组网隐藏
  },
  {
    key: 'terminal-log',
    label: '终端管理日志',
    icon: Laptop,
    subscriptionModes: ['full', 'office'], // 分支组网隐藏
    children: [
      { key: 'terminal-control-log', label: '终端管控日志' },
      { key: 'software-control-log', label: '软件管控日志' },
    ],
  },
  {
    key: 'user-login-log',
    label: '用户登录日志',
    icon: Users,
    subscriptionModes: ['full', 'office'], // 分支组网隐藏
  },
  {
    key: 'device-ops-log',
    label: '设备运维日志',
    icon: Server,
    children: [
      { key: 'admin-ops-log', label: '管理员运维日志' },
      { key: 'device-system-log', label: '设备与系统日志' },
    ],
  },
  {
    key: 'audit-config',
    label: '审计中心配置',
    icon: Settings,
    children: [
      { key: 'log-storage-config', label: '日志存储及审计配置' },
      { key: 'syslog-sync', label: 'Syslog日志同步' },
      { key: 'traffic-mirror', label: '零信任流量镜像' },
      { key: 'analysis-center', label: '零信任分析中心对接' },
    ],
  },
];

// 完整菜单配置
export const menuConfig: TopMenu[] = [
  {
    key: 'monitor-center',
    label: '监控中心',
    children: monitorCenter,
  },
  {
    key: 'global-security',
    label: '全球安全互联',
    children: globalSecurity,
    subscriptionModes: ['full', 'branch'], // 办公安全隐藏
  },
  {
    key: 'zero-trust-access',
    label: '零信任安全接入',
    children: zeroTrustAccess,
    subscriptionModes: ['full', 'office'], // 分支组网隐藏
  },
  {
    key: 'internet-access',
    label: '互联网安全访问',
    children: internetAccess,
    subscriptionModes: ['full', 'office'], // 分支组网隐藏
  },
  {
    key: 'data-security',
    label: '数据安全',
    children: dataSecurity,
    subscriptionModes: ['full', 'office'], // 分支组网隐藏
  },
  {
    key: 'business-management',
    label: '业务管理',
    children: businessManagement,
    // 分支组网特殊处理：仅显示"设备管理"子菜单
    branchOnlyKeys: ['device-management'],
  },
  {
    key: 'system-management',
    label: '系统管理',
    children: systemManagement,
  },
  {
    key: 'audit-center',
    label: '审计中心',
    children: auditCenter,
    // 分支组网特殊处理：仅显示"防火墙集中管理日志"和"审计中心配置"子菜单
    branchOnlyKeys: ['firewall-log', 'audit-config'],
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
