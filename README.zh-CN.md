# Pi Engineering Studio V2

[English](README.md) · [创建工作室](https://github.com/lightrao/pi-engineering-studio-v2/generate) · [第一个产品](docs/zh-CN/examples.md)

把一个 [Pi](https://github.com/earendil-works/pi) 会话变成一支小型软件团队。告诉 Sophia 你想做什么、允许改哪里、怎样算做好。她可以直接完成，也可以按需委派。产品放在 [workspace/](workspace/README.md)，与团队配置分开。

```mermaid
flowchart TD
    You[你] --> Sophia
    Sophia --> Scout[Scout：调查研究]
    Sophia --> Worker[Worker：实现与测试]
    Sophia --> Evaluator[Evaluator：独立验收]
    Scout --> W[workspace/]
    Worker --> W
    Evaluator --> W
```

让写测试的人之外的另一双眼睛判断产品是否真的可用。小改动不必出动整个团队。

## 第一次使用

1. 选择 **Use this template → Create a new repository**，建议先设为私有。克隆自己的副本，进入仓库根目录，不是 `workspace/`。也可以使用已登录的 GitHub CLI：

   ```sh
   gh repo create MyStudio --template lightrao/pi-engineering-studio-v2 --private --clone
   cd MyStudio
   ```

2. 准备 Git、Node.js **22.19+**、npm 和 Pi。还没安装 Pi 时可用参考命令 `npm install -g --ignore-scripts @earendil-works/pi-coding-agent@1.10.0`。[安装方式与两层环境](docs/zh-CN/environment.md)。
3. 先看[项目设置](.pi/settings.json)、[员工定义](.pi/agents/)、[服务命令](.pi/mcp-adapter.json)和[安全边界](docs/zh-CN/tools.md)。首次启动运行 `node scripts/init.mjs && node scripts/validate.mjs && pi`。初始化脚本会用根目录名替换 Serena 的模板名，保留自定义名称。以后直接运行 `pi`。只信任审查过的代码。首次信任项目后 Pi 会安装声明的 Subagents 包。模板不包含作者的用户环境。首次任务无需 Web 或 MCP；要复现完整环境，见[用户级扩展](docs/zh-CN/tools.md)。
4. 用 `/login` 和 `/model` 选择支持工具调用的主模型。**还要用 `/agents` 单独核对三名员工。** 默认型号 `openrouter/deepseek/deepseek-v4.1-flash-1214` 不在 Pi 1.10.0 内置离线目录中。指定型号无法解析时可能匹配其他服务商或回退至主模型。若希望换服务商，请先[修改三个 `model:` 字段](docs/zh-CN/customization.md)，重启 Pi 后再委派。
5. 在 Pi 中发送：

   > Sophia，请用 Agent 给 scout 分配前台只读任务：读取 workspace/README.md，原样返回第一个标题。不要写文件、联网或继续委派。等待 Scout 完成后汇报。如委派失败，报告错误，不要代做。

   **成功标志：** 看到 `scout` 运行完成，回复包含 `# Workspace`。只有主会话回答不算成功。[排查问题](docs/zh-CN/troubleshooting.md)。

**使用私有代码前请注意：** 模型调用可能收费并向服务商发送数据。员工可以执行终端命令和写文件，文字约定不等于沙箱。模板不附带凭据、模型权重、个人服务或既有批准记录。

## 使用指南

| 想做什么 | 从这里开始 |
|---|---|
| 创建或恢复工作室 | [快速入门](docs/zh-CN/getting-started.md) · [环境准备](docs/zh-CN/environment.md) |
| 判断任务交给谁 | [认识团队](docs/zh-CN/team.md) · [39 个技能](docs/zh-CN/skills.md) |
| 接入代码分析或更换模型 | [工具与权限](docs/zh-CN/tools.md) · [个性化配置](docs/zh-CN/customization.md) |
| 开发产品或解决故障 | [实战案例](docs/zh-CN/examples.md) · [常见问题](docs/zh-CN/troubleshooting.md) |

## 许可与致谢

原创内容采用 [MIT](LICENSE)。随附的 39 个 [Matt Pocock Skills](https://github.com/mattpocock/skills/tree/61703f8f71d668e40369940cc95e0d758d02e67b/skills) 保留[原 MIT 声明](LICENSES/mattpocock-skills.txt)。再分发时请保留两份声明。[Pi Subagents](https://github.com/tintinweb/pi-subagents/tree/v0.27.0) 由 Pi 另行安装。其他工具与模型服务遵循各自条款。
