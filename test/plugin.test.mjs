import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  exportInboxMarkdown,
  listUnprocessedDigest,
  normalizeReadTags,
  searchReadNotes,
  syncReadSources,
} from '../dist/core/engine.js';
import { apply, inject, name } from '../dist/plugin/index.js';

test('read-inbox cross-source SHA-256 dedup, tag folding, top-5 digest & markdown export', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-read-inbox-'));
  try {
    const storePath = join(dir, 'inbox.json');
    const s1 = syncReadSources({
      storePath,
      source: 'weread',
      originTitle: '置身事内',
      rawText: '# 置身事内\n## 第三章\n> 土地财政的核心在于基础设施投资与资本化。 #宏观 #Fiscal\n> 地方政府竞争推动了早期工业化。 #宏观',
    });
    assert.equal(s1.imported, 2);
    assert.equal(s1.deduplicated, 0);

    // Same quote from flomo with punctuation variation should deduplicate
    const s2 = syncReadSources({
      storePath,
      source: 'flomo',
      originTitle: 'flomo',
      rawText: '土地财政的核心在于基础设施投资与资本化！ #宏观 #Fiscal\n\n一条新的独立闪念，关于长期复利与耐心。 #投资',
    });
    assert.equal(s2.imported, 1);
    assert.equal(s2.deduplicated, 1);
    assert.equal(s2.totalNotes, 3);

    const norm = normalizeReadTags(storePath, { fiscal: '财政' });
    assert.equal(norm.updatedNotes, 1);
    assert.ok(norm.canonicalTags.includes('财政'));

    const digest = listUnprocessedDigest(storePath, { topK: 5 });
    assert.equal(digest.topItems.length, 3);

    const afterMark = listUnprocessedDigest(storePath, {
      topK: 5,
      markReviewedIds: [digest.topItems[0].id],
    });
    assert.equal(afterMark.markedCount, 1);
    assert.equal(afterMark.remainingUnprocessed, 2);

    const found = searchReadNotes(storePath, { query: '复利' });
    assert.equal(found.total, 1);

    const outMd = join(dir, 'digest.md');
    const exp = exportInboxMarkdown(storePath, { outputPath: outMd, onlyUnprocessed: true });
    assert.equal(exp.exportedCount, 2);
    assert.ok(readFileSync(outMd, 'utf8').includes('# Reading Inbox Digest'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('plugin entry registers 5 tools and disposes cleanly', () => {
  assert.equal(name, 'dsh-read-inbox');
  assert.deepEqual(inject, ['tools']);
  const registered = [];
  const disposed = [];
  let cleanup;
  apply({
    fiber: { uid: 2, signal: { aborted: false } },
    tools: {
      register(tool) {
        registered.push(tool.name);
        return () => disposed.push(tool.name);
      },
    },
    effect(fn) {
      cleanup = fn();
    },
  });
  assert.equal(registered.length, 5);
  cleanup();
  assert.equal(disposed.length, 5);
});
