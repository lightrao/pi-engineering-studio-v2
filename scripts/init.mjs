// Only the template's literal top-level field is ours to replace, not arbitrary YAML.
import { lstatSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dir = join(root, '.serena');
const file = join(dir, 'project.yml');
const templateName = 'pi-engineering-studio-v2';

function init() {
  if (!lstatSync(dir).isDirectory() || !lstatSync(file).isFile()) {
    throw new Error('Expected a local .serena/project.yml, not a link.');
  }
  const config = readFileSync(file, 'utf8');
  const fields = config.match(/^project_name[ \t]*:.*$/gm) ?? [];
  if (fields.length !== 1 || !fields[0].slice(fields[0].indexOf(':') + 1).trim()) {
    throw new Error('Expected one project_name in .serena/project.yml.');
  }
  const name = basename(root);
  if (fields[0] !== `project_name: "${templateName}"` || name === templateName) {
    console.log('Serena: kept existing project_name.');
    return;
  }
  const value = JSON.stringify(name).replace(/[\u007f-\u009f\u2028\u2029]/g,
    ch => `\\u${ch.charCodeAt(0).toString(16).padStart(4, '0')}`);
  const updated = config.replace(/^project_name[ \t]*:.*$/m, () => `project_name: ${value}`);
  writeFileSync(file, updated);
  console.log(`Serena: project_name set to ${value}.`);
}

try { init(); } catch (error) {
  console.error(`Initialization failed: ${error.message}`);
  process.exitCode = 1;
}
