# 更换模型，不改变团队

[English](../en/customization.md) · [首页](../../README.zh-CN.md)

1. 先认证服务商。运行 `pi --list-models` 并在 Pi 中检查 `/model`，找出可用、支持工具的服务商和准确型号。主模型和员工模型分别选择。
2. 保留默认配置时，连接 OpenRouter 后运行 `pi --list-models deepseek-v4.1-flash-1214`。文件中写了型号，不代表服务商一定可用。
3. 更换时只改 [scout](../../.pi/agents/scout.md)、[worker](../../.pi/agents/worker.md)、[evaluator](../../.pi/agents/evaluator.md) 各自的 `model:`。用 `/` 拼接服务商列与模型列，保留型号内部的斜杠。例如**仅在本机已列出时**使用 `model: ollama/qwen3.5:9b`。不要在这里写密钥。
4. 重启 Pi，核对 `/agents`，重做[首次任务](../../README.zh-CN.md#第一次使用)。离线脚本检查字段格式，不核验服务商访问权。

本地推理需要支持工具调用的服务。如果已有 Ollama 且装好了示例模型，可在个人 `~/.pi/agent/models.json` 的 `providers` 中合并以下配置，不要覆盖其他服务商。占位密钥仅适用于无认证的本地服务。

```json
{"providers":{"ollama":{"baseUrl":"http://127.0.0.1:11434/v1","api":"openai-completions","apiKey":"ollama","models":[{"id":"qwen3.5:9b","contextWindow":16384,"maxTokens":3000}]}}}
```

端口和上下文限制应匹配本机服务。参阅 [Pi 模型指南](https://github.com/earendil-works/pi/blob/v1.10.0/packages/coding-agent/docs/models.md)。一次只改一项，升级时也需复核模板的检查规则。
