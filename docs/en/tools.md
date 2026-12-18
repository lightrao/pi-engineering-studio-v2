# Tools and permissions

[中文](../zh-CN/tools.md) · [Home](../../README.md)

Start with Pi's files, shell, `grep`, `find`, `ls`, `codemode` and `tool_search`. Skip this setup until you have code worth indexing. Missing optional extensions can produce warnings; check the actual child result.

## Optional services

Review [project commands](../../.pi/mcp-adapter.json) first. If you choose to install extensions for your Pi user, these are the reference versions (not bundled):

```sh
pi install npm:pi-mcp-adapter@7.0.1
pi install npm:pi-web-access@0.49.0
```

Web is independent. Only install what you need. Check `pi list` before and after. If a service is unwanted, set its `disabled` field to `true` before launching the adapter; this deliberately departs from the validator's two-service baseline.

- **Serena:** install [Serena 2.1.0](https://github.com/oraios/serena/tree/v2.1.0) and check `serena --version`. In [project.yml](../../.serena/project.yml), choose a unique project name and replace `bash` with the language servers for your product. They may download dependencies. Start with `mcp__serena__search_for_pattern` on `workspace/README.md`; text search doesn't prove symbol support.
- **CodeGraph:** after reviewing the [1.6.5 CLI](https://github.com/colbymchenry/codegraph/tree/v1.6.5), run `(cd workspace && npx -y @colbymchenry/codegraph@1.6.5 init --local-only)` only on code you intend to index. Ask `mcp__codegraph__codegraph_explore` about a known function and pass the absolute path to `workspace/` as `projectPath`. Verify file and line. One tool is the entire MCP interface.

Restart Pi at the repository root, review each server approval separately and check `/mcp-adapter`. Under [Adapter 7.0.1](https://github.com/nicobailon/pi-mcp-adapter/blob/v7.0.1/docs/tools.md#codemode-and-tool_search), `directTools: false` leaves cached tools discoverable through `tool_search` as `mcp__<server>__<tool>`. Ask for one exact name with limit 1, then call it. Discovery may connect to fetch metadata. It is not proof of successful execution.

## Boundaries

All roles have write and shell tools. Child MCP selectors cover the two engineering services, including mutating operations. Children deny generic `mcp` and named Notion tools. These filters do not isolate credentials or network access. Use a separate OS account or sandbox without secrets for sensitive work. No service approval authorizes publishing, sending private code or using production data.
