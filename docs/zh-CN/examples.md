# 第一个小应用

[English](../en/examples.md) · [首页](../../README.zh-CN.md)

从空白副本开始，每次发送一段。执行命令前先检查改动和生成代码。除模型推理外，这些任务不需要网络、额外依赖、MCP 或 Git 写操作。

**1 · 调查**

> Sophia，请 Scout 阅读 workspace/README.md，列出 workspace/ 中的文件。确认 counter.mjs 是否已存在。不要修改任何内容。

新副本应有标题 `# Workspace`，没有计分器。如果已有产品，先停下确认。

**2 · 实现**

> 请 Worker 只创建 workspace/counter.mjs 和 workspace/counter.test.mjs。导出从零计分的函数 score(actions)。'+' 加一，'-' 减一但不低于零，'reset' 清零，未知动作抛错。只用 Node 内置模块。在根目录运行 node --test workspace/counter.test.mjs 并汇报，不提交。

应看到 Worker 完成、两个新文件。读完代码后自己再运行 `node --test workspace/counter.test.mjs`。

也要检查测试本身。用 `node:test` 和 `node:assert/strict`，例如 `score(['+', '-'])` 应等于 `0`，`assert.throws(() => score(['?']))` 验证未知动作。如果测试要求 `'+'` 抛错，该修的是测试，不是产品。

**3 · 独立验证**

> 请 Evaluator 检查变更，包括新增文件。独立验证零下限、重置和未知动作。不要改实现或测试。给出命令、观察和未覆盖项。

在根目录额外试一次：

```sh
node --input-type=module -e "import {score} from './workspace/counter.mjs'; console.log(score(['-','+','reset','+']))"
```

预期 `1`。单个样例通过不代表全部规则都正确。

**4 · 修复缺陷**

> 如果发现失败案例，请 Worker 先补失败的回归测试，只修改计分器文件。修复后让 Evaluator 重放原始场景。

对照前后的 `git status --short`，保留失败证据，不要只看最后一次通过的结果。
