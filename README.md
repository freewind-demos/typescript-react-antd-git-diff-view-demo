# typescript-react-antd-git-diff-view-demo

## 简介

演示 `@git-diff-view/react` 如何以 GitHub PR review 风格展示代码 diff。页面用 antd 提供 Split/Unified 切换、暗色主题、语法高亮和行内 Review Widget。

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

### 测试

```bash
pnpm test
```

## 注意事项

- 本 demo 走 `@git-diff-view/file` 的 `generateDiffFile`，直接对比两份文本，不依赖本地 git 命令。
- 若与 antd 样式冲突，可改用 `@git-diff-view/react/styles/diff-view-pure.css`。
- 大文件 diff 建议把 `init/build` 放到 Web Worker，本 demo 只展示小文件场景。

## 教程

### 关键概念

`@git-diff-view/react` 提供 `DiffView` 组件，UI 接近 GitHub diff。输入可以是：

1. 原始 git diff hunks（配合 `@git-diff-view/core`）
2. 两份文件内容（配合 `@git-diff-view/file`，本 demo 采用）

### demo 原理

1. `sampleSource.ts` 定义旧版/新版 `Counter.tsx` 源码
2. `buildDiffFile.ts` 调用 `generateDiffFile` → `initTheme` → `init` → `buildSplitDiffLines` / `buildUnifiedDiffLines`
3. `App.tsx` 把生成的 `diffFile` 交给 `DiffView`，并用 antd 控件切换视图模式与主题

### 关键代码解读

`buildDiffFile` 是 demo 核心：把两份字符串变成可渲染的 diff 数据结构。

`DiffView` 主要 props：

- `diffFile`：预处理后的 diff 实例
- `diffViewMode`：`Split` 或 `Unified`
- `diffViewTheme`：`light` 或 `dark`
- `diffViewHighlight`：是否语法高亮
- `diffViewAddWidget` + `renderWidgetLine`：行内 review 展开区

## 参考

- npm: https://www.npmjs.com/package/@git-diff-view/react
- 在线 demo: https://mrwangjusttodo.github.io/git-diff-view
