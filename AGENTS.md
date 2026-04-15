# 项目上下文

### 版本技术栈

- **Framework**: Next.js 16 (App Router)
- **Core**: React 19
- **Language**: TypeScript 5
- **UI 组件**: shadcn/ui (基于 Radix UI)
- **Styling**: Tailwind CSS 4
- **图标**: Lucide React + @ant-design/icons

## 项目介绍

这是一个 **零信任控制中心** 控制台应用，采用 aTrust 导航规范和 SeerDesign 视觉规范构建。

### 核心特性

- **aTrust 导航规范**：支持四级菜单深度的侧边栏导航
- **SeerDesign 视觉规范**：统一的设计语言和组件样式
- **订阅模式过滤**：支持全订阅、分支组网、办公安全三种模式
- **状态记忆机制**：跨菜单切换时记忆用户选中状态

## 目录结构

```
├── public/                 # 静态资源
├── scripts/                # 构建与启动脚本
│   ├── build.sh            # 构建脚本
│   ├── dev.sh              # 开发环境启动脚本
│   ├── prepare.sh          # 预处理脚本
│   └── start.sh            # 生产环境启动脚本
├── src/
│   ├── app/                # 页面路由与布局
│   │   ├── globals.css     # 全局样式（含 SeerDesign 规范）
│   │   ├── layout.tsx      # 根布局
│   │   └── page.tsx        # 首页（aTrust 主布局）
│   ├── components/
│   │   ├── layout/         # 布局组件
│   │   │   ├── Header.tsx  # 顶部导航栏
│   │   │   ├── Sider.tsx   # 左侧侧边栏
│   │   │   └── AtrustLayout.tsx  # aTrust 主布局
│   │   └── ui/             # Shadcn UI 组件库
│   ├── config/
│   │   └── menu/           # 菜单配置
│   │       ├── types.ts    # 类型定义
│   │       └── menu-config.ts  # 完整菜单树配置
│   ├── hooks/              # 自定义 Hooks
│   ├── lib/                # 工具库
│   │   └── utils.ts        # 通用工具函数 (cn)
│   └── server.ts           # 自定义服务端入口
├── next.config.ts          # Next.js 配置
├── package.json            # 项目依赖管理
└── tsconfig.json           # TypeScript 配置
```

- 项目文件（如 app 目录、pages 目录、components 等）默认初始化到 `src/` 目录下。

## 包管理规范

**仅允许使用 pnpm** 作为包管理器，**严禁使用 npm 或 yarn**。
**常用命令**：
- 安装依赖：`pnpm add <package>`
- 安装开发依赖：`pnpm add -D <package>`
- 安装所有依赖：`pnpm install`
- 移除依赖：`pnpm remove <package>`

## 开发规范

- **项目理解加速**：初始可以依赖项目下`package.json`文件理解项目类型，如果没有或无法理解退化成阅读其他文件。
- **Hydration 错误预防**：严禁在 JSX 渲染逻辑中直接使用 typeof window、Date.now()、Math.random() 等动态数据。必须使用 'use client' 并配合 useEffect + useState 确保动态内容仅在客户端挂载后渲染；同时严禁非法 HTML 嵌套（如 <p> 嵌套 <div>）。

## UI 设计与组件规范 (UI & Styling Standards)

- 模板默认预装核心组件库 `shadcn/ui`，位于`src/components/ui/`目录下
- Next.js 项目**必须默认**采用 shadcn/ui 组件、风格和规范，**除非用户指定用其他的组件和规范。**

### SeerDesign 视觉规范

本项目遵循 SeerDesign 视觉规范，核心要点：

#### 色彩体系
- **品牌主色**：#1C6EFF (blue)，悬浮 #4FA1FF，点击 #1458CC
- **灰阶规范**：背景 #F7F9FC ~ #EDF1F7，文字 #6F7785 ~ #2F3540
- **状态颜色**：故障 #CF171D，正常 #1C6EFF，在线 #12A679，离线 #6F7785

#### 字体排版
- **字体栈**：`pingfang SC, helvetica neue, arial, sans-serif`
- **字重限制**：仅允许 400 (Regular) 和 600 (Bold)
- **行高公式**：行高 = 字号 + 8px

#### 全局原子规范
- **圆角**：全局锁定 2px（表格除外）
- **边框色**：常规 #D3D7DE，激活/选中 #1C6EFF
- **投影**：禁止蓝色发光；下拉/浮层使用 `0 4px 16px rgba(30, 35, 43, 0.14)`

### aTrust 导航规范

#### Header 顶部导航栏
- 高度：56px
- 布局：三栏 Flex 布局，一级菜单绝对居中
- 一级菜单：使用 Tabs type="segment"，选中态 18px 胶囊圆角

#### Sider 左侧侧边栏
- 背景色：#272E38 (深色背景)
- 展开宽度：240px / 收起宽度：54px
- 支持收起/展开切换，hover 时可临时展开
- 选中态：蓝色渐变底色 + 3px 垂直激活条

## 菜单配置说明

菜单配置位于 `src/config/menu/menu-config.ts`，当前导航结构为：

### UI组件（分类）
- 高级搜索
- 对象选择器
- 导航栏

### 业务规范（分类）
- 授权管理
- 告警管理
- 交付上架

**分类标识**：分类名称以灰色字展示，作为导航标题的分类标识

**页面结构**：每个导航页面都展示3个 tab：设计指南、体验 DEMO、优势对比

## 页面组件说明

各导航页面组件位于 `src/components/pages/` 目录下：

| 文件名 | 功能说明 |
|--------|----------|
| AdvancedSearchPage.tsx | 高级搜索页面，包含完整的搜索组件功能（字段选择、运算符配置、条件筛选、关键字搜索等） |
| ObjectSelectorPage.tsx | 对象选择器页面，支持用户和部门的树形选择 |
| NavigationPage.tsx | 导航栏页面，展示侧边栏组件的使用方式 |
| AuthorizationPage.tsx | 授权管理页面，展示权限配置功能 |
| AlertManagementPage.tsx | 告警管理页面，展示告警列表和状态管理 |
| DeliveryPage.tsx | 交付上架页面，展示产品发布管理功能 |

修改菜单时，请同时更新 `menuConfig` 和相关的过滤逻辑。
