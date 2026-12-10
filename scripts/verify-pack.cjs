// Structural verification for the generated MineMap skills pack.
// Zero dependencies: runs in the published repository and in CI.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const errors = [];
const fail = (message) => errors.push(message);

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const patchPath = pkg?.dsh?.bundle?.patch;
if (!patchPath) fail('package.json: missing dsh.bundle.patch');
else if (!fs.existsSync(path.join(root, patchPath))) fail(`package.json: patch file not found: ${patchPath}`);

if (pkg.license !== 'Apache-2.0') fail(`package.json: expected license Apache-2.0, found ${pkg.license}`);
if (!fs.existsSync(path.join(root, 'LICENSE'))) fail('LICENSE is missing');

if (patchPath && fs.existsSync(path.join(root, patchPath))) {
  const patch = fs.readFileSync(path.join(root, patchPath), 'utf8');
  if (!patch.includes('bundledSkillDir')) fail('cordis.patch.yml: missing bundledSkillDir');
  if (!patch.includes('@deepseek-ai/dsh-skill-filesystem')) fail('cordis.patch.yml: missing dsh-skill-filesystem row');
  if (!patch.includes(`resolve('${pkg.name}/package.json')`)) {
    fail(`cordis.patch.yml: package name ${pkg.name} is not used to resolve the skill root`);
  }
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
const skillsDir = path.join(root, 'skills');
const names = fs
  .readdirSync(skillsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(skillsDir, entry.name, 'SKILL.md')))
  .map((entry) => entry.name)
  .sort();

if (names.length !== manifest.skillCount) fail(`manifest.skillCount ${manifest.skillCount} != ${names.length} skill directories`);
if (JSON.stringify(names) !== JSON.stringify([...manifest.skills].sort())) fail('manifest.skills does not match skills/ directories');

const linkPattern = /\]\(([^)\s]+)\)/g;
for (const name of names) {
  const file = path.join(skillsDir, name, 'SKILL.md');
  const body = fs.readFileSync(file, 'utf8');
  const front = body.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!front) {
    fail(`${name}: missing frontmatter`);
    continue;
  }
  const frontmatter = front[1];
  const nameMatch = frontmatter.match(/^name:\s*(.+)$/m);
  const descriptionMatch = frontmatter.match(/^description:\s*(.+)$/m);
  if (!nameMatch || nameMatch[1].trim() !== name) fail(`${name}: frontmatter name mismatch`);
  if (!descriptionMatch || !descriptionMatch[1].trim()) fail(`${name}: missing description`);
  const versionMatch = frontmatter.match(/^\s+minemap-version:\s*(.+)$/m);
  if (!versionMatch || versionMatch[1].trim() !== String(manifest.engineVersion)) {
    fail(`${name}: minemap-version does not match manifest.engineVersion`);
  }

  for (const doc of walkMarkdown(path.dirname(file))) {
    for (const match of doc.text.matchAll(linkPattern)) {
      const target = match[1];
      if (/^(https?:|#|mailto:)/.test(target)) continue;
      const resolved = path.resolve(doc.dir, target.split('#')[0]);
      if (resolved !== root && !resolved.startsWith(root + path.sep)) {
        fail(`${name}: link escapes the pack: ${target}`);
      } else if (!fs.existsSync(resolved)) {
        fail(`${name}: broken link in ${path.relative(root, doc.dir)}: ${target}`);
      }
    }
  }
}

function walkMarkdown(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkMarkdown(file);
    return entry.name.endsWith('.md') ? [{ dir, text: fs.readFileSync(file, 'utf8') }] : [];
  });
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified ${names.length} skills, ${pkg.name}@${pkg.version}, patch, license and links.`);
}
