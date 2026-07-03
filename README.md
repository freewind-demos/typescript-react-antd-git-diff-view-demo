# typescript-react-antd-git-diff-view-demo

## 简介

演示 `@git-diff-view/react` 如何以 GitHub PR review 风格展示代码 diff。页面包含两种模式：`双文本生成 diff` 与 `只传 hunk`。并用 antd 提供 Split/Unified 切换、暗色主题、语法高亮和行内 Review Widget。

## 快速开始

### 环境要求

- Node.js 18+
- pnpm

### 运行

```bash
cd typescript-react-antd-git-diff-view-demo
pnpm install
pnpm dev
```

浏览器会自动打开 demo 页面。

## 注意事项

- 本 demo 同时覆盖两种输入：`@git-diff-view/file` 的双文本模式、`DiffView data.hunks` 的 patch-only 模式。
- 若与 antd 样式冲突，可改用 `@git-diff-view/react/styles/diff-view-pure.css`。
- 大文件 diff 建议把 `init/build` 放到 Web Worker，本 demo 只展示小文件场景。

## 教程

### 关键概念

`@git-diff-view/react` 提供 `DiffView` 组件，UI 接近 GitHub diff。输入可以是：

1. 原始 git diff hunks（配合 `@git-diff-view/core`）
2. 两份文件内容（配合 `@git-diff-view/file`）

### demo 原理

1. `sampleSource.ts` 定义旧版/新版 `Counter.tsx` 源码
2. `samplePatch.ts` 定义仅含 hunks 的 patch 数据
3. `buildDiffFile.ts` 调用 `generateDiffFile` → `initTheme` → `init` → `buildSplitDiffLines` / `buildUnifiedDiffLines`
4. `App.tsx` 切换两种 demo；`HunkOnlyDemo.tsx` 直接把 `data.hunks` 交给 `DiffView`

### 关键代码解读

`buildDiffFile` 展示双文本模式；`HunkOnlyDemo` 展示 patch-only 模式。

`DiffView` 主要 props：

- `diffFile`：预处理后的 diff 实例
- `diffViewMode`：`Split` 或 `Unified`
- `diffViewTheme`：`light` 或 `dark`
- `diffViewHighlight`：是否语法高亮
- `diffViewAddWidget` + `renderWidgetLine`：行内 review 展开区

## 参考

- npm: https://www.npmjs.com/package/@git-diff-view/react
- 在线 demo: https://mrwangjusttodo.github.io/git-diff-view
