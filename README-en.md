<div align="center">

# dsh-read-inbox

**Unified local reading inbox for WeRead, flomo, and RSS/OPML in DeepSeek Harness: zero brittle cookie scraping, cross-source SHA-256 content deduplication, tag synonym folding, and daily Top-5 unprocessed digest export.**

[简体中文](README.md) | **English** | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-inbox` (Cordis row ID `perrylink-read-inbox`) serves avid readers, researchers, and writers. Instead of fragile cookie scrapers, it parses local WeRead Markdown exports, flomo exports, and standard RSS/OPML files, deduplicates across sources with punctuation-normalized SHA-256 fingerprints, and surfaces daily Top-5 digests with clean Markdown export.

## Quick Start

1. Install the plugin in your DSH workspace:

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. Verify `perrylink-read-inbox` is mounted in your profile:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. Try your first prompt:

> Sync my exported WeRead Markdown and flomo notes into the reading inbox, fold `#Fiscal` into `#财政`, and pick today's Top-5 unread highlights worth digesting first.

Uninstall with `dsh plugin --profile <name> remove dsh-read-inbox`. You can also browse and install via the PerryLink catalog source in DSH Desktop Market.

## Core Capabilities

- **Low-Risk Three-Source Ingestion**: Parses local WeRead Markdown, flomo exports, and RSS/OPML with zero third-party cookie storage.
- **Cross-Source Content Fingerprinting**: Strips whitespace and punctuation differences before SHA-256 hashing so duplicate quotes across WeRead and flomo merge automatically.
- **Tag Taxonomy Normalization**: `read_tag_normalize` normalizes casing and folds multilingual tag synonyms in bulk.
- **Daily Top-5 Unprocessed Digest**: Ranks unread items by density, tags, and annotations, with batch mark-as-read and clean Markdown export.

## Commands, Tools & UI

Registers 5 core tools with no standalone Web UI:

| Tool | Risk Level | Purpose |
| :--- | :--- | :--- |
| `read_sync_sources` | R1 (local write) | Imports WeRead MD, flomo, RSS XML, or OPML with cross-source SHA-256 deduplication |
| `read_search_notes` | R0 (read-only) | Searches the local inbox by keyword, source, tag, or digest status |
| `read_list_unprocessed` | R1 (optional status write) | Returns daily/weekly Top-K unread highlights with optional batch mark-as-read |
| `read_tag_normalize` | R1 (local write) | Normalizes tag casing and folds synonyms using a mapping table |
| `read_export_markdown` | R1 (local write) | Exports filtered highlights as clean Markdown with provenance and tags |

## Configuration

No extra configuration keys are required. Mounting is handled automatically by `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## Security Boundaries & Compatibility

- **Dual-Axis Privacy Boundary**: Axis 1 Execution Isolation is `Plugin Local-Only` (offline local parsing and search with zero cookie storage). Axis 2 End-to-End Data Boundary is `Egress: Unknown (Host-Managed)`.
- **Boundaries & Interop**: Never overwrites external PKM vaults directly; hand off exports to `dsh-pkm`, `dsh-memento`, or pair with `dsh-ebook-desk`.
- **Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode); Node.js `^24.22.3 || >=26.13.1`; zero native dependencies.

## Development & License

```bash
pnpm install
pnpm run check
```

Released under the [Apache-2.0](LICENSE) license.
