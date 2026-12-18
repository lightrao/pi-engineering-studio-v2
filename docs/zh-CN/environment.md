# 环境准备

[English](../en/environment.md) · [首页](../../README.zh-CN.md)

| 用途 | 需要准备 |
|---|---|
| 本地工作 | Git、Node.js 22.19 或更新版本、npm、Pi 和支持工具调用的模型。检查 `git --version`、`node -v`、`npm -v`、`pi --version`。 |
| 员工委派 | Pi 根据[项目配置](../../.pi/settings.json)安装 [Subagents 0.27.0](https://github.com/tintinweb/pi-subagents/tree/v0.27.0)。员工模型也需要认证和工具支持。 |
| GitHub | 浏览器访问或已登录的 `gh` 可创建副本。GitHub 登录不等于模型登录。 |
| 可选 | [工程服务与 Web](tools.md)。不要求 Notion，也不强制订阅特定模型服务。 |

参考版本为 Pi 1.10.0。macOS/Linux 下不想修改全局 npm 包，可在仓库外安装：

```sh
npm install --prefix "$HOME/pi-studio-tools" --ignore-scripts @earendil-works/pi-coding-agent@1.10.0
export PATH="$HOME/pi-studio-tools/node_modules/.bin:$PATH"
pi --version
```

新终端需重新设置 PATH。首次安装需要联网。默认员工使用 `/login openrouter` 或环境变量 `OPENROUTER_API_KEY` 认证。不要把密钥写入仓库。也可以[更换模型](customization.md)。发送代码前先了解服务费用及数据处理方式。[Pi 服务商指南](https://github.com/earendil-works/pi/blob/v1.10.0/packages/coding-agent/docs/providers.md)。

真实凭据交给 Pi 登录机制或密钥管理器，不要放进提示词、Git 或产品的 .env 文件。使用默认服务前先看[实时模型价格](https://openrouter.ai/models)，每名员工可能发出多次请求。本地模型消耗本机资源，不需要 OpenRouter。
