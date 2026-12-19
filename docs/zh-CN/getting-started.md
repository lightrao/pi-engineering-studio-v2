# 创建工作室

[English](../en/getting-started.md) · [首页](../../README.zh-CN.md)

1. 检查[环境](environment.md)。用[模板](https://github.com/lightrao/pi-engineering-studio-v2/generate)创建私有仓库，需要模板读取权限。克隆**自己的**仓库，别把模板仓库当成产品的推送目标。
2. 在根目录用 `git remote -v` 核对远端，再运行 `node scripts/init.mjs && node scripts/validate.mjs && pi`。仅克隆不会执行脚本。[初始化脚本](../../scripts/init.mjs)只把 `.serena/project.yml` 中的模板名替换为根目录名。例如，目录为 `MyStudio` 时，Serena 项目名也会变成 `MyStudio`。首次运行出现这项 Git 差异是正常的，重复运行会保留自定义名称。只读校验脚本检查配置 JSON、Subagents 声明、核心角色文件、工作目录和文档文件链接，不验证登录或运行结果。审阅代码后再信任项目。通过 `/login` 和 `/model` 连接主模型。首次体验可以拒绝可选服务的批准请求。
3. 若已持久信任项目，在另一终端从根目录运行 `pi list`，分别查看用户包和项目包。它列出配置，不证明扩展已加载。确认项目包 `@tintinweb/pi-subagents@0.27.0`。在 Pi 中运行 `/agents`，确认 `scout`、`worker` 和 `evaluator` 来自本项目。[选好可用模型](customization.md)再派工。
4. 尝试[首次只读任务](../../README.zh-CN.md#第一次使用)。等待员工完成，检查工具结果。开始产品前，`git status --short` 应只显示你主动做的改动。接着试试[小应用](examples.md)。

**明天继续？** 回到同一根目录运行 `pi`。换电脑时克隆自己的仓库并重新准备环境。产品文件放进 `workspace/`，记得备份。模板更新不会自动同步到已有副本；精确复现发行版时请核对标签，模板按钮不保证使用指定版本。
