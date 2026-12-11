# AntFE 开发者社区

## 🌟 项目概览

**AntFE 开发者社区** 是一个专为程序员打造的现代化技术交流平台，致力于连接全球优秀开发者，分享前沿技术、讨论编程实践、构建开源项目。在这里，每个程序员都能找到志同道合的伙伴。

---

## 🛠 技术架构

**基于模版：[nextjs-ai-starter](https://github.com/vadxq/nextjs-ai-starter)**

### 前端框架

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat&logo=next.js) ![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat&logo=typescript) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat&logo=tailwind-css) ![Base UI](https://img.shields.io/badge/Base_UI-000000?style=flat) ![SWR](https://img.shields.io/badge/SWR-000000?style=flat&logo=vercel) ![Next-intl](https://img.shields.io/badge/Next--intl-000000?style=flat) ![Serwist](https://img.shields.io/badge/Serwist-000000?style=flat)

---

## 📁 项目结构

```bash
antfe/
├── app/                          # Next.js App Router
│   ├── [locale]/                # 国际化路由
│   │   ├── layout.tsx           # 全局布局
│   │   ├── page.tsx             # 首页
│   │   └── ~offline/            # PWA 离线页面
│   ├── api/                     # API 路由
│   ├── manifest.ts              # PWA 清单
│   └── sw.ts                    # Service Worker
├── components/                   # React 组件
│   ├── baseui/                      # Base UI 组件
│   ├── layout/                  # 布局组件
│   │   ├── header.tsx           # 社区导航
│   │   ├── footer.tsx           # 页脚
│   │   └── pageLayout.tsx       # 页面布局
│   ├── provider/                # Context 提供者
│   └── themeToggle.tsx          # 主题切换
├── lib/                         # 工具库
│   ├── http/                    # HTTP 客户端
│   ├── i18n/                    # 国际化配置
│   └── utils.ts                 # 通用工具
├── locales/                     # 语言文件
│   ├── en.json                  # 英文
│   └── zh-CN.json               # 中文
└── styles/                      # 样式文件
    └── globals.css              # 全局样式（含液态玻璃效果）
```

---

## 社区功能

- `/{locale}/community` 提供最新和关注时间线，可以发短动态、长文或图片。
- `/{locale}/projects` 提供可搜索的项目目录、项目外链、截图和技术标签。
- `/{locale}/activities` 按活动原时区展示近期与往期活动，提供地点、举办方式和报名链接。
- 三个入口都提供评论、一级回复、点赞、收藏和公开编辑历史。正文、说明与评论使用纯文本，图片单独上传。
- 启动 Next.js 前将 `COMMUNITY_API_ORIGIN` 指向 antrs 服务，并在空白 UTF-8 PostgreSQL 执行当前迁移。

## 🏠 个人主页

在个人中心选择主页模板，或者按贡献指南向 profiles 目录提交 MDX PR。 [Profiles](profiles/README.md)

---

## 🚀 快速开始

### 1. 环境要求

- Node.js 22+
- Git

### 2. 本地运行

```bash
# 克隆项目
git clone https://github.com/gentleman-org/antfe.git
cd antfe

# 安装依赖
npm ci

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm run start
```

### 3. 开发脚本

```bash
npm run check             # 运行 ESLint 和 TypeScript 检查
npm run lint              # 运行 ESLint
npm run typecheck         # 生成 Next.js 路由类型并检查 TypeScript
npx prettier --write package.json  # 格式化指定文件
```

---

## 🌟 社区数据

- 🧑‍💻 **1000+** 活跃开发者
- 📝 **500+** 技术文章
- 🔧 **100+** 开源项目
- 🌍 **24/7** 社区活动

---

## 📋 发展计划

### 🎯 近期目标

- [ ] **用户系统**
  - [ ] 用户注册和登录

---

## 🤝 参与贡献

我们欢迎所有形式的贡献！

### 贡献方式

1. **代码贡献**: 修复 Bug、新增功能、性能优化
2. **文档改进**: 完善文档、翻译内容
3. **社区运营**: 组织活动、内容审核、用户支持
4. **反馈建议**: 提出改进建议、报告问题

### 贡献流程

1. Fork 项目
2. 创建功能分支
3. 提交代码
4. 创建 Pull Request
5. 代码审查
6. 合并代码

---

## 📚 相关资源

### 官方链接

- [GitHub 仓库](https://github.com/gentleman-org/antfe)
- [在线预览](https://antfe.com)
- [技术文档](https://github.com/gentleman-org/antfe/wiki)
- [问题反馈](https://github.com/gentleman-org/antfe/issues)

### 社区资源

- [Discord 群组](https://antfe.com/dc)
- [技术讨论](https://github.com/gentleman-org/antfe/discussions)

---

## 📄 开源许可

本项目基于 [Apache License 2.0](https://github.com/gentleman-org/antfe/blob/main/LICENSE) 开源。

本项目基于原始模版项目 [Apache License 2.0](https://github.com/vadxq/nextjs-ai-starter/blob/main/LICENSE) 开源。

---

## 💬 联系我们

- **项目维护者**: [@vadxq](https://github.com/vadxq)
- **Twitter**: [@vadxqDon](https://twitter.com/vadxqDon)

---

**感谢您对 AntFE 开发者社区的关注！一起构建更好的开发者生态！** 🚀
