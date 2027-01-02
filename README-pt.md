<div align="center">

# dsh-read-inbox

**Caixa de entrada de leitura local unificada para WeRead, flomo e RSS/OPML no DeepSeek Harness: sem coleta frágil de cookies, deduplicação SHA-256 entre fontes, consolidação de sinônimos de tags e exportação diária Top-5.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | **Português** | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-inbox` (ID Cordis `perrylink-read-inbox`) analisa localmente exportações Markdown do WeRead, notas do flomo e arquivos RSS/OPML, remove duplicatas entre fontes com impressões SHA-256 normalizadas e exporta seleções diárias Top-5 em Markdown limpo.

## Início rápido

1. Instale o plugin no seu workspace DSH:

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. Verifique se `perrylink-read-inbox` está montado no perfil:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. Experimente o primeiro comando:

> Sincronize minhas exportações do WeRead e do flomo na caixa de leitura, unifique `#Fiscal` em `#Finanças` e escolha os 5 trechos não lidos mais relevantes para digerir hoje.

Para desinstalar, execute `dsh plugin --profile <name> remove dsh-read-inbox`.

## Recursos principais

- **Ingestão local sem cookies**: WeRead MD, flomo e RSS/OPML sem armazenar cookies de terceiros.
- **Deduplicação SHA-256 entre fontes**: Normaliza espaços e pontuação para mesclar citações repetidas.
- **Normalização de tags**: `read_tag_normalize` padroniza maiúsculas/minúsculas e sinônimos em lote.
- **Seleção diária Top-5**: Prioriza trechos não digeridos e exporta Markdown limpo com origem e tags.

## Comandos, ferramentas e interface

Registra 5 ferramentas principais sem Web UI própria:

| Ferramenta | Risco | Finalidade |
| :--- | :--- | :--- |
| `read_sync_sources` | R1 (escrita local) | Importa WeRead MD, flomo, RSS XML ou OPML com deduplicação SHA-256 |
| `read_search_notes` | R0 (somente leitura) | Pesquisa na caixa local por palavra-chave, fonte, tag ou status |
| `read_list_unprocessed` | R1 (status opcional) | Retorna Top-K diário/semanal não lido com opção de marcar como lido |
| `read_tag_normalize` | R1 (escrita local) | Padroniza tags e consolida sinônimos via tabela de mapeamento |
| `read_export_markdown` | R1 (escrita local) | Exporta trechos filtrados em Markdown limpo com origem e tags |

## Configuração

Nenhuma chave adicional é necessária. A montagem é feita automaticamente via `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## Limites de segurança e compatibilidade

- **Fronteira de privacidade em dois eixos**: Isolamento `Plugin Local-Only` (sem cookies, totalmente offline); fronteira ponta a ponta `Egress: Unknown (Host-Managed)`.
- **Interoperabilidade**: Não altera cofres externos diretamente; combina com `dsh-pkm`, `dsh-memento` e `dsh-ebook-desk`.
- **Compatibilidade**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; zero dependências nativas.

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

Distribuído sob a licença [Apache-2.0](LICENSE).
