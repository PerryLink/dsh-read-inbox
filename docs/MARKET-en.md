# dsh-read-inbox — Market Details

**Unified Local Reading Inbox**: Consolidates WeRead Markdown exports, flomo exports, and standard RSS/OPML locally with zero cookie scraping, punctuation-normalized SHA-256 cross-source deduplication, tag synonym folding, and daily Top-5 unprocessed digest export.

## Problem Solved

Highlights from WeRead, memos in flomo, and RSS feeds scatter across apps and pile up unread. `dsh-read-inbox` (Cordis row ID `perrylink-read-inbox`) skips brittle cookie scrapers in favor of local exports, offering an offline single-file inbox with 5 deterministic tools and zero native dependencies.

## Registered Tools

| Tool | Risk Level | Purpose |
| :--- | :---: | :--- |
| `read_sync_sources` | R1 (local write) | Imports WeRead MD, flomo, RSS XML, or OPML with cross-source SHA-256 deduplication |
| `read_search_notes` | R0 (read-only) | Searches the local reading inbox by keyword, source, tag, or digest status |
| `read_list_unprocessed` | R1 (optional status write) | Selects daily/weekly Top-K unprocessed notes with optional batch mark-as-read |
| `read_tag_normalize` | R1 (local write) | Normalizes tag casing and folds multilingual synonyms in bulk |
| `read_export_markdown` | R1 (local write) | Exports filtered notes as clean Markdown summaries with provenance and tags |

## Security & Privacy Boundaries

- **Execution Isolation (Plugin Local-Only)**: All parsing, fingerprinting, and indexing run locally offline with zero third-party cookie storage.
- **End-to-End Data Boundary (Host-Managed)**: Retrieved note excerpts and digests enter the host LLM context according to your host model endpoint.
- **External Vault Safety**: Never mutates external PKM vaults directly; hands clean Markdown off to the user or `dsh-pkm` / `dsh-memento`.

## Compatibility & Interop

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Ecosystem**: Pairs with `dsh-pkm`, `dsh-memento`, and `dsh-ebook-desk`.
- **License**: [Apache-2.0](../LICENSE)
