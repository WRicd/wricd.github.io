import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import { caseStudies } from '../js/case-studies.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const projects = JSON.parse(await readFile(resolve(root, 'js/projects.json'), 'utf8'));
assert.equal(new Set(projects.map(p => p.id)).size, projects.length, 'Project IDs must be unique');
const links = new Set();
function inspect(value) {
  if (typeof value === 'string' && value.startsWith('assets/')) links.add(value);
  else if (Array.isArray(value)) value.forEach(inspect);
  else if (value && typeof value === 'object') Object.values(value).forEach(inspect);
}
for (const project of projects) {
  if (project.placeholder) continue;
  for (const key of ['name', 'category', 'short_desc', 'full_desc']) {
    assert.ok(project[key], `${project.id}: missing ${key}`);
    assert.ok(project.en?.[key], `${project.id}: missing English ${key}`);
  }
  assert.ok(project.page.includes(`id=${project.id}`), `Wrong detail URL for ${project.id}`);
  if (project.case_study) {
    const story = caseStudies[project.id];
    assert.ok(story, `Missing case study for ${project.id}`);
    const ids = story.sections.map(p => p.id);
    assert.equal(new Set(ids).size, ids.length, `Duplicate anchor in ${project.id}`);
    if (project.entry_hash) assert.ok(ids.includes(project.entry_hash), `Broken card anchor for ${project.id}`);
    for (const section of story.sections) {
      assert.ok(section.title.zh && section.title.en, `Untranslated section in ${project.id}`);
      assert.ok(section.body.every(p => p.zh && p.en), `Untranslated paragraph in ${project.id}`);
    }
    links.add(`assets/evidence/${project.id}.md`);
  }
}
inspect(projects); inspect(caseStudies);
['01','02','03'].forEach(n => links.add(`assets/images/cases/vidi-${n}.svg`));
await Promise.all([...links].map(path => access(resolve(root, path))));
const sitemap = await readFile(resolve(root, 'sitemap.xml'), 'utf8');
assert.ok(!/tea-candy-app|med-mlp|slot-02|slot-04/.test(sitemap), 'Retired IDs must not be indexed');
for (const p of projects.filter(p => p.detail !== false)) assert.ok(sitemap.includes(`id=${p.id}`), `Unindexed project ${p.id}`);
console.log(`PASS: ${projects.length} projects, ${Object.keys(caseStudies).length} bilingual cases, ${links.size} local assets, all entry anchors and sitemap entries.`);
