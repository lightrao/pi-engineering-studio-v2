# Change the model without changing the team

[中文](../zh-CN/customization.md) · [Home](../../README.md)

1. Authenticate your provider. Run `pi --list-models` and check `/model` in Pi. Find an available tool-capable provider and exact model ID. The main model and child models are separate choices.
2. To keep the defaults, check `pi --list-models deepseek-v4.1-flash-1214` after connecting OpenRouter. A name in a file is not evidence that the provider will serve it.
3. To switch, edit only `model:` in [scout](../../.pi/agents/scout.md), [worker](../../.pi/agents/worker.md) and [evaluator](../../.pi/agents/evaluator.md). Join the provider and model columns with `/`, preserving any slashes in the model ID. Never put API keys here.
4. Restart Pi, check `/agents`, and repeat the [first task](../../README.md#first-five-minutes).

**Fallback happens during model resolution.** [Subagents 0.27.0](https://github.com/tintinweb/pi-subagents/blob/v0.27.0/src/model-resolver.ts) prefers the requested model but can match another authenticated provider. If the role file’s model still cannot be resolved, [dispatch](https://github.com/tintinweb/pi-subagents/blob/v0.27.0/src/index.ts#L2221-L2228) keeps the parent model. Provider and price may change. This does not guarantee failover after an API timeout.
