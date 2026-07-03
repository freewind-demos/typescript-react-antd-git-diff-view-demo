// 引入 diff 视图组件与模式枚举。
import { DiffModeEnum, DiffView } from '@git-diff-view/react'
// 引入 antd 布局与交互组件。
import { Card, Segmented, Space, Switch, Typography } from 'antd'
// 引入 React hooks 与 FC 类型。
import { FC, useMemo, useState } from 'react'
// 引入 diff 构建与统计工具。
import { buildDiffFile, getDiffStats } from './buildDiffFile'
// 引入 review 专用样式，extend 条使用 diff CSS 变量。
import './diffReview.css'
// 引入单行 review widget（仅编辑态）。
import { ReviewWidgetLine } from './ReviewWidgetLine'
// 引入已保存 review 的原生 extend 渲染。
import { SavedReviewExtendLine } from './SavedReviewExtendLine'
// 引入 extendData 类型与追加函数。
import { appendReviewExtendData, type ReviewExtendData } from './reviewExtend'
// 引入演示样例源码。
import { newCounterSource, oldCounterSource } from './sampleSource'
import HunkOnlyDemo from './HunkOnlyDemo'
// 引入组件默认样式，呈现 GitHub 风格 diff。
import '@git-diff-view/react/styles/diff-view.css'

// 主界面：展示 GitHub 风格 diff，并提供常见 review 控件。
const App: FC = () => {
  const [demoMode, setDemoMode] = useState<'file' | 'hunk'>('file')
  // 当前视图模式：分栏或 unified。
  const [viewMode, setViewMode] = useState<DiffModeEnum>(DiffModeEnum.Split)
  // 是否使用暗色主题。
  const [darkTheme, setDarkTheme] = useState(false)
  // 是否开启语法高亮。
  const [highlight, setHighlight] = useState(true)
  // 是否显示行内 widget（类似 PR review 展开区）。
  const [widgetEnabled, setWidgetEnabled] = useState(true)
  // 已保存 review，走库原生 extendData 机制渲染。
  const [extendData, setExtendData] = useState<ReviewExtendData>({
    oldFile: {},
    newFile: {},
  })

  // 视图模式、主题变化时重新构建 diff 实例。
  const diffFile = useMemo(
    () =>
      buildDiffFile({
        oldContent: oldCounterSource,
        newContent: newCounterSource,
        theme: darkTheme ? 'dark' : 'light',
      }),
    [darkTheme],
  )

  // 从 diff 实例读取增删行统计。
  const stats = useMemo(() => getDiffStats(diffFile), [diffFile])

  // Save 后写入 extendData，由 renderExtendLine 以原生条状展示。
  const saveReview = (
    side: Parameters<typeof appendReviewExtendData>[1],
    lineNumber: number,
    text: string,
  ) => {
    setExtendData((prev) => appendReviewExtendData(prev, side, lineNumber, text))
  }

  // 渲染整个 demo 页面。
  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: '0 auto' }}>
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <Segmented
          value={demoMode}
          options={[
            { label: '双文本生成 diff', value: 'file' },
            { label: '只传 hunk', value: 'hunk' },
          ]}
          onChange={(value) => setDemoMode(value as 'file' | 'hunk')}
        />

        {demoMode === 'file' ? (
          <Card title="@git-diff-view/react 演示">
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <Typography.Paragraph type="secondary">
                对比 Counter.tsx 的两个版本。Save 后 review 会以库原生 extend 条挂在对应代码行下方。
              </Typography.Paragraph>

              <Space wrap>
                <Segmented
                  value={viewMode}
                  options={[
                    { label: 'Split 分栏', value: DiffModeEnum.Split },
                    { label: 'Unified 单列', value: DiffModeEnum.Unified },
                  ]}
                  onChange={(value) => setViewMode(value as DiffModeEnum)}
                />
                <Space>
                  <span>暗色主题</span>
                  <Switch checked={darkTheme} onChange={setDarkTheme} />
                </Space>
                <Space>
                  <span>语法高亮</span>
                  <Switch checked={highlight} onChange={setHighlight} />
                </Space>
                <Space>
                  <span>Review Widget</span>
                  <Switch checked={widgetEnabled} onChange={setWidgetEnabled} />
                </Space>
              </Space>

              <Typography.Text>
                +{stats.additions} / -{stats.deletions}，共 {stats.totalLines} 行参与 diff
              </Typography.Text>

              <DiffView
                diffFile={diffFile}
                diffViewMode={viewMode}
                diffViewTheme={darkTheme ? 'dark' : 'light'}
                diffViewHighlight={highlight}
                diffViewWrap={false}
                diffViewAddWidget={widgetEnabled}
                extendData={extendData}
                onAddWidgetClick={() => undefined}
                renderWidgetLine={({ side, lineNumber, onClose }) => (
                  <ReviewWidgetLine
                    onSave={(text) => saveReview(side, lineNumber, text)}
                    onClose={onClose}
                  />
                )}
                renderExtendLine={({ data }) => <SavedReviewExtendLine data={data} />}
              />
            </Space>
          </Card>
        ) : (
          <HunkOnlyDemo />
        )}
      </Space>
    </div>
  )
}

// 导出 App 供入口文件挂载。
export default App
