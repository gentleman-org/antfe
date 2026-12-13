# Repository Guidelines

## Project Structure & Module Organization

This repository is a Next.js 16 App Router app. Use `app/[locale]/` for localized community pages, `app/api/**/route.ts` for API handlers, and `app/(me)/<handle>/` for personal pages. Personal profiles are registered by adding `me.json` inside each `app/(me)/*/` directory. Shared UI lives in `components/` (`ui/`, `layout/`, `provider/`, `mdx/`), reusable logic lives in `lib/`, static JSON and images live in `public/`, and global styles are in `styles/globals.css`.

For Next.js APIs and conventions, consult the docs for the installed version in `node_modules/next/dist/docs/`.

## Build, Test, and Development Commands

- `npm ci`: install dependencies from `package-lock.json`.
- `npm run dev`: start the local dev server with Turbopack.
- `npm run build`: create a production build with Turbopack and build the Serwist route.
- `npm run start`: run the production build locally.
- `npm run lint`: run ESLint across the repository.
- `npm run typecheck`: generate Next.js route types and check TypeScript.
- `npm run check`: run lint and type checks together.

To format an edited file, run `npx prettier --write <file>`.

## Coding Style & Naming Conventions

TypeScript is `strict`, so prefer fully typed props, helpers, and API responses. Prettier defines formatting: 2 spaces, no tabs, semicolons, single quotes, trailing commas (`es5`), LF line endings, and 180-character line width. Tailwind class order is normalized by `prettier-plugin-tailwindcss`. Follow Next.js naming such as `page.tsx`, `layout.tsx`, and `route.ts`. Keep utilities and directories lowercase; use descriptive component filenames like `ProjectsClient.tsx` or `pageLayout.tsx`. Prefer root imports via `~/*`.

## Testing Guidelines

There is no dedicated automated test suite checked in yet, and no coverage gate is enforced. Every change should at minimum pass `npm run build` and be exercised in `npm run dev`, especially locale routes, API endpoints, and profile pages under `app/(me)/`. If you introduce tests, place them near the feature or in a nearby `__tests__/` folder and name them after the unit being verified.

## Commit & Pull Request Guidelines

Pull requests should explain scope, link related issues, list changed routes or APIs, and include screenshots for UI changes. Call out locale updates, new assets in `public/`, and any new `app/(me)/*/me.json` entries explicitly.

## 协作约定

默认使用中文交流，文档使用中文 Markdown。修改前先阅读相关模块，避免回退与当前任务无关的现有改动；搜索代码时优先使用 `rg`。

### 全局字号规范

- 正文默认使用 `14px`，辅助文字使用 `12px`，较大文字使用 `16px`，标题使用 `24px` 和 `28px`。
- 上述字号是全局常规 UI 的默认层级，应覆盖页面、共享组件、表单、列表、弹层、富文本及组件库示例，并在全局 token 与 Tailwind 字号映射中统一维护。
- 顶部主导航、更多菜单、语言选择、登录及个人中心入口使用正文 `14px` 和 `default` 档 `34px` 高度。移动端抽屉导航使用同一规格，底部 Dock 标签使用辅助文字 `12px`。
- 可以根据明确的业务需求自适应调整字号，例如数据展示、内容预览或生成图片中的文字。调整时应符合该业务的阅读与排版需求。
- 字号调整应保留控件的高度契约，`small` 为 `28px`、`default` 为 `34px`、`large` 为 `40px`。

请使用第一性原理思考。你不能总是假设我非常清楚自己想要什么和该怎么得到。请保持审慎，从原始需求和问题出发，如果动机和目标不清晰，停下来和我讨论。如果目标清晰但是路径不是最短，告诉我，并且建议更好的办法

## 禁止git add和git commit等操作
