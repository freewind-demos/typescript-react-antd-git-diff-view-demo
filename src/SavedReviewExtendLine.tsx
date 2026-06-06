// 引入 React FC 类型。
import { FC } from 'react'

// SavedReviewExtendLine 组件 props。
export type SavedReviewExtendLineProps = {
  // 当前行已保存的 review 文案列表。
  data: string[]
}

// 用库原生 extend 行渲染已保存 review，视觉上与 diff 一体。
export const SavedReviewExtendLine: FC<SavedReviewExtendLineProps> = ({ data }) => {
  // 无数据时不渲染 extend 行内容。
  if (!data.length) {
    return null
  }

  // 渲染贴近 GitHub inline comment 的条状区域。
  return (
    <div className="diff-review-extend-bar">
      {data.map((text, index) => (
        <div key={index} className="diff-review-extend-item">
          {text}
        </div>
      ))}
    </div>
  )
}
