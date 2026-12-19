// Offline structure check only. No package installation, model calls or repairs.
import assert from 'node:assert/strict';
import { globSync, readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = file => readFileSync(resolve(root, file), 'utf8');
function config(file) {
  try { return JSON.parse(read(file)); }
  catch (error) { throw new Error(`${file}: ${error.message}`); }
}

function check() {
  const { packages } = config('.pi/settings.json');
  config('.pi/subagents.json');
  config('.pi/mcp-adapter.json');
  assert(Array.isArray(packages) && packages.some(pkg =>
    /^npm:@tintinweb\/pi-subagents(?:@.+)?$/.test(typeof pkg === 'string' ? pkg : pkg?.source)),
    '.pi/settings.json: missing npm:@tintinweb/pi-subagents');

  for (const name of ['scout', 'worker', 'evaluator']) {
    const file = `.pi/agents/${name}.md`;
    assert(read(file).trim(), `${file}: empty file`);
  }
  assert(statSync(resolve(root, 'workspace')).isDirectory(), 'Expected workspace/');

  // Check inline file links in studio documentation, not product or vendor files.
  const docs = globSync(['README.*.md', 'docs/**/*.md'], { cwd: root });
  for (const file of ['README.md', 'AGENTS.md', 'workspace/README.md', ...docs]) {
    const text = read(file).replace(/^ *```[^\n]*\n[\s\S]*?^ *``` *$/gm, '');
    for (const [, link] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^(?:[a-z]+:|#)/i.test(link)) continue;
      const target = resolve(root, dirname(file), decodeURIComponent(link.split('#')[0]));
      try { statSync(target); }
      catch { throw new Error(`${file}: broken link ${link}`); }
    }
  }
}

try {
  check();
  console.log('PASS: JSON, Subagents declaration, core role files, workspace and local file links.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
