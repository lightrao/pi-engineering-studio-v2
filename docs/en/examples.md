# Build your first small app

[中文](../zh-CN/examples.md) · [Home](../../README.md)

Use a fresh copy. Paste one request at a time. Inspect changes and generated code before running commands. No network, dependencies, MCP or Git writes are needed for these tasks beyond model inference.

**1 · Investigate**

> Sophia, ask Scout to read workspace/README.md and list existing files in workspace/. Report whether counter.mjs is already taken. No changes.

Expect the heading `# Workspace` and no counter in a fresh copy. Stop if a product already exists.

**2 · Implement**

> Ask Worker to create only workspace/counter.mjs and workspace/counter.test.mjs. Export a function score(actions) starting at zero. '+' adds one, '-' subtracts without going below zero, 'reset' clears the score. Unknown actions throw. Use Node built-ins only. Run node --test workspace/counter.test.mjs at the root and report results. No commits.

Expect a completed Worker run and two new files. Read them, then repeat `node --test workspace/counter.test.mjs` yourself.

Check the tests themselves: use `node:test` and `node:assert/strict`. For example, `score(['+', '-'])` must equal `0`, and `assert.throws(() => score(['?']))` exercises an unknown action. If the test expects `'+'` to throw, fix the test, not the product.

**3 · Verify independently**

> Ask Evaluator to review the diff including new files and run an independent check of the zero floor, reset and unknown actions. Don't modify the implementation or tests. Give the command, observation and any gap.

Check an extra case from the root:

```sh
node --input-type=module -e "import {score} from './workspace/counter.mjs'; console.log(score(['-','+','reset','+']))"
```

Expected: `1`. A passing example alone doesn't prove every rule.

**4 · Fix a bug**

> If a case fails, ask Worker for a failing regression test first. Change only the counter files. Give Evaluator the original scenario to replay after the fix.

Compare `git status --short` before and after. Keep the failure evidence, not just the last green result.
