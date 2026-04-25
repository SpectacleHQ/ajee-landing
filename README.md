# 诶小记 (Ajee) - AI 智能记账 APP 宣传落地页

> 🤖 一个基于 React 19 + TypeScript + Vite 8 构建的 AI 记账应用宣传网站，采用温馨暖色调设计，支持多端响应式适配。

## 📸 预览

- 🔗 [在线预览](https://ajee.ynyg.cloud)

## ✨ 特性

- 🎨 **温馨暖色调设计** — 以暖橙色为主色调，营造轻松友好的记账氛围
- 📱 **多端响应式适配** — 完美支持 PC、平板、手机三种设备
- 🤖 **AI 对话记账展示** — 通过真实聊天截图轮播，直观展示核心交互流程
- ⚡ **极致性能** — Vite 构建，CSS 4KB + JS 65KB（gzip 后），首屏秒开
- 🎭 **滚动动画** — 基于 IntersectionObserver 的元素淡入动画
- 📝 **完整 TypeScript** — 严格模式，全量类型定义
- 🔤 **字体本地化** — Noto Sans SC 字体内置，无外部 CDN 依赖，国内可直接访问

## 🛠️ 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| React | 19.2 | 最新版 React，使用 Hooks + 函数组件 |
| TypeScript | 6.0 | 严格模式，全量类型定义 |
| Vite | 8.0 | 极速构建工具 |
| CSS Modules | - | 局部作用域样式，避免类名冲突 |
| ESLint | 10.2 | 代码规范检查 |
| Noto Sans SC | - | Google 中文字体，已本地化内置 |

## 📁 项目结构

```
ajee-landing/
├── public/                          # 静态资源
│   ├── favicon.svg
│   └── fonts/                       # 本地字体文件
│       ├── NotoSansSC-Light.otf
│       ├── NotoSansSC-Regular.otf
│       ├── NotoSansSC-Medium.otf
│       └── NotoSansSC-Bold.otf
├── src/
│   ├── assets/images/               # 图片资源（聊天截图等）
│   ├── components/
│   │   ├── layout/                  # 布局组件
│   │   │   ├── Navbar/              # 固定顶部导航栏
│   │   │   └── Footer/              # 页脚
│   │   ├── sections/                # 页面区块组件
│   │   │   ├── Hero/                # 首屏（截图轮播）
│   │   │   ├── Features/            # 核心功能展示
│   │   │   ├── Workflow/            # 使用流程
│   │   │   ├── Stats/               # 数据统计
│   │   │   ├── Testimonials/        # 用户评价
│   │   │   └── CTA/                 # 行动号召
│   │   └── ui/                      # 公共 UI 组件
│   │       ├── Button/              # 通用按钮
│   │       └── Section/             # 通用区块容器
│   ├── hooks/                       # 自定义 Hooks
│   │   └── useScrollReveal.ts       # 滚动淡入动画
│   ├── styles/                      # 全局样式
│   │   ├── fonts.css                # 本地字体声明
│   │   ├── variables.css            # CSS 设计系统变量
│   │   └── global.css               # 全局重置 + 动画
│   ├── data/                        # 数据文件
│   │   └── content.ts               # 页面文案（集中管理）
│   ├── types/                       # 类型定义
│   │   └── index.ts
│   ├── App.tsx                      # 根组件
│   └── main.tsx                     # 入口文件
├── index.html
├── vite.config.ts
├── tsconfig.app.json
├── eslint.config.js
└── package.json
```

## 🚀 快速开始

### 环境要求

- Node.js >= 18
- npm >= 9

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 http://localhost:5173

### 构建生产版本

```bash
npm run build
```

构建产物输出到 `dist/` 目录。

### 类型检查

```bash
npx tsc -b
```

### 代码规范检查

```bash
npm run lint
```

## 📱 响应式断点

| 断点 | 设备 | 主要调整 |
|------|------|----------|
| `>1024px` | PC 桌面 | 3 列网格，完整导航 |
| `768px-1024px` | 平板 | 2 列网格，导航收紧 |
| `480px-768px` | 手机横屏 | 1 列网格，流程纵向排列 |
| `<480px` | 手机竖屏 | 导航隐藏，按钮全宽 |

## 🎨 设计系统

项目使用 CSS 自定义属性（CSS Variables）实现统一的设计系统：

```css
/* 主色调 */
--color-primary: #FF8C42;        /* 暖橙色 */
--color-primary-light: #FFB380;  /* 浅橙色 */
--color-primary-dark: #E6752E;   /* 深橙色 */
--color-primary-bg: #FFF4EC;     /* 暖橙背景 */

/* 背景色 */
--color-bg: #FFFBF7;             /* 页面背景 */
--color-bg-warm: #FFF8F0;        /* 暖色区块背景 */

/* 文字色 */
--color-text: #2D2A26;           /* 主文字 */
--color-text-secondary: #6B6560; /* 次文字 */
--color-text-muted: #A39E98;     /* 弱文字 */
```

## 📂 组件设计原则

1. **单一职责** — 每个组件只做一件事
2. **Props 类型化** — 所有 Props 都有 TypeScript 接口定义
3. **中文注释** — 每个文件、函数、组件都有完整的中文 JSDoc 注释
4. **Barrel 导出** — 每个组件目录都有 `index.ts` 统一导出
5. **CSS Modules** — 样式局部作用域，避免全局污染

## 📄 License

MIT
