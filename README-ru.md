<div align="center">

# dsh-read-inbox

**Единый локальный входящий ящик для чтения из WeRead, flomo и RSS/OPML в DeepSeek Harness: без хрупкого сбора cookie, кросс-источниковая дедупликация по SHA-256, сворачивание синонимов тегов и ежедневный экспорт Top-5.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | **Русский**

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-inbox` (ID строки Cordis `perrylink-read-inbox`) локально разбирает экспорты WeRead Markdown, заметки flomo и RSS/OPML, удаляет дубликаты между источниками по нормализованному SHA-256 и формирует ежедневный список Top-5 в чистом Markdown.

## Быстрый старт

1. Установите плагин в рабочую область DSH:

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. Проверьте, что `perrylink-read-inbox` подключён в профиле:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. Первый запрос для проверки:

> Синхронизируй мои экспорты WeRead и flomo во входящие для чтения, объедини `#Fiscal` в `#Финансы` и выбери 5 самых важных непрочитанных заметок на сегодня.

Удаление: `dsh plugin --profile <name> remove dsh-read-inbox`.

## Основные возможности

- **Локальный импорт без cookie**: WeRead MD, flomo и RSS/OPML без хранения сторонних cookie.
- **Кросс-источниковая дедупликация SHA-256**: Нормализует пробелы и пунктуацию для объединения совпадений.
- **Нормализация тегов**: `read_tag_normalize` пакетно выравнивает регистр и синонимы.
- **Ежедневный дайджест Top-5**: Ранжирует необработанные заметки и экспортирует чистый Markdown с источниками.

## Команды, инструменты и интерфейс

Регистрирует 5 основных инструментов без отдельного Web UI:

| Инструмент | Риск | Назначение |
| :--- | :--- | :--- |
| `read_sync_sources` | R1 (локальная запись) | Импортирует WeRead MD, flomo, RSS XML или OPML с дедупликацией SHA-256 |
| `read_search_notes` | R0 (только чтение) | Ищет по ключевым словам, источнику, тегу или статусу |
| `read_list_unprocessed` | R1 (опц. статус) | Возвращает Top-K необработанных заметок и может отметить их прочитанными |
| `read_tag_normalize` | R1 (локальная запись) | Унифицирует регистр тегов и синонимы по таблице |
| `read_export_markdown` | R1 (локальная запись) | Экспортирует выбранные заметки в чистый Markdown с источниками |

## Конфигурация

Дополнительные ключи конфигурации не требуются. Подключение выполняется автоматически через `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## Границы безопасности и совместимость

- **Двухосевая граница приватности**: Изоляция — `Plugin Local-Only` (без cookie, полностью офлайн); сквозная граница — `Egress: Unknown (Host-Managed)`.
- **Взаимодействие**: Не перезаписывает внешние хранилища напрямую; работает с `dsh-pkm`, `dsh-memento` и `dsh-ebook-desk`.
- **Совместимость**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; без нативных зависимостей.

## Разработка и лицензия

```bash
pnpm install
pnpm run check
```

Распространяется под лицензией [Apache-2.0](LICENSE).
