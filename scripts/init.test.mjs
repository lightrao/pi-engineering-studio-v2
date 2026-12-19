import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const field = 'project_name: "pi-engineering-studio-v2"';
function studio(t, name, config) {
  const parent = mkdtempSync(join(tmpdir(), 'studio-'));
  t.after(() => rmSync(parent, { recursive: true, force: true }));
  const root = join(parent, name);
  const script = join(root, 'scripts', 'init.mjs');
  const file = join(root, '.serena', 'project.yml');
  mkdirSync(join(root, 'scripts'), { recursive: true });
  mkdirSync(join(root, '.serena'));
  copyFileSync(new URL('./init.mjs', import.meta.url), script);
  writeFileSync(file, config);
  return {
    read: () => readFileSync(file, 'utf8'),
    run(expected = 0) {
      const result = spawnSync(process.execPath, [script], { cwd: parent, encoding: 'utf8' });
      assert.equal(result.status, expected, result.stderr);
    }
  };
}

test('uses the script root, preserves CRLF, comments and literal dollar sequences', t => {
  const src = `# ${field}\r\n${field}\r\nlanguage_servers: [bash]\r\n`;
  const s = studio(t, '动画 Studio $&', src);
  s.run();
  s.run();
  assert.equal(s.read(), `# ${field}\r\nproject_name: "动画 Studio $&"\r\nlanguage_servers: [bash]\r\n`);
});

test('keeps a custom name', t => {
  const src = 'project_name: "Original Studio"\n';
  const s = studio(t, 'Renamed', src);
  s.run();
  assert.equal(s.read(), src);
});

for (const src of ['', `${field}\n${field}`, 'project_name: ']) {
  test(`rejects ${JSON.stringify(src)} without editing`, t => {
    const s = studio(t, 'MyStudio', src);
    s.run(1);
    assert.equal(s.read(), src);
  });
}
