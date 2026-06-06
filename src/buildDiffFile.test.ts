// 引入 Vitest 断言工具。
import { describe, expect, it } from 'vitest'
// 引入 diff 构建与统计函数。
import { buildDiffFile, getDiffStats } from './buildDiffFile'
// 引入演示用的样例源码。
import { newCounterSource, oldCounterSource } from './sampleSource'

// 测试 diff 构建逻辑，确保样例数据稳定。
describe('buildDiffFile', () => {
  // 验证样例 diff 的增删行统计。
  it('returns stable stats for the sample counter diff', () => {
    // 用旧版与新版 Counter 源码生成 diff。
    const file = buildDiffFile({
      oldContent: oldCounterSource,
      newContent: newCounterSource,
    })

    // 读取统计结果。
    const stats = getDiffStats(file)

    // 用 inline snapshot 锁定统计值，防止样例或库行为意外变化。
    expect(stats).toMatchInlineSnapshot(`
      {
        "additions": 5,
        "deletions": 3,
        "totalLines": 16,
      }
    `)
  })
})
