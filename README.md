# Pi Engineering Studio V2

[简体中文](README.zh-CN.md) · [Create a studio](https://github.com/lightrao/pi-engineering-studio-v2/generate) · [First project](docs/en/examples.md)

Turn a [Pi](https://github.com/earendil-works/pi) session into a small software team. Tell Sophia what you want to build, what she can change and how you'll judge the result. She can work alone or bring in three specialists. Your product lives in [workspace/](workspace/README.md), separate from the team configuration.

```mermaid
flowchart TD
    You --> Sophia
    Sophia --> Scout[Scout: investigate]
    Sophia --> Worker[Worker: implement]
    Sophia --> Evaluator[Evaluator: check independently]
    Scout --> W[workspace/]
    Worker --> W
    Evaluator --> W
```

The point of a separate evaluator is simple: the person who writes the tests isn't the only one who decides whether the product works. You don't need to run the entire team for every change.

## First five minutes

1. Choose **Use this template → Create a new repository**. Start private. Clone your copy and open its root, not `workspace/`. Alternatively, with authenticated GitHub CLI:

   ```sh
   gh repo create MyStudio --template lightrao/pi-engineering-studio-v2 --private --clone
   cd MyStudio
   ```

2. Use Git, Node.js **22.19+**, npm and Pi. If you don't have Pi, the reference install is `npm install -g --ignore-scripts @earendil-works/pi-coding-agent@1.10.0`. [Installation and package scopes](docs/en/environment.md).
3. Inspect [settings](.pi/settings.json), [roles](.pi/agents/), [service commands](.pi/mcp-adapter.json) and [security boundaries](docs/en/tools.md). For first launch, run `node scripts/init.mjs && node scripts/validate.mjs && pi`. This sets Serena’s template name to the root folder name without overwriting a custom name. After that, run `pi`. Trust only reviewed code. Pi installs the declared Subagents package on a trusted first run. The template does not include the author’s user environment. The first task needs neither Web nor MCP. See [user extensions](docs/en/tools.md) to reproduce the full setup.
4. Use `/login` and `/model` for a tool-capable main model. **Check the three child models separately** with `/agents`. They request `openrouter/deepseek/deepseek-v4.1-flash-1214`, missing from Pi 1.10.0's bundled offline list. Resolution can select another provider or fall back to the parent model. To change models, [set the three `model:` lines](docs/en/customization.md) before delegating. Restart Pi after edits.
5. Paste this into Pi:

   > Sophia, use Agent to send scout a foreground, read-only task. Read workspace/README.md and quote its first heading. Do not write files, use the network or delegate further. Wait for Scout and report its result. If delegation fails, report the error instead of doing it yourself.

   **Success:** a completed `scout` run and `# Workspace` in the reply. A main-session answer alone isn't a delegation test. [If it fails](docs/en/troubleshooting.md).

**Before using private code:** model calls can incur costs and send data to providers. The roles have shell and write access. Instructions are not a sandbox. This template includes no credentials, model weights, personal services or prior approvals.

## Guides

| I want to… | Start here |
|---|---|
| Create or restore a copy | [Getting started](docs/en/getting-started.md) · [Environment](docs/en/environment.md) |
| Decide who to ask | [Team](docs/en/team.md) · [39 skills](docs/en/skills.md) |
| Add code search or change models | [Tools & permissions](docs/en/tools.md) · [Customization](docs/en/customization.md) |
| Build something or fix a problem | [Examples](docs/en/examples.md) · [Troubleshooting](docs/en/troubleshooting.md) |

## License and credits

Original work: [MIT](LICENSE). The 39 [Matt Pocock skills](https://github.com/mattpocock/skills/tree/61703f8f71d668e40369940cc95e0d758d02e67b/skills) are bundled under [their MIT notice](LICENSES/mattpocock-skills.txt). Keep both notices when redistributing. [Pi Subagents](https://github.com/tintinweb/pi-subagents/tree/v0.27.0) is installed separately by Pi. Other tools and model services have their own terms.
