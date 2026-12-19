# Tools and permissions

[中文](../zh-CN/tools.md) · [Home](../../README.md)

Start with Pi's files, shell, `grep`, `find`, `ls`, `codemode` and `tool_search`. Skip this setup until you have code worth indexing.

The roles use `extensions: true` and `tools: "*"`: load enabled extensions, expose all built-in tools and avoid an extension tool allowlist. Adding an extension normally needs no role edits. Trust, resource filters, authentication and connections still matter.

## Optional services

**Before installing:** the studio uses the adapter for on-demand connections. On a normal first start it adds `-builtin:mcp` to `extensions` in the user’s `~/.pi/agent/settings.json`, affecting other projects. After uninstalling, re-enable built-in MCP with `pi config` to restore it. [Adapter documentation](https://github.com/nicobailon/pi-mcp-adapter/blob/v7.0.1/docs/configuration.md).

Review [project commands](../../.pi/mcp-adapter.json) first. If you choose to install extensions for your Pi user, these are the reference versions (not bundled):

```sh
pi install npm:pi-mcp-adapter@7.0.1
pi install npm:pi-web-access@0.49.0
```

Both commands install at user scope. Web works without the adapter. Check `pi list` before and after. Set `disabled` to `true` for any unwanted server before starting the adapter.

Restart Pi and ask Scout to list visible Web tools in a fresh session. Dynamic activation may initially show only `web_enable`. If network use is authorized, ask it to fetch a public page with a Web tool and verify the title and tool result.

- **Serena:** install [Serena 2.1.0](https://github.com/oraios/serena/tree/v2.1.0) and check `serena --version`. [First launch](getting-started.md) uses the root folder name for Serena. If two copies share that name, give one a unique name in [project.yml](../../.serena/project.yml). Replace `bash` with the language servers for your product. They may download dependencies. Start with `mcp__serena__search_for_pattern` on `workspace/README.md`; text search doesn't prove symbol support.
- **CodeGraph:** after reviewing the [1.6.5 CLI](https://github.com/colbymchenry/codegraph/tree/v1.6.5), run `(cd workspace && npx -y @colbymchenry/codegraph@1.6.5 init --local-only)` only on code you intend to index. Ask `mcp__codegraph__codegraph_explore` about a known function and pass the absolute path to `workspace/` as `projectPath`. Verify file and line.

## Verify services in a new copy

Project trust and MCP server approval are separate. Approvals are tied to the project path and server definition; Git does not copy them. Start interactive `pi` in the new root, review and approve Serena and CodeGraph individually as needed, then check `/mcp-adapter`. A temporary allowance in the parent session may not reach children. Have Worker and Evaluator run the respective queries above and check the results.

On first launch, Serena 2.1.0 may expand `.serena/project.yml` with defaults and comments even for a search. Review `git diff -- .serena/project.yml` before committing and keep your own settings.

Under [Adapter 7.0.1](https://github.com/nicobailon/pi-mcp-adapter/blob/v7.0.1/docs/tools.md#codemode-and-tool_search), `directTools: false` leaves cached tools discoverable through `tool_search` as `mcp__<server>__<tool>`. Ask for one exact name with limit 1, then call it. Discovery may connect to fetch metadata. It is not proof of successful execution.

## Boundaries

Roles can write files, run shell commands and potentially access personal services and Serena editing tools. Sharing tools does not isolate credentials or the network. Use a separate OS account or sandbox without secrets for sensitive work. No service approval authorizes publishing, sending private code or using production data.
