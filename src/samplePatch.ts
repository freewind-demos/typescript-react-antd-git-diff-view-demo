// 演示用 patch：模拟服务端仅返回 git diff hunk，不附带原文件全文。
export const counterPatchHunks = [
  `diff --git a/Counter.tsx b/Counter.tsx
index 1111111..2222222 100644
--- a/Counter.tsx
+++ b/Counter.tsx
@@ -1,12 +1,14 @@
 import { FC, useState } from 'react'
 
-// 旧版：只有加号按钮。
+// 新版：支持加减与重置。
 export const Counter: FC = () => {
   const [count, setCount] = useState(0)
 
   return (
-    <div>
+    <section>
       <p>Count: {count}</p>
+      <button onClick={() => setCount(count - 1)}>-1</button>
       <button onClick={() => setCount(count + 1)}>+1</button>
-    </div>
+      <button onClick={() => setCount(0)}>Reset</button>
+    </section>
   )
 }
`,
]
