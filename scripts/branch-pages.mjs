import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { preparePages } from './prepare-pages.mjs';

const snapshotDirectory = path.resolve(import.meta.dirname, '../published-pages');

export function syncBranchPages(artifactDirectory, { check = false } = {}) {
  const files = fs.readdirSync(artifactDirectory)
    .filter(name => name.endsWith('.html') || name === 'sitemap.xml')
    .sort();
  if (!check) fs.mkdirSync(snapshotDirectory, { recursive: true });
  const snapshots = files.map(name => name + '.liquid');
  if (check) {
    assert.deepEqual(fs.readdirSync(snapshotDirectory).sort(), snapshots,
      'Run npm run sync:pages to update the branch publishing source.');
  }
  for (const [index, name] of files.entries()) {
    const content = fs.readFileSync(path.join(artifactDirectory, name), 'utf8');
    const header = ['---', 'layout: null', 'render_with_liquid: false', 'permalink: /' + name, '---', ''].join('\n');
    const filename = path.join(snapshotDirectory, snapshots[index]);
    if (check) {
      assert.equal(fs.readFileSync(filename, 'utf8') === header + content, true,
        name + ' differs from the public build. Run npm run sync:pages.');
    } else {
      fs.writeFileSync(filename, header + content);
    }
  }
  if (!check) {
    const current = new Set(snapshots);
    for (const filename of fs.readdirSync(snapshotDirectory)) {
      if (filename.endsWith('.liquid') && !current.has(filename)) fs.unlinkSync(path.join(snapshotDirectory, filename));
    }
  }
}

if (process.argv[1] === import.meta.filename) {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'ebc-branch-pages-'));
  try {
    syncBranchPages(preparePages(path.join(temp, 'site')));
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
}
