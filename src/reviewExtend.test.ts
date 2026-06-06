// 引入 Vitest 断言工具。
import { describe, expect, it } from 'vitest'
// 引入 SplitSide 枚举。
import { SplitSide } from '@git-diff-view/react'
// 引入 extendData 追加函数。
import { appendReviewExtendData } from './reviewExtend'

// 测试 extendData 追加逻辑，确保 Save 后数据结构符合库要求。
describe('appendReviewExtendData', () => {
  // 验证 Save 后 extendData 快照结构稳定。
  it('appends review text to the correct side and line', () => {
    // 第一次 Save。
    const first = appendReviewExtendData(undefined, SplitSide.new, 8, '建议抽组件')

    // 同一行第二次 Save，应追加而不是覆盖。
    const second = appendReviewExtendData(first, SplitSide.new, 8, '命名再清晰些')

    // 用 inline snapshot 锁定 extendData 结构。
    expect(second).toMatchInlineSnapshot(`
      {
        "newFile": {
          "8": {
            "data": [
              "建议抽组件",
              "命名再清晰些",
            ],
          },
        },
      }
    `)
  })
})
