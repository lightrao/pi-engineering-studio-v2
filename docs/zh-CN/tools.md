# 工具与权限

[English](../en/tools.md) · [首页](../../README.zh-CN.md)

先用 Pi 的文件工具、终端、`grep`、`find`、`ls`、`codemode` 和 `tool_search`。没有产品代码时可先跳过索引。

三个角色使用 `extensions: true` 和 `tools: "*"`：加载环境中启用的扩展，开放全部内置工具，不单列扩展工具白名单。以后新增扩展通常无需改角色文件。实际可用性仍取决于信任、资源过滤、认证和服务连接。

## 可选服务

**安装前注意：** 工作室用 Adapter 按需连接服务。它在常规首次启动时会向用户级 `~/.pi/agent/settings.json` 的 `extensions` 添加 `-builtin:mcp`，影响其他项目。卸载后如要恢复原生 MCP，用 `pi config` 重新启用内置 MCP。[官方说明](https://github.com/nicobailon/pi-mcp-adapter/blob/v7.0.1/docs/configuration.md)。

先审查[服务命令](../../.pi/mcp-adapter.json)。如果决定给个人 Pi 安装扩展，以下是参考版本（模板不包含）：

```sh
pi install npm:pi-mcp-adapter@7.0.1
pi install npm:pi-web-access@0.49.0
```

两条命令都是用户级安装，可独立选择。只装 Web 不需要 Adapter。安装前后用 `pi list` 核对。无需某个服务时，在启动 Adapter 前将其 `disabled` 设为 `true`。

重启 Pi，请 Scout 在新会话中只列出可见的 Web 工具。动态模式可能先只显示 `web_enable`。要验证调用，在允许联网后让它用 Web 工具读取一个公开页面，核对返回的标题和工具记录。

- **Serena：** 安装 [Serena 2.1.0](https://github.com/oraios/serena/tree/v2.1.0)，检查 `serena --version`。[首次启动](getting-started.md)时默认使用根目录名。若多个副本的目录同名，请在 [project.yml](../../.serena/project.yml) 中另取唯一名称。将 `bash` 换成产品所需语言服务器。语言服务可能下载依赖。先用 `mcp__serena__search_for_pattern` 搜索 `workspace/README.md`；文本搜索不代表语义分析正常。
- **CodeGraph：** 核对 [1.6.5 CLI](https://github.com/colbymchenry/codegraph/tree/v1.6.5) 后，仅对想索引的产品代码执行 `(cd workspace && npx -y @colbymchenry/codegraph@1.6.5 init --local-only)`。让 `mcp__codegraph__codegraph_explore` 查询已知函数，把 `workspace/` 的绝对路径作为 `projectPath`，核对文件和行号。

## 在新副本中验证服务

信任项目与批准 MCP 服务是两步。授权按项目路径和服务定义记录，不随 Git 复制。在新副本根目录启动交互式 `pi`，审查并分别批准需要的 Serena 和 CodeGraph，再用 `/mcp-adapter` 核对状态。主会话的临时许可不保证员工也能使用。请让 Worker 和 Evaluator 分别执行上面的查询，检查实际返回值。

Serena 2.1.0 首次启动可能把精简的 `.serena/project.yml` 展开为带默认值和注释的完整配置，即使只做搜索。提交前用 `git diff -- .serena/project.yml` 检查，保留自己的设置。

[Adapter 7.0.1](https://github.com/nicobailon/pi-mcp-adapter/blob/v7.0.1/docs/tools.md#codemode-and-tool_search) 下，`directTools: false` 仍让 `tool_search` 按 `mcp__<服务>__<工具>` 找到缓存工具。先按完整名称搜索，限制 1 项，再实际调用。首次发现可能连接服务读取元数据，能搜到不代表能用。

## 边界

员工可以写文件、执行终端命令，也可能使用个人服务和 Serena 的编辑功能。共享工具不隔离凭据或网络。敏感工作请使用无私人凭据的独立账号或沙箱。批准服务不代表授权发布、外发私有代码或访问生产数据。
