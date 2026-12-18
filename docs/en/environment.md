# Environment

[中文](../zh-CN/environment.md) · [Home](../../README.md)

| Need | What to prepare |
|---|---|
| Local work | Git, Node.js 22.19 or newer, npm, Pi and a tool-capable model. Run `git --version`, `node -v`, `npm -v`, `pi --version`. |
| Delegation | Pi installs [Subagents 0.27.0](https://github.com/tintinweb/pi-subagents/tree/v0.27.0) from [project settings](../../.pi/settings.json). The three models also need authentication and tool support. |
| GitHub | Browser access or authenticated `gh` for template creation. This does not authenticate model calls. |
| Optional | [Code services and Web](tools.md). Neither Notion nor a paid subscription to a specific provider is required. |

Reference: Pi 1.10.0. To install without changing global npm packages on macOS/Linux, use a directory outside the repo:

```sh
npm install --prefix "$HOME/pi-studio-tools" --ignore-scripts @earendil-works/pi-coding-agent@1.10.0
export PATH="$HOME/pi-studio-tools/node_modules/.bin:$PATH"
pi --version
```

Repeat the PATH step in a new terminal. First installation needs network access. Use `/login openrouter` or the `OPENROUTER_API_KEY` environment variable for the default roles. Never put the key in the repository. You can [use another model](customization.md). Check provider fees and data handling before sending code. [Pi provider guide](https://github.com/earendil-works/pi/blob/v1.10.0/packages/coding-agent/docs/providers.md).

Store real credentials via Pi login or a secret manager, not in a prompt, Git, or the product's .env file. Before using the default provider, check [live model prices](https://openrouter.ai/models); each child can make multiple requests. A local model uses your machine's resources and doesn't need OpenRouter.
