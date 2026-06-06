// 引入 SplitSide 与 DiffView props 类型。
import { SplitSide, type DiffViewProps } from '@git-diff-view/react'

// extendData 结构：每行可挂多条 review 文案。
export type ReviewExtendData = NonNullable<DiffViewProps<string[]>['extendData']>

// 根据 side 映射到 extendData 的 oldFile / newFile。
export const getReviewSideKey = (side: SplitSide): 'oldFile' | 'newFile' =>
  side === SplitSide.old ? 'oldFile' : 'newFile'

// Save 后追加一条 review 到 extendData，供 renderExtendLine 原生渲染。
export const appendReviewExtendData = (
  prev: ReviewExtendData | undefined,
  side: SplitSide,
  lineNumber: number,
  text: string,
): ReviewExtendData => {
  // 当前 side 对应的文件侧 key。
  const sideKey = getReviewSideKey(side)
  // 当前侧已有 extend 数据。
  const prevSide = prev?.[sideKey] ?? {}
  // 当前行已有 review 列表。
  const prevLineData = prevSide[lineNumber]?.data ?? []

  // 返回新的 extendData，保留其它行与其它侧数据。
  return {
    ...prev,
    [sideKey]: {
      ...prevSide,
      [lineNumber]: {
        data: [...prevLineData, text],
      },
    },
  }
}
