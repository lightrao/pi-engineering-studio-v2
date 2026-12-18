# 工具与权限

[English](../en/tools.md) · [首页](../../README.zh-CN.md)

先用 Pi 的文件工具、终端、`grep`、`find`、`ls`、`codemode` 和 `tool_search`。没有产品代码时可先跳过索引。缺少可选扩展时可能出现警告，要看实际员工结果。

## 可选服务

先审查[服务命令](../../.pi/mcp-adapter.json)。如果决定给个人 Pi 安装扩展，以下是参考版本（模板不包含）：

```sh
pi install npm:pi-mcp-adapter@7.0.1
pi install npm:pi-web-access@0.49.0
```

Web 独立可选。按需安装，前后用 `pi list` 核对。不希望启动某项服务时，在启动 Adapter 前将该服务的 `disabled` 改为 `true`；这会有意偏离检查脚本的双服务基线。

- **Serena：** 安装 [Serena 2.1.0](https://github.com/oraios/serena/tree/v2.1.0)，检查 `serena --version`。在 [project.yml](../../.serena/project.yml) 中设置唯一项目名，将 `bash` 换成产品所需语言服务器。语言服务可能下载依赖。先用 `mcp__serena__search_for_pattern` 搜索 `workspace/README.md`；文本搜索不代表语义分析正常。
- **CodeGraph：** 核对 [1.6.5 CLI](https://github.com/colbymchenry/codegraph/tree/v1.6.5) 后，仅对想索引的产品代码执行 `(cd workspace && npx -y @colbymchenry/codegraph@1.6.5 init --local-only)`。让 `mcp__codegraph__codegraph_explore` 查询已知函数，把 `workspace/` 的绝对路径作为 `projectPath`，核对文件和行号。一个工具就是完整 MCP 接口。

在根目录重启 Pi，分别审阅服务批准请求，使用 `/mcp-adapter` 查看状态。[Adapter 7.0.1](https://github.com/nicobailon/pi-mcp-adapter/blob/v7.0.1/docs/tools.md#codemode-and-tool_search) 下，`directTools: false` 仍让 `tool_search` 按 `mcp__<服务>__<工具>` 找到缓存工具。先按完整名称搜索，限制 1 项，再实际调用。首次发现可能连接服务读取元数据，能搜到不代表能用。

## 边界

员工有写文件和终端能力。两个服务的工具范围包括可修改内容的操作。员工禁止使用通用 `mcp` 和指定的 Notion 工具，但这不隔离凭据和网络。敏感工作请使用无私人凭据的独立账号或沙箱。批准服务不代表授权发布、外发私有代码或访问生产数据。
