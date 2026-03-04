这个仓库用于复现一个 vitest 上的怪异行为

# install

`pnpm i`

# test

运行 `npm run test`，你可以看到一个成功的用例, 在 index.spec.ts 中

在 vitest@3.11.0 版本中，下面两个引用被认为是两个不同的实例

```typescript
import { DemoService as DemoServiceWithAbsolutePath } from "src/demo";
import { DemoService as DemoServiceWithRelativePath } from "./src/demo";
```

该行为在 vitest@4.0.18 表现不同，4.0.18 不再默认允许 src/demo 这样的依赖导入
