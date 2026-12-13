# AntFE Web 设计风格与资料

AntFE 开发者社区的 Web 界面采用纸雕沙丘、暖灰与石墨表面，以及高对比的主操作。本文中的颜色、字号和控件尺寸来自 AntFE Web 的 CSS 与仓库规范，尺寸单位为 CSS px。[Web 规范](../../AGENTS.md)

![AntFE 首页四种外观。左侧为桌面，右侧为移动端。浅色位于上方，深色位于下方。](./assets/antfe-web-preview.webp)

桌面端截图的视口为 `1440 × 900`，移动端为 `402 × 900`。

## 视觉语言

- **纸雕沙丘。** 用七层宽缓的波形叠成纸面，从后向前绘制。每层以渐变提亮下沿并向下一层投影，中间一层使用暖灰。首页将沙丘斜置于标题后，通过背景渐变保证文字清晰。登录页和组件库标题区复用同一装饰。[Canvas 绘制](../../components/home/heroArt.tsx) · [首页样式](../../styles/home.css) · [全局样式](../../styles/globals.css) · [组件库样式](../../styles/design.css)
- **纸面与石墨。** 浅色采用暖白画布和灰白内容面，深色采用近黑画布和石墨内容面。常规内容容器主要用填充色划分层次，浮动 Dock 使用描边、阴影和背景模糊。[主题颜色](../../styles/tokens.css) · [表面与阴影](../../styles/design-system-tokens.css)
- **字标与图标。** 顶部品牌由粗体 AntFE 字标和暖灰圆点组成。界面使用 Lucide 线性图标，目录列表常用 `46 × 46px` 图标底块，圆角为边长的 `26%`。[顶部导航](../../components/layout/header.tsx) · [图标底块样式](../../styles/globals.css) · [工具目录](../../app/%5Blocale%5D/tools/page.tsx)

## 深浅主题与颜色

Web 默认跟随系统主题，由 `next-themes` 为深色模式设置 `.dark`。用语义角色选择颜色，例如内容容器用 `bg-card`，页面文字用 `text-foreground`，主按钮使用 `bg-primary text-primary-foreground`。[主题入口](../../app/%5Blocale%5D/layout.tsx) · [Tailwind 映射](../../styles/globals.css)

| 角色               | Token                                | 浅色                  | 深色                  |
| ------------------ | ------------------------------------ | --------------------- | --------------------- |
| 页面背景           | `--background`                       | `#f7f6f2`             | `#0b0b0c`             |
| 主文字             | `--foreground`                       | `#252523`             | `#f5f5f2`             |
| 卡片与内容表面     | `--card` / `--surface`               | `#eeede9`             | `#1c1c1e`             |
| 抬升表面、选中导航 | `--surface-raised`                   | `#e4e3df`             | `#26272a`             |
| 浮层背景           | `--popover`                          | `#f7f6f2`             | `#26272a`             |
| 次要文字           | `--muted-foreground`                 | `#666662`             | `#a6a6a8`             |
| 主操作底色 / 文字  | `--primary` / `--primary-foreground` | `#252523` / `#f7f6f2` | `#f2f2ef` / `#0b0b0c` |
| 分隔线             | `--border`                           | `#25252314`           | `#ffffff14`           |
| 键盘焦点           | `--ring`                             | `#77726a`             | `#f2f2ef`             |
| 暖灰               | `--taupe`                            | `#918a7d`             | `#77726a`             |
| 板岩               | `--slate`                            | `#c5c9c7`             | `#2c3239`             |
| 玻璃填充           | `--glass`                            | `#ffffff60`           | `#ffffff21`           |

组件使用 `--accent` 为浅色与深色主题提供中性表面，主操作使用 `--primary`。[Web 主题值](../../styles/tokens.css) · [Web 表面值](../../styles/design-system-tokens.css)

## 字体、尺寸与间距

界面使用系统无衬线字体栈，包含 SF Pro、苹方和微软雅黑。代码使用 SF Mono、SFMono-Regular、Consolas 等等宽字体。正文行高为 `1.5`，数字默认启用等宽数字。常规页面标题为 `28px / 800`。[字体变量](../../styles/design-system-tokens.css) · [全局排版](../../styles/globals.css)

| 层级     | 字号 | 用途                                         |
| -------- | ---- | -------------------------------------------- |
| 辅助     | 12px | 时间、说明、图注、Dock 标签                  |
| 正文     | 14px | 页面内容、导航、常规控件、富文本代码         |
| 较大文字 | 16px | 列表条目标题、面板标题、富文本三级及以下标题 |
| 次级标题 | 24px | 首页副标题、弹窗标题、富文本二级标题         |
| 页面标题 | 28px | 常规页标题、首页主字标、富文本一级标题       |

