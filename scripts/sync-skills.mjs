import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SKILLS_DIR =
  process.env.SKILLS_DIR || path.join(os.homedir(), '.gemini', 'config', 'skills');
const DATA_FILE = new URL('../src/data/skills.ts', import.meta.url);

if (!fs.existsSync(SKILLS_DIR)) {
  console.error(`Skills directory not found: ${SKILLS_DIR}`);
  process.exit(1);
}

const diskFolders = fs
  .readdirSync(SKILLS_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .filter((entry) => fs.existsSync(path.join(SKILLS_DIR, entry.name, 'SKILL.md')))
  .map((entry) => entry.name)
  .sort();

const dataContent = fs.readFileSync(DATA_FILE, 'utf8');
const recordedFolders = [...dataContent.matchAll(/folder:\s*'([^']+)'/g)]
  .map((match) => match[1])
  .sort();

const diskSet = new Set(diskFolders);
const recordedSet = new Set(recordedFolders);

const added = diskFolders.filter((folder) => !recordedSet.has(folder));
const removed = recordedFolders.filter((folder) => !diskSet.has(folder));

console.log(`本地目录 Skill 数量: ${diskFolders.length}`);
console.log(`网站已收录 Skill 数量: ${recordedFolders.length}`);

if (added.length === 0 && removed.length === 0) {
  console.log('[OK] 完全一致，无需更新。');
} else {
  if (added.length > 0) {
    console.log('\n[+] 新增但尚未收录的目录:');
    added.forEach((folder) => console.log(`  - ${folder}`));
  }
  if (removed.length > 0) {
    console.log('\n[-] 已收录但本地已删除的目录:');
    removed.forEach((folder) => console.log(`  - ${folder}`));
  }
}
