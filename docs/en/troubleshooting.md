# Troubleshooting

[中文](../zh-CN/troubleshooting.md) · [Home](../../README.md)

| Symptom | First check |
|---|---|
| Local model times out | Check the configured port and run `ollama list` on the server. Make sure the model is installed, then try a short request before delegating. Check available memory and the context limit. |
| Template returns 404 | Sign in with an account that has access. Use your copy's URL after creation. |
| Pi or Node not found | Check [PATH and versions](environment.md). For npm connection resets, check the registry and retry without disabling TLS verification. |
| No `Agent` tool or missing roles | Start Pi from the root, check project trust and `pi list`. Check `/agents` for the project source. Personal roles can also appear. Restart after edits. |
| Model not available or unexpectedly different | Check provider credentials, `pi --list-models`, `/model` and all three role files. [Switch to an available model](customization.md). Don't rely on fallback. |
| Child starts but never replies | Inspect the run in `/agents`. Ask for foreground execution (`run_in_background: false`). Check quotas, errors and pending approvals before retrying. |
| No MCP tools | For the first task, skip them. Otherwise review [tools](tools.md), `/mcp-adapter` and server approvals. After changes, use `/mcp-adapter reconnect serena` or `/mcp-adapter reconnect codegraph`. |
| Text works, symbols fail | Check language, language server and its dependencies. A blocked download is not evidence that the code is wrong. |
| CodeGraph says no index | Verify `projectPath` points to the indexed product, not the studio root. |
| Validator fails after customization | Compare against [the checks](../../scripts/validate.mjs). Distinguish an intentional change in policy from a missing file. The script never repairs files. |

For help, share versions, the smallest failing step and redacted output. Never paste credentials or private transcripts.