界面尺寸支持 `small`（`28px` 高、`12px` 字）、`default`（`34px` 高、`14px` 字）、`large`（`40px` 高、`14px` 字）。桌面主导航、更多菜单、语言及登录／个人中心入口和移动抽屉链接使用 `default` 档。内容预览和图片排版可按业务需要调整字号。[仓库规范](../../AGENTS.md) · [控件尺寸实现](../../styles/ui-primitives.css)

常用布局间距为组件间 `12px`、表面内边距 `18px`、大区块间 `28px`。圆角常用控件 `18px`、面板 `22px`、弹窗 `28px`。组件细节可按实际布局调整，例如首页动态卡片桌面端内边距为 `22px`，窄屏为 `18px`。[布局变量](../../styles/design-system-tokens.css) · [首页卡片](../../styles/home.css)

## 布局与交互

| 场景       | 已实现的设计                                                                                                                                                              | 来源                                                                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 页面外壳   | `PageLayout` 提供顶栏、主内容、页脚、移动 Dock 和跳转到内容链接。宽外壳最大 `1200px`，常规内容最大 `928px`。低于 `40rem` 时左右留白各 `20px`，顶栏由 `76px` 改为 `68px`。 | [页面外壳](../../components/layout/pageLayout.tsx) · [响应式样式](../../styles/globals.css)                                                   |
| 首页       | 沙丘作为首屏背景，桌面文案与操作靠左，窄屏文案与操作靠下。社区近况使用三栏卡片，在低于 `64rem` 时变为单栏。                                                               | [首页](../../app/%5Blocale%5D/page.tsx) · [首页样式](../../styles/home.css)                                                                   |
| 移动导航   | 低于 `64rem` 时切换为顶部抽屉与底部 Dock。Dock 高 `76px`、圆角 `30px`，中心 `58px` 圆形按钮用于发布动态。底部空间计入安全区，发布或编辑路由隐藏 Dock。                    | [顶部导航](../../components/layout/header.tsx) · [移动 Dock](../../components/layout/mobileDock.tsx) · [响应式样式](../../styles/globals.css) |
| 动态与工具 | 动态页用分段导航切换最新和关注，用共享 `Surface` 包裹内容。工具目录复用图标底块、标题、简介和跳转图标，条目以细线分隔。                                                   | [动态页](../../app/%5Blocale%5D/community/page.tsx) · [工具目录](../../app/%5Blocale%5D/tools/page.tsx)                                       |
| 登录       | 容器最大 `440px`。沙丘标题面板高至少 `232px`，表单向上叠入 `34px`。GitHub 入口用主按钮，邮箱验证码入口用次要按钮。                                                        | [登录表单](../../features/community/sign-in.tsx) · [登录布局](../../styles/globals.css)                                                       |

基础按钮和 Dock 发布按钮按压时缩放至 `0.98`。键盘焦点使用可见的 `2px` 轮廓，字段使用自身的焦点样式。主导航与 Dock 通过 `aria-current="page"` 标记当前入口。动效 Token 提供 `180ms`、`240ms`、`400ms` 三档，全局 CSS 响应 `prefers-reduced-motion`，组件库还提供跟随系统、减少和关闭三个选项。[控件状态](../../styles/ui-primitives.css) · [全局交互](../../styles/globals.css) · [组件库设置](../../features/design/showcase.tsx)

## 组件与素材

- **组件库演示。** 本地运行站点后访问 `/zh-CN/design` 或 `/en/design`，用 `#tokens` 查看主题色板、`#button` 查看按钮、`#extensions` 查看组合组件、`#effects` 查看动效。[组件库路由](../../app/%5Blocale%5D/design/page.tsx) · [目录配置](../../features/design/catalog-navigation.tsx)
- **共享实现。** 表单、菜单、弹窗和按钮等基础组件使用 Base UI 或原生 HTML。数据表、图表、上传和代码块在组合组件目录，动画计数、确认和滑动操作在动效目录。部分基础控件和示例源自 NCUHOME nexthome，来源版本及 Apache 2.0 许可见组件说明。[Base UI 组件及来源](../../components/baseui/README.md) · [组合组件](../../components/patterns/) · [动效组件](../../components/effects/)
- **沙丘与图标。** 沙丘由 Canvas 静态绘制，根据主题与容器尺寸重绘。组件库图标用 Lucide，目录中可按组件查找图标映射。[沙丘 Canvas](../../components/home/heroArt.tsx) · [目录图标](../../features/design/catalog-icons.ts)
- **应用图标。** PWA 安装使用 `192 × 192` 和 `256 × 256` PNG。仓库另有 favicon 与 `320 × 210` 的 `logo.png`，后者用于嵌套聊天生成器的示例与默认头像。[安装清单](../../app/manifest.ts) · [应用图标目录](../../public/icons/) · [Logo PNG](../../public/logo.png) · [生成器用法](../../app/%5Blocale%5D/tool/nested-chat-generator/page.tsx)
