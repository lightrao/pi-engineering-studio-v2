# Use a skill when it helps

[中文](../zh-CN/skills.md) · [Home](../../README.md)

[39 skills](../../.agents/skills/) are already in the repository. Don't install a second copy. Pi can discover 15 by description and read their instructions on demand. The other 24 use `disable-model-invocation: true`; start them explicitly. Counts cover this bundle only, not personal or package skills.

| Need | Try |
|---|---|
| Test before implementation | Ask Worker to read [tdd](../../.agents/skills/tdd/SKILL.md) and show a failing test before fixing it. |
| Narrow down an intermittent bug | Ask for [diagnosing-bugs](../../.agents/skills/diagnosing-bugs/SKILL.md) with a minimal reproduction. |
| Clarify an idea | Type `/skill:grill-me I want a shared grocery list` in the main session. Expect questions, not an implementation. |

A skill is guidance, not a permission grant. Some assume another host, issue tracker or nested agents. Have Sophia coordinate multi-agent steps such as [code-review](../../.agents/skills/code-review/SKILL.md); don't bypass a missing capability. Check [sources](../../skills-lock.json) and [Pi's invocation rules](https://github.com/earendil-works/pi/blob/v1.10.0/packages/coding-agent/docs/skills.md) before upgrading.

For a `Skill tool` instruction, Sophia and all three roles should use `read` on the target `SKILL.md` and report a missing skill. Check that `grill-me` actually read [grilling](../../.agents/skills/grilling/SKILL.md), not just that it asked questions. Or use `/skill:grilling I want a shared grocery list` directly.

From the root, use [skills.sh](https://github.com/vercel-labs/skills): `npx skills check` to check for updates, then `npx skills update` when you intend to upgrade. Review the diff. Do not hand-edit vendor skills or the lockfile.
