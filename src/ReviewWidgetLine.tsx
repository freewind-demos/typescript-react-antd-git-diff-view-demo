// 引入 antd 按钮与输入组件。
import { Button, Input, Space, Typography } from 'antd'
// 引入 React hooks 与 FC 类型。
import { FC, useState } from 'react'

// ReviewWidgetLine 组件 props。
export type ReviewWidgetLineProps = {
  // 保存回调：写入 extendData 并由库渲染原生 extend 条。
  onSave: (text: string) => void
  // 收起 widget 编辑区。
  onClose: () => void
}

// widget 只负责编辑；Save 后关闭，展示交给 renderExtendLine。
export const ReviewWidgetLine: FC<ReviewWidgetLineProps> = ({ onSave, onClose }) => {
  // 编辑中的 draft 文案。
  const [draft, setDraft] = useState('')

  // 提交 Save：写入 extendData 并关闭 widget。
  const handleSave = () => {
    // 空内容不允许保存。
    const text = draft.trim()
    if (!text) {
      return
    }

    // 交给父组件写入 extendData。
    onSave(text)
    // 关闭 widget，让下方 extend 条接管展示。
    onClose()
    // 清空 draft，方便下次在同位置继续添加。
    setDraft('')
  }

  // 渲染 widget 编辑条。
  return (
    <div className="diff-review-widget-bar">
      <Space direction="vertical" style={{ width: '100%' }}>
        <Typography.Text strong>添加 Review 备注</Typography.Text>
        <Input.TextArea
          rows={3}
          value={draft}
          placeholder="输入 review 意见..."
          onChange={(event) => setDraft(event.target.value)}
        />
        <Space>
          <Button type="primary" disabled={!draft.trim()} onClick={handleSave}>
            Save
          </Button>
          <Button onClick={onClose}>取消</Button>
        </Space>
      </Space>
    </div>
  )
}
