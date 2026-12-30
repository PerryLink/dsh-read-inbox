import { createHash, randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

export type ReadSourceKind = 'weread' | 'flomo' | 'rss' | 'opml' | 'manual';

export interface ReadInboxNote {
  id: string;
  fingerprint: string;
  source: ReadSourceKind;
  originTitle: string;
  chapter?: string;
  content: string;
  thought?: string;
  tags: string[];
  createdAt: string;
  processed: boolean;
  priorityScore: number;
}

export interface ReadInboxStore {
  schemaVersion: 1;
  notes: ReadInboxNote[];
}

function atomicWrite(filePath: string, content: string): void {
  const abs = resolve(filePath);
  mkdirSync(dirname(abs), { recursive: true, mode: 0o700 });
  const tmp = `${abs}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(tmp, content, { encoding: 'utf8', mode: 0o600 });
  renameSync(tmp, abs);
}

export function normalizeFingerprint(content: string): string {
  const canonical = content
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]+/gu, '')
    .trim();
  return createHash('sha256').update(canonical).digest('hex');
}

export function loadInbox(storePath: string): ReadInboxStore {
  const abs = resolve(storePath);
  if (!existsSync(abs)) {
    return { schemaVersion: 1, notes: [] };
  }
  const parsed = JSON.parse(readFileSync(abs, 'utf8')) as Partial<ReadInboxStore>;
  return {
    schemaVersion: 1,
    notes: Array.isArray(parsed.notes) ? parsed.notes : [],
  };
}

export function saveInbox(storePath: string, store: ReadInboxStore): void {
  atomicWrite(storePath, JSON.stringify(store, null, 2) + '\n');
}

function extractHashTags(text: string): string[] {
  const found = text.match(/#([\p{L}\p{N}_/-]+)/gu) ?? [];
  return Array.from(new Set(found.map((t) => t.slice(1).toLowerCase())));
}

function parseWereadMarkdown(raw: string, fallbackTitle: string): Array<Omit<ReadInboxNote, 'id' | 'fingerprint' | 'processed' | 'priorityScore'>> {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  let originTitle = fallbackTitle;
  let chapter = '';
  const items: Array<Omit<ReadInboxNote, 'id' | 'fingerprint' | 'processed' | 'priorityScore'>> = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('# ')) {
      originTitle = trimmed.slice(2).trim();
    } else if (trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
      chapter = trimmed.replace(/^#+\s*/, '').trim();
    } else if (trimmed.startsWith('> ') || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const content = trimmed.replace(/^(?:>|-|\*)\s*/, '').trim();
      if (content.length >= 4) {
        items.push({
          source: 'weread',
          originTitle,
          chapter: chapter || undefined,
          content,
          tags: extractHashTags(content),
          createdAt: new Date().toISOString(),
        });
      }
    }
  }
  return items;
}

function parseFlomoExport(raw: string, fallbackTitle: string): Array<Omit<ReadInboxNote, 'id' | 'fingerprint' | 'processed' | 'priorityScore'>> {
  const blocks = raw
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}|^-{3,}$/m)
    .map((b) => b.trim())
    .filter((b) => b.length >= 4);
  return blocks.map((b) => ({
    source: 'flomo' as const,
    originTitle: fallbackTitle,
    content: b.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
    tags: extractHashTags(b),
    createdAt: new Date().toISOString(),
  }));
}

function parseRssOrOpml(raw: string, kind: 'rss' | 'opml', fallbackTitle: string): Array<Omit<ReadInboxNote, 'id' | 'fingerprint' | 'processed' | 'priorityScore'>> {
  const items: Array<Omit<ReadInboxNote, 'id' | 'fingerprint' | 'processed' | 'priorityScore'>> = [];
  if (kind === 'opml') {
    const regex = /<outline[^>]*?(?:title|text)="([^"]+)"[^>]*>/gi;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(raw)) !== null) {
      const label = m[1].trim();
      if (label) {
        items.push({
          source: 'opml',
          originTitle: fallbackTitle,
          content: `订阅源：${label}`,
          tags: ['rss-feed'],
          createdAt: new Date().toISOString(),
        });
      }
    }
    return items;
  }
  const itemRegex = /<item>([\s\S]*?)<\/item>/gi;
  let m: RegExpExecArray | null;
  while ((m = itemRegex.exec(raw)) !== null) {
    const block = m[1];
    const title = /<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/i.exec(block)?.[1]?.trim() ?? fallbackTitle;
    const desc = /<description>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/description>/i.exec(block)?.[1]?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() ?? '';
    const content = desc ? `${title} — ${desc.slice(0, 240)}` : title;
    items.push({
      source: 'rss',
      originTitle: title,
      content,
      tags: extractHashTags(content),
      createdAt: new Date().toISOString(),
    });
  }
  return items;
}

function scoreNote(content: string, tags: string[], hasThought: boolean): number {
  let score = Math.min(40, Math.floor(content.length / 5));
  score += Math.min(30, tags.length * 10);
  if (hasThought) score += 25;
  return Math.min(100, score);
}

export interface SyncSourceInput {
  storePath: string;
  source: ReadSourceKind;
  originTitle?: string;
  rawText?: string;
  filePath?: string;
}

export function syncReadSources(input: SyncSourceInput): {
  imported: number;
  deduplicated: number;
  totalNotes: number;
} {
  const store = loadInbox(input.storePath);
  const existing = new Set(store.notes.map((n) => n.fingerprint));
  const raw = input.rawText ?? (input.filePath ? readFileSync(resolve(input.filePath), 'utf8') : '');
  const title = input.originTitle?.trim() || input.source;

  let parsed: Array<Omit<ReadInboxNote, 'id' | 'fingerprint' | 'processed' | 'priorityScore'>> = [];
  if (input.source === 'weread') parsed = parseWereadMarkdown(raw, title);
  else if (input.source === 'flomo') parsed = parseFlomoExport(raw, title);
  else if (input.source === 'rss' || input.source === 'opml') parsed = parseRssOrOpml(raw, input.source, title);
  else if (raw.trim()) {
    parsed = [
      {
        source: 'manual',
        originTitle: title,
        content: raw.trim(),
        tags: extractHashTags(raw),
        createdAt: new Date().toISOString(),
      },
    ];
  }

  let imported = 0;
  let deduplicated = 0;
  for (const item of parsed) {
    const fp = normalizeFingerprint(item.content);
    if (existing.has(fp)) {
      deduplicated += 1;
      continue;
    }
    existing.add(fp);
    store.notes.push({
      ...item,
      id: `note_${randomUUID().slice(0, 8)}`,
      fingerprint: fp,
      processed: false,
      priorityScore: scoreNote(item.content, item.tags, Boolean(item.thought)),
    });
    imported += 1;
  }

  saveInbox(input.storePath, store);
  return { imported, deduplicated, totalNotes: store.notes.length };
}

export function searchReadNotes(
  storePath: string,
  options: { query?: string; source?: ReadSourceKind; tag?: string; processed?: boolean; limit?: number } = {},
): { matches: ReadInboxNote[]; total: number } {
  const store = loadInbox(storePath);
  const q = (options.query ?? '').trim().toLowerCase();
  const limit = Math.min(Math.max(options.limit ?? 25, 1), 100);
  const matches = store.notes.filter((n) => {
    if (options.source && n.source !== options.source) return false;
    if (options.tag && !n.tags.includes(options.tag.toLowerCase())) return false;
    if (typeof options.processed === 'boolean' && n.processed !== options.processed) return false;
    if (!q) return true;
    return [n.originTitle, n.chapter ?? '', n.content, n.thought ?? '', ...n.tags]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });
  return { matches: matches.slice(0, limit), total: matches.length };
}

export function listUnprocessedDigest(
  storePath: string,
  options: { topK?: number; markReviewedIds?: string[] } = {},
): { topItems: ReadInboxNote[]; remainingUnprocessed: number; markedCount: number } {
  const store = loadInbox(storePath);
  let markedCount = 0;
  if (options.markReviewedIds && options.markReviewedIds.length > 0) {
    const idSet = new Set(options.markReviewedIds);
    for (const n of store.notes) {
      if (idSet.has(n.id) && !n.processed) {
        n.processed = true;
        markedCount += 1;
      }
    }
    if (markedCount > 0) saveInbox(storePath, store);
  }
  const pending = store.notes
    .filter((n) => !n.processed)
    .sort((a, b) => b.priorityScore - a.priorityScore || b.createdAt.localeCompare(a.createdAt));
  const topK = Math.min(Math.max(options.topK ?? 5, 1), 20);
  return {
    topItems: pending.slice(0, topK),
    remainingUnprocessed: pending.length,
    markedCount,
  };
}

export function normalizeReadTags(
  storePath: string,
  synonymMap: Record<string, string>,
): { updatedNotes: number; canonicalTags: string[] } {
  const store = loadInbox(storePath);
  const loweredMap = new Map<string, string>();
  for (const [k, v] of Object.entries(synonymMap)) {
    loweredMap.set(k.trim().toLowerCase().replace(/^#/, ''), v.trim().toLowerCase().replace(/^#/, ''));
  }

  let updatedNotes = 0;
  const allTags = new Set<string>();
  for (const note of store.notes) {
    const nextTags = Array.from(
      new Set(
        note.tags.map((t) => {
          const clean = t.trim().toLowerCase().replace(/^#/, '');
          return loweredMap.get(clean) ?? clean;
        }),
      ),
    ).filter(Boolean);
    if (JSON.stringify(nextTags) !== JSON.stringify(note.tags)) {
      note.tags = nextTags;
      updatedNotes += 1;
    }
    for (const t of nextTags) allTags.add(t);
  }

  if (updatedNotes > 0) saveInbox(storePath, store);
  return { updatedNotes, canonicalTags: Array.from(allTags).sort() };
}

export function exportInboxMarkdown(
  storePath: string,
  options: { outputPath?: string; onlyUnprocessed?: boolean; tag?: string } = {},
): { exportedCount: number; outputPath: string | null; markdownPreview: string } {
  const store = loadInbox(storePath);
  const selected = store.notes.filter((n) => {
    if (options.onlyUnprocessed && n.processed) return false;
    if (options.tag && !n.tags.includes(options.tag.toLowerCase())) return false;
    return true;
  });

  const sections = ['# Reading Inbox Digest', ''];
  for (const n of selected) {
    const tagStr = n.tags.length > 0 ? ` ${n.tags.map((t) => `#${t}`).join(' ')}` : '';
    const loc = n.chapter ? `${n.originTitle} / ${n.chapter}` : n.originTitle;
    sections.push(`## ${loc} (${n.source})`, '', `> ${n.content}`, '', `- ID: \`${n.id}\` | 状态: ${n.processed ? '已消化' : '待消化'}${tagStr}`, '');
  }
  const md = sections.join('\n');
  let out: string | null = null;
  if (options.outputPath) {
    out = resolve(options.outputPath);
    atomicWrite(out, md);
  }
  return {
    exportedCount: selected.length,
    outputPath: out,
    markdownPreview: md.slice(0, 2400),
  };
}
