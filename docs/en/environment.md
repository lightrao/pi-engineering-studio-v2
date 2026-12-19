# Environment

[中文](../zh-CN/environment.md) · [Home](../../README.md)

| Need | What to prepare |
|---|---|
| Local work | Git, Node.js 22.19 or newer, npm, Pi and a tool-capable model. Run `git --version`, `node -v`, `npm -v`, `pi --version`. |
| Delegation | Pi installs [Subagents 0.27.0](https://github.com/tintinweb/pi-subagents/tree/v0.27.0) from [project settings](../../.pi/settings.json). The three models also need authentication and tool support. |
| GitHub | Browser access or authenticated `gh` for template creation. This does not authenticate model calls. |
| Optional | [Code services and Web](tools.md) are not needed for basic delegation. |

Reference: Pi 1.10.0. To install without changing global npm packages on macOS/Linux, use a directory outside the repo:

```sh
npm install --prefix "$HOME/pi-studio-tools" --ignore-scripts @earendil-works/pi-coding-agent@1.10.0
export PATH="$HOME/pi-studio-tools/node_modules/.bin:$PATH"
pi --version
```

Repeat the PATH step in a new terminal. First installation needs network access. Use `/login openrouter` or the `OPENROUTER_API_KEY` environment variable for the default roles. Never put the key in the repository. You can [use another model](customization.md). Check provider fees and data handling before sending code. [Pi provider guide](https://github.com/earendil-works/pi/blob/v1.10.0/packages/coding-agent/docs/providers.md).

Store real credentials via Pi login or a secret manager, not in a prompt, Git, or the product's .env file. Before using the default provider, check [live model prices](https://openrouter.ai/models); each child can make multiple requests.

## What comes with the template?

| Scope | Author’s reference environment | On a new machine or in a generated project |
|---|---|---|
| User Scope (across projects) | Pi 1.10.0, pi-web-access 0.49.0, pi-mcp-adapter 7.0.1 and API authentication | Install Pi and sign in. [Install the two extensions](tools.md) as needed. Git copies none of this. |
| Project Scope (this repository) | [Subagents declaration](../../.pi/settings.json), [roles](../../.pi/agents/), [skills](skills.md) and [MCP commands](../../.pi/mcp-adapter.json) | Pi installs the project package after trust. No global Subagents install is needed. Commands do not include server binaries, credentials or approvals. |

The author enables built-in tool search and disables built-in MCP (using the adapter) and llama.cpp. The project already requests +codemode, +tool_search, +grep, +find and +ls. Merge only what you need; do not replace your user settings.
