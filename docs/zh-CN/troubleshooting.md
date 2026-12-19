# 常见问题

[English](../en/troubleshooting.md) · [首页](../../README.zh-CN.md)

| 现象 | 优先检查 |
|---|---|
| 扩展工具不可见 | 用 `pi list` 核对安装范围，再检查扩展是否启用、是否有加载错误。重启后在新员工会话中[核对工具](tools.md)。 |
| 模板返回 404 | 使用有权限的账号登录，创建后访问自己的仓库地址。 |
| 找不到 Pi 或 Node | 检查 [PATH 和版本](environment.md)。npm 连接中断时检查源并重试，不要关闭 TLS 验证。 |
| 没有 `Agent` 工具或员工缺失 | 从根目录启动，检查项目信任和 `pi list`。用 `/agents` 确认角色来源，也可能显示个人角色。修改后重启。 |
| 模型不可用或型号不对 | 核对凭据、`pi --list-models`、`/model` 和三个岗位文件。[切换到可用模型](customization.md)，了解解析时的回退。 |
| 员工启动却没结果 | 在 `/agents` 查看任务。要求前台运行（`run_in_background: false`）。重试前检查额度、错误与待批准操作。 |
| 主管能用，员工提示 `project server approval required` | 在当前副本中[分别批准服务](tools.md#在新副本中验证服务)，然后新建员工会话重试。 |
| 没有 MCP 工具 | 首个任务可以跳过。需要时核对[工具说明](tools.md)、`/mcp-adapter` 与服务授权。变更后使用 `/mcp-adapter reconnect serena` 或 `/mcp-adapter reconnect codegraph`。 |
| 能搜索文本但不能分析符号 | 检查项目语言、语言服务器及依赖。下载受阻不代表产品代码有错。 |
| CodeGraph 找不到索引 | 确认 `projectPath` 指向已建索引的产品目录，不是工作室根目录。 |
| 定制后校验失败 | 对照[检查脚本](../../scripts/validate.mjs)，按错误提示检查 JSON、包声明和文件路径。脚本不会自动修复。 |

反馈时提供版本、最小复现步骤和脱敏结果。不要发送密钥或私人会话。
