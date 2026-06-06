// 演示用的旧版 Counter 组件源码。
export const oldCounterSource = `import { FC, useState } from 'react'

// 旧版：只有加号按钮。
export const Counter: FC = () => {
  const [count, setCount] = useState(0)

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </div>
  )
}
`

// 演示用的新版 Counter 组件源码。
export const newCounterSource = `import { FC, useState } from 'react'

// 新版：支持加减与重置。
export const Counter: FC = () => {
  const [count, setCount] = useState(0)

  return (
    <section>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </section>
  )
}
`
