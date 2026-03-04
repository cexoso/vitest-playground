import { describe, it, expect } from "vitest";
import { DemoService as DemoServiceWithAbsolutePath } from "src/demo";
import { DemoService as DemoServiceWithRelativePath } from "./src/demo";

describe("vitest 3.1.1 版本存在 bug", () => {
  it("当使用如 src/demo 这样的路径去依赖模块时，模块与相对路径的方式依赖的不是同一个实例", async () => {
    expect(DemoServiceWithAbsolutePath).not.eq(DemoServiceWithRelativePath);
  });
});
