# dsh-read-inbox

[简体中文](README.md) | English

> Unified local reading inbox for WeRead, flomo, and RSS/OPML feeds with cross-source SHA-256 deduplication and Markdown export (`perrylink-read-inbox`).

<!-- automd:compat -->
- **DSH Compatibility**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Data Flow**: Local-first inbox (`~/.dsh/read-inbox`); ingests local exports or user-configured feeds
- **License**: Apache-2.0
<!-- /automd:compat -->

## Overview

`dsh-read-inbox` consolidates highlights and notes scattered across WeRead (微信读书), flomo, and RSS/OPML exports into one searchable, deduplicated reading inbox. It normalizes messy tags, tracks unprocessed items, and exports clean Markdown notes ready for Obsidian, Logseq, or Yuque.

## Quick Start

Install the plugin in DeepSeek Harness:

```bash
dsh plugin add dsh-read-inbox
```

Or configure it in `cordis.patch.yml`:

```yaml
plugins:
  perrylink-read-inbox:
    inboxDir: ~/.dsh/read-inbox
```

**First prompt to try**:

> Sync my WeRead highlight export and flomo HTML dump into the reading inbox, deduplicate overlapping quotes, normalize tags, and export all unprocessed notes to Markdown.

## Core Capabilities

- **Multi-Source Sync & Dedup**: Ingests WeRead, flomo, and RSS/OPML exports with SHA-256 content hashing to prevent duplicates (`read_sync_sources`).
- **Unified Note Search**: Searches highlights, annotations, authors, and source titles locally (`read_search_notes`).
- **Triage Queue**: Lists newly synced, untagged, or unprocessed reading items (`read_list_unprocessed`).
- **Tag Taxonomy Normalization**: Maps synonym tags (e.g., `#ai-agent`, `#AI_Agent`) onto a clean canonical tag set (`read_tag_normalize`).
- **Obsidian-Ready Markdown Export**: Exports grouped notes with YAML frontmatter and source backlinks (`read_export_markdown`).

## How It Works

1. Import highlights and feeds via `read_sync_sources`.
2. Review pending items (`read_list_unprocessed`) and clean up tags (`read_tag_normalize`).
3. Search anytime (`read_search_notes`) or export clean Markdown files (`read_export_markdown`).

## Tools

| Tool | Purpose | Side Effects |
| --- | --- | --- |
| `read_sync_sources` | Ingest WeRead, flomo, and RSS/OPML sources with SHA-256 deduplication | Writes local inbox store |
| `read_search_notes` | Search highlights, notes, titles, and tags across all synced sources | Read-only |
| `read_list_unprocessed` | List untriaged or unread highlights waiting for review | Read-only |
| `read_tag_normalize` | Preview or apply canonical tag alias mappings across the inbox | Updates local tag index |
| `read_export_markdown` | Export selected notes as structured Markdown with frontmatter | Writes Markdown files |

## Configuration

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `inboxDir` | `string` | `~/.dsh/read-inbox` | Local directory for storing the unified reading index |

## Security & Privacy Boundaries

- **Local-First Knowledge Base**: Your reading notes and personal annotations stay on your local machine.
- **Idempotent Sync**: SHA-256 content hashing ensures re-importing the same export never duplicates notes.

## Compatibility

Tested against DeepSeek Harness `0.4.0-rc.1`, `@deepseek-ai/cordis` `4.2.x`, and Node.js `24.9+`.

## FAQ

**Does it overwrite my existing Obsidian vault?**
No. `read_export_markdown` writes to your designated export directory without modifying unrelated vault files.

## Ecosystem

Part of the **PerryLink DSH Plugin Ecosystem**. Pairs with `dsh-ebook-desk`, `dsh-read-vocab`, `dsh-pod-brief`, and `dsh-yuque-sync`.

## Development & License

```bash
pnpm install
pnpm run check
```

Licensed under the **Apache-2.0** License.

<!-- automd:footer -->
