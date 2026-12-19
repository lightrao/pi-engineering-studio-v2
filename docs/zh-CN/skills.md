# 按需使用技能

[English](../en/skills.md) · [首页](../../README.zh-CN.md)

仓库已有 [39 个技能](../../.agents/skills/)，不用重复安装。Pi 可按描述发现其中 15 个，按需阅读正文。另外 24 个设置了 `disable-model-invocation: true`，由人显式触发。数量不包含个人或插件提供的其他技能。

| 需要 | 可以这样试 |
|---|---|
| 测试先行 | 请 Worker 阅读 [tdd](../../.agents/skills/tdd/SKILL.md)，先展示失败用例，再实现。 |
| 排查偶发故障 | 请参考 [diagnosing-bugs](../../.agents/skills/diagnosing-bugs/SKILL.md)，先找最小复现。 |
| 澄清想法 | 在主会话输入 `/skill:grill-me 我想做一个共享购物清单`。预期是追问，不是直接实现。 |

技能是工作方法，不是授权。部分流程假定其他宿主、工单系统或嵌套委派。比如 [code-review](../../.agents/skills/code-review/SKILL.md) 的多人步骤由 Sophia 协调，不要绕过能力限制。升级前核对[来源](../../skills-lock.json)和 [Pi 调用规则](https://github.com/earendil-works/pi/blob/v1.10.0/packages/coding-agent/docs/skills.md)。

遇到 `Skill tool` 指令，Sophia 和三名员工都应使用 `read` 读取目标技能的 `SKILL.md`；找不到就明确说明。检查 `grill-me` 是否读到了 [grilling](../../.agents/skills/grilling/SKILL.md)，不要只看它有没有提问。也可以直接输入 `/skill:grilling 我想做一个共享购物清单`。

在根目录用 [skills.sh](https://github.com/vercel-labs/skills) 的 `npx skills check` 检查更新，决定升级时运行 `npx skills update` 并审阅差异。不要手改第三方技能或锁文件。
