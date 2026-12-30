import { defineTool } from '@deepseek-ai/dsh-tools'
import {
  exportInboxMarkdown,
  listUnprocessedDigest,
  normalizeReadTags,
  searchReadNotes,
  syncReadSources,
} from '../core/engine.js'

const MAX_OUTPUT_BYTES = 7800

function boundedJson(payload: unknown): string {
  const text = JSON.stringify(payload, null, 2)
  if (Buffer.byteLength(text, 'utf8') <= MAX_OUTPUT_BYTES) return text
  return `${text.slice(0, MAX_OUTPUT_BYTES - 80)}\n... [truncated to <=8KB]`
}

function text(value: string): { type: 'text'; text: string }[] {
  return [{ type: 'text', text: value }]
}

const SOURCE = { type: 'string', enum: ['weread', 'flomo', 'rss', 'opml', 'manual'] } as const

export function createReadInboxTools() {
  const syncTool = defineTool({
    name: 'read_sync_sources',
    description:
      'Ingest local WeRead Markdown, flomo exports, RSS XML, or OPML feeds into the unified reading inbox with cross-source SHA-256 deduplication.',
    parameters: {
      storePath: { type: 'string', required: true, description: 'Local reading inbox store path' },
      source: { ...SOURCE, required: true },
      originTitle: { type: 'string' },
      rawText: { type: 'string' },
      filePath: { type: 'string' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => text(value),
    },
    async execute(args) {
      return boundedJson(syncReadSources(args))
    },
  })

  const searchTool = defineTool({
    name: 'read_search_notes',
    description: 'Search unified reading inbox notes by keyword, source, tag, or processed status.',
    parameters: {
      storePath: { type: 'string', required: true },
      query: { type: 'string' },
      source: SOURCE,
      tag: { type: 'string' },
      processed: { type: 'boolean' },
      limit: { type: 'integer', default: 25 },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => text(value),
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      const { storePath, ...options } = args
      return boundedJson(searchReadNotes(storePath, { ...options, limit: options.limit ?? 25 }))
    },
  })

  const unprocessedTool = defineTool({
    name: 'read_list_unprocessed',
    description:
      'Return the top-K highest-priority unprocessed notes for daily/weekly review, and optionally mark specified note IDs as processed.',
    parameters: {
      storePath: { type: 'string', required: true },
      topK: { type: 'integer', default: 5 },
      markReviewedIds: { type: 'array', items: { type: 'string' } },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => text(value),
    },
    isConcurrencySafe: (args) => !args.markReviewedIds || args.markReviewedIds.length === 0,
    async execute(args) {
      const { storePath, ...options } = args
      return boundedJson(listUnprocessedDigest(storePath, { ...options, topK: options.topK ?? 5 }))
    },
  })

  const tagNormalizeTool = defineTool({
    name: 'read_tag_normalize',
    description: 'Normalize and fold synonym tags across all reading inbox notes.',
    parameters: {
      storePath: { type: 'string', required: true },
      synonymMap: {
        type: 'object',
        additionalProperties: true,
        required: true,
        description: 'Synonym to canonical tag map',
      },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => text(value),
    },
    async execute(args) {
      return boundedJson(normalizeReadTags(args.storePath, args.synonymMap as Record<string, string>))
    },
  })

  const exportMdTool = defineTool({
    name: 'read_export_markdown',
    description: 'Export selected reading inbox notes to a clean Markdown digest file.',
    parameters: {
      storePath: { type: 'string', required: true },
      outputPath: { type: 'string' },
      onlyUnprocessed: { type: 'boolean', default: false },
      tag: { type: 'string' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => text(value),
    },
    isConcurrencySafe: (args) => !args.outputPath,
    async execute(args) {
      const { storePath, ...options } = args
      return boundedJson(exportInboxMarkdown(storePath, { ...options, onlyUnprocessed: options.onlyUnprocessed ?? false }))
    },
  })

  return [syncTool, searchTool, unprocessedTool, tagNormalizeTool, exportMdTool]
}
