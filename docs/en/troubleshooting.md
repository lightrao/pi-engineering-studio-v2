# Troubleshooting

[中文](../zh-CN/troubleshooting.md) · [Home](../../README.md)

| Symptom | First check |
|---|---|
| Extension tools missing | Check scope with `pi list`, then check enablement and loading errors. Restart and [check tools](tools.md) in a fresh child session. |
| Template returns 404 | Sign in with an account that has access. Use your copy's URL after creation. |
| Pi or Node not found | Check [PATH and versions](environment.md). For npm connection resets, check the registry and retry without disabling TLS verification. |
| No `Agent` tool or missing roles | Start Pi from the root, check project trust and `pi list`. Check `/agents` for the project source. Personal roles can also appear. Restart after edits. |
| Model not available or unexpectedly different | Check provider credentials, `pi --list-models`, `/model` and all three role files. [Switch to an available model](customization.md). Check resolution fallback. |
| Child starts but never replies | Inspect the run in `/agents`. Ask for foreground execution (`run_in_background: false`). Check quotas, errors and pending approvals before retrying. |
| Parent succeeds but a child reports `project server approval required` | [Approve each service in this copy](tools.md#verify-services-in-a-new-copy), then retry in a fresh child session. |
| No MCP tools | For the first task, skip them. Otherwise review [tools](tools.md), `/mcp-adapter` and server approvals. After changes, use `/mcp-adapter reconnect serena` or `/mcp-adapter reconnect codegraph`. |
| Text works, symbols fail | Check language, language server and its dependencies. A blocked download is not evidence that the code is wrong. |
| CodeGraph says no index | Verify `projectPath` points to the indexed product, not the studio root. |
| Validator fails after customization | Compare against [the checks](../../scripts/validate.mjs). Check the reported JSON, package declaration or path. The script never repairs files. |

For help, share versions, the smallest failing step and redacted output. Never paste credentials or private transcripts.
