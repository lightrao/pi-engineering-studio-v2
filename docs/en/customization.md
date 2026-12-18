# Change the model without changing the team

[中文](../zh-CN/customization.md) · [Home](../../README.md)

1. Authenticate your provider. Run `pi --list-models` and check `/model` in Pi. Find an available tool-capable provider and exact model ID. The main model and child models are separate choices.
2. To keep the defaults, check `pi --list-models deepseek-v4.1-flash-1214` after connecting OpenRouter. A name in a file is not evidence that the provider will serve it.
3. To switch, edit only `model:` in [scout](../../.pi/agents/scout.md), [worker](../../.pi/agents/worker.md) and [evaluator](../../.pi/agents/evaluator.md). Join the provider and model columns with `/`, preserving any slashes in the model ID. For example, **only if listed locally**, `model: ollama/qwen3.5:9b`. Never put API keys here.
4. Restart Pi, inspect `/agents`, then repeat the [first task](../../README.md#first-five-minutes). The offline validator checks the model field's shape, not provider access.

For local inference, run your own tool-capable server. Here is a Pi provider example for an existing Ollama server with that model installed. Merge this entry into `providers` in your personal `~/.pi/agent/models.json`; do not overwrite other providers. The placeholder is for an unauthenticated local server only.

```json
{"providers":{"ollama":{"baseUrl":"http://127.0.0.1:11434/v1","api":"openai-completions","apiKey":"ollama","models":[{"id":"qwen3.5:9b","contextWindow":16384,"maxTokens":3000}]}}}
```

Match the port and limits to your server. See [Pi's model guide](https://github.com/earendil-works/pi/blob/v1.10.0/packages/coding-agent/docs/models.md). Change one setting at a time; upgrades may require updating the template's checks.
