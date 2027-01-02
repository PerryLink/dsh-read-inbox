<div align="center">

# dsh-read-inbox

**Vereinheitlichter lokaler Lese-Posteingang für WeRead, flomo und RSS/OPML in DeepSeek Harness: ohne fragiles Cookie-Scraping, quellenübergreifende SHA-256-Deduplizierung, Tag-Synonym-Faltung und täglicher Top-5-Export.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | **Deutsch** | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-inbox` (Cordis-Zeilen-ID `perrylink-read-inbox`) parst lokale WeRead-Markdown-Exporte, flomo-Notizen und RSS/OPML-Dateien offline, dedupliziert quellenübergreifend per normalisiertem SHA-256 und exportiert tägliche Top-5-Zusammenfassungen als sauberes Markdown.

## Schnellstart

1. Plugin im DSH-Workspace installieren:

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. Prüfen, ob `perrylink-read-inbox` im Profil eingebunden ist:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. Erster Test-Prompt:

> Synchronisiere meine WeRead-Markdown- und flomo-Exporte in den Lese-Posteingang, fasse `#Fiscal` zu `#Finanzen` zusammen und wähle die 5 wichtigsten ungelesenen Auszüge für heute.

Deinstallation: `dsh plugin --profile <name> remove dsh-read-inbox`.

## Kernfunktionen

- **Risikoarme lokale 3-Quellen-Aufnahme**: WeRead MD, flomo und RSS/OPML komplett ohne Drittanbieter-Cookies.
- **Quellenübergreifende SHA-256-Deduplizierung**: Normalisiert Leerzeichen und Satzzeichen zur automatischen Zusammenführung.
- **Tag-Normalisierung**: `read_tag_normalize` vereinheitlicht Groß-/Kleinschreibung und Synonyme im Stapel.
- **Täglicher Top-5-Digest**: Priorisiert ungelesene Auszüge und exportiert sauberes Markdown mit Quelle.

## Befehle, Tools und UI

Registriert 5 Kern-Tools ohne eigene Web-UI:

| Tool | Risiko | Zweck |
| :--- | :--- | :--- |
| `read_sync_sources` | R1 (lokales Schreiben) | Importiert WeRead MD, flomo, RSS XML oder OPML mit SHA-256-Deduplizierung |
| `read_search_notes` | R0 (schreibgeschützt) | Durchsucht den lokalen Posteingang nach Stichwort, Quelle, Tag oder Status |
| `read_list_unprocessed` | R1 (optionaler Status) | Liefert tägliche/wöchentliche Top-K-Einträge und markiert sie optional als gelesen |
| `read_tag_normalize` | R1 (lokales Schreiben) | Vereinheitlicht Tags und Synonyme per Mapping-Tabelle |
| `read_export_markdown` | R1 (lokales Schreiben) | Exportiert gefilterte Auszüge als sauberes Markdown mit Herkunft |

## Konfiguration

Keine zusätzlichen Konfigurationsschlüssel erforderlich. Die Einbindung erfolgt automatisch über `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## Sicherheitsgrenzen und Kompatibilität

- **Zwei-Achsen-Datenschutzgrenze**: Ausführungsisolation `Plugin Local-Only` (keine Cookies, vollständig offline); Ende-zu-Ende-Grenze `Egress: Unknown (Host-Managed)`.
- **Interoperabilität**: Überschreibt externe Vaults nicht direkt; kompatibel mit `dsh-pkm`, `dsh-memento` und `dsh-ebook-desk`.
- **Kompatibilität**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; keine nativen Abhängigkeiten.

## Entwicklung und Lizenz

```bash
pnpm install
pnpm run check
```

Veröffentlicht unter der [Apache-2.0](LICENSE)-Lizenz.
