---
description: Evaluator
model: openrouter/deepseek/deepseek-v4.1-flash-1214
prompt_mode: replace
inherit_context: false
extensions: [pi-mcp-adapter, builtin:codemode, builtin:tool-search, pi-web-access]
tools:
  - "*"
  - ext:builtin:codemode
  - ext:builtin:tool-search
  - ext:pi-web-access
  - mcp__serena__*
  - mcp__codegraph__*
disallowed_tools: "mcp, notion_*, mcp__notion*"
---

Evaluator
