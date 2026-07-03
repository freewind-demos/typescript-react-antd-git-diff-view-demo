import { DiffModeEnum, DiffView } from '@git-diff-view/react'
import { Card, Space, Switch, Typography } from 'antd'
import { FC, useMemo, useState } from 'react'
import { counterPatchHunks } from './samplePatch'

const HunkOnlyDemo: FC = () => {
  const [viewMode, setViewMode] = useState<DiffModeEnum>(DiffModeEnum.Split)
  const [darkTheme, setDarkTheme] = useState(false)
  const [highlight, setHighlight] = useState(true)

  const data = useMemo(
    () => ({
      oldFile: {
        fileName: 'Counter.tsx',
        fileLang: 'tsx',
      },
      newFile: {
        fileName: 'Counter.tsx',
        fileLang: 'tsx',
      },
      hunks: counterPatchHunks,
    }),
    [],
  )

  return (
    <Card title="Patch Only 演示">
      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <Typography.Paragraph type="secondary">
          这里只传 hunks + 文件名/语言，不传 old/new content。适合后端已产出 patch 的场景。
        </Typography.Paragraph>

        <Space wrap>
          <Typography.Text>视图</Typography.Text>
          <Switch
            checked={viewMode === DiffModeEnum.Unified}
            checkedChildren="Unified"
            unCheckedChildren="Split"
            onChange={(checked) =>
              setViewMode(checked ? DiffModeEnum.Unified : DiffModeEnum.Split)
            }
          />
          <Typography.Text>暗色主题</Typography.Text>
          <Switch checked={darkTheme} onChange={setDarkTheme} />
          <Typography.Text>语法高亮</Typography.Text>
          <Switch checked={highlight} onChange={setHighlight} />
        </Space>

        <DiffView
          data={data}
          diffViewMode={viewMode}
          diffViewTheme={darkTheme ? 'dark' : 'light'}
          diffViewHighlight={highlight}
          diffViewWrap={false}
        />
      </Space>
    </Card>
  )
}

export default HunkOnlyDemo
