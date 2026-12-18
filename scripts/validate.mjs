// 只读检查工作室配置，不启动 Pi、模型或 MCP 服务。
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFileSync(resolve(root, file), 'utf8');
const json = file => JSON.parse(read(file));
const sorted = items => [...items].sort();

function check() {
  const settings = json('.pi/settings.json');
  assert(settings.packages.includes('npm:@tintinweb/pi-subagents@0.27.0'), '检查 Subagents 版本');
  for (const name of ['grep', 'find', 'ls', 'codemode', 'tool_search']) {
    assert(settings.defaultTools.includes(`+${name}`) && !settings.defaultTools.includes(`-${name}`), `检查默认工具 ${name}`);
  }
  const policy = json('.pi/subagents.json');
  assert(policy.disableDefaultAgents === true && policy.packageAgents === false && policy.strictAgentFiles === true &&
    policy.fallbackSubagent === 'none' && policy.maxSubagentDepth === 1, '检查 .pi/subagents.json 的角色和委派范围');

  const { mcpServers } = json('.pi/mcp-adapter.json');
  assert.deepEqual(sorted(Object.keys(mcpServers)), ['codegraph', 'serena'], '检查工程服务名单');
  for (const [name, server] of Object.entries(mcpServers)) {
    assert(server.disabled === false && server.directTools === false && !server.includeTools && !server.excludeTools,
      `${name} 应全量延迟注册`);
  }

  const roles = ['evaluator.md', 'scout.md', 'worker.md'];
  assert.deepEqual(sorted(readdirSync(resolve(root, '.pi/agents')).filter(f => f.endsWith('.md'))), roles, '检查项目员工名单');
  for (const role of roles) {
    // 只检查本项目采用的 frontmatter 写法，不模拟 Pi 的 YAML 解析器。
    const header = read(`.pi/agents/${role}`).replaceAll('\r\n', '\n').match(/^---\n([\s\S]*?)\n---\n/)?.[1];
    assert(header, `${role} 缺少 frontmatter`);
    const lines = header.split('\n');
    const models = lines.filter(line => line.startsWith('model:'));
    assert(models.length === 1 && /^model: [^\s/]+\/\S+$/.test(models[0]), `${role}: expected model: provider/model-id`);
    for (const field of ['prompt_mode: replace',
      'inherit_context: false', 'tools:',
      'extensions: [pi-mcp-adapter, builtin:codemode, builtin:tool-search, pi-web-access]',
      'disallowed_tools: "mcp, notion_*, mcp__notion*"']) {
      assert(lines.includes(field), `${role} 缺少 ${field}`);
    }
    const tools = lines.filter(line => line.startsWith('  - ')).map(line => line.slice(4));
    assert.deepEqual(sorted(tools), sorted(['"*"', 'ext:builtin:codemode', 'ext:builtin:tool-search',
      'ext:pi-web-access', 'mcp__serena__*', 'mcp__codegraph__*']), `${role} 工具范围变化`);
  }

  const { skills } = json('skills-lock.json');
  const names = Object.keys(skills);
  const dirs = readdirSync(resolve(root, '.agents/skills'), { withFileTypes: true }).filter(d => d.isDirectory());
  assert.deepEqual(sorted(dirs.map(d => d.name)), sorted(names), '技能目录与锁文件不符');
  let manual = 0;
  for (const name of names) {
    const header = read(`.agents/skills/${name}/SKILL.md`).split(/^---\s*$/m)[1];
    assert(skills[name].source === 'mattpocock/skills' && header?.split(/\r?\n/).includes(`name: ${name}`), `检查技能 ${name}`);
    if (/^disable-model-invocation: true\s*$/m.test(header)) manual++;
  }
  assert(names.length === 39 && manual === 24, `技能总数 ${names.length}，手动型 ${manual}，请核对基线`);

  assert(statSync(resolve(root, 'workspace')).isDirectory(), '需要 workspace 目录');
  for (const file of ['README.md', 'README.zh-CN.md', 'AGENTS.md', 'workspace/README.md', ...['en', 'zh-CN'].flatMap(lang =>
    ['getting-started', 'environment', 'team', 'tools', 'skills', 'examples', 'customization', 'troubleshooting']
      .map(name => `docs/${lang}/${name}.md`))]) {
    for (const [, link] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
      if (/^(?:[a-z]+:|#)/i.test(link)) continue;
      statSync(resolve(root, dirname(file), decodeURIComponent(link.split('#')[0])));
    }
  }
}

try {
  check();
  console.log('PASS: 3 roles, delegation, tool settings, 39 skills, workspace and local links.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
