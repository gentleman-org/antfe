# 更新日志

## 未发布

- 将动态时间线、项目目录和活动日程拆为独立页面。动态支持最新与关注流、短动态、长文和纯图发布。项目可搜索，活动按原时区展示并可取消。
- 三个入口使用纯文本与独立图片编辑，详情支持发布历史、评论与一级回复、点赞与收藏。首页与个人主页读取新接口，收藏按资源类型跳转。
- **路由与接口变更**。移除原内容分类参数、Markdown 编辑器和旧项目及活动占位接口。使用新版 antrs 内容 API，并在空白 UTF-8 PostgreSQL 初始化迁移。新增 `linkifyjs` 用于显示正文中的 HTTPS 链接。
- 使用 Base UI 重建站点共享组件及 `/zh-CN/design`、`/en/design`。组件目录提供基础控件、实时预览、代码复制、设计变量、组合组件、动效和个人主页模板。
- 组件路径分为 `components/baseui/`、`components/patterns/` 和 `components/effects/`。已有按钮链接改用 `ButtonLink`，小尺寸使用 `size="small"`，通知使用 Base UI 的统一通知提供器。
- 组合示例新增表格、日期范围、文件选择和图表，分别使用 TanStack Table、React DayPicker、React Dropzone 和 Recharts。动效示例使用 Motion 与 DnD Kit。
- 恢复改版前 AntFE 的蓝紫粉品牌色、原浅深色底色及标志。首页、社区、开发者目录、个人中心、工具与状态页接入新版共享组件及统一主题变量。
