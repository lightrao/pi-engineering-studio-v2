# 更换模型，不改变团队

[English](../en/customization.md) · [首页](../../README.zh-CN.md)

1. 先认证服务商。运行 `pi --list-models` 并在 Pi 中检查 `/model`，找出可用、支持工具的服务商和准确型号。主模型和员工模型分别选择。
2. 保留默认配置时，连接 OpenRouter 后运行 `pi --list-models deepseek-v4.1-flash-1214`。文件中写了型号，不代表服务商一定可用。
3. 更换时只改 [scout](../../.pi/agents/scout.md)、[worker](../../.pi/agents/worker.md)、[evaluator](../../.pi/agents/evaluator.md) 各自的 `model:`。用 `/` 拼接服务商列与模型列，保留型号内部的斜杠。不要在这里写密钥。
4. 重启 Pi，检查 `/agents`，重做[首次任务](../../README.zh-CN.md#第一次使用)。

**回退发生在模型解析阶段。** [Subagents 0.27.0](https://github.com/tintinweb/pi-subagents/blob/v0.27.0/src/model-resolver.ts) 会优先匹配指定型号，也可能在其他已认证服务商中匹配。角色文件里的型号仍无法解析时，[派工逻辑](https://github.com/tintinweb/pi-subagents/blob/v0.27.0/src/index.ts#L2221-L2228)沿用主模型。实际服务商与费用可能变化；这不保证 API 请求超时后自动切换。
