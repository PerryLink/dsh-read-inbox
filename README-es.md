<div align="center">

# dsh-read-inbox

**Bandeja de entrada de lectura local unificada para WeRead, flomo y RSS/OPML en DeepSeek Harness: sin scraping frágil de cookies, deduplicación SHA-256 entre fuentes, plegado de sinónimos de etiquetas y exportación diaria Top-5.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | **Español** | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-inbox` (ID de fila Cordis `perrylink-read-inbox`) analiza localmente exportaciones Markdown de WeRead, notas de flomo y archivos RSS/OPML, deduplica entre fuentes mediante huellas SHA-256 normalizadas y genera resúmenes Top-5 diarios en Markdown limpio.

## Inicio rápido

1. Instala el plugin en tu espacio de trabajo DSH:

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. Verifica que `perrylink-read-inbox` esté montado en tu perfil:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. Prueba tu primer prompt:

> Sincroniza mis exportaciones de WeRead y flomo en la bandeja de lectura, unifica `#Fiscal` en `#Finanzas` y selecciona los 5 subrayados pendientes más valiosos para revisar hoy.

Para desinstalar, ejecuta `dsh plugin --profile <name> remove dsh-read-inbox`.

## Capacidades principales

- **Ingesta local de tres fuentes sin cookies**: WeRead MD, flomo y RSS/OPML sin almacenar cookies de terceros.
- **Deduplicación SHA-256 entre fuentes**: Ignora diferencias de espacios y puntuación para fusionar citas repetidas.
- **Normalización de etiquetas**: `read_tag_normalize` unifica mayúsculas y pliega sinónimos multilingües por lotes.
- **Selección diaria Top-5**: Prioriza notas sin digerir y exporta Markdown limpio con procedencia y etiquetas.

## Comandos, herramientas e interfaz

Registra 5 herramientas principales sin Web UI independiente:

| Herramienta | Riesgo | Propósito |
| :--- | :--- | :--- |
| `read_sync_sources` | R1 (escritura local) | Importa WeRead MD, flomo, RSS XML u OPML con deduplicación SHA-256 |
| `read_search_notes` | R0 (solo lectura) | Busca en la bandeja local por palabra clave, fuente, etiqueta o estado |
| `read_list_unprocessed` | R1 (estado opcional) | Devuelve el Top-K diario/semanal sin digerir y permite marcar como leído |
| `read_tag_normalize` | R1 (escritura local) | Normaliza etiquetas y pliega sinónimos según tabla de mapeo |
| `read_export_markdown` | R1 (escritura local) | Exporta subrayados filtrados a Markdown limpio con procedencia |

## Configuración

No se requieren claves de configuración adicionales. `cordis.patch.yml` monta el plugin automáticamente:

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## Límites de seguridad y compatibilidad

- **Límite de privacidad de doble eje**: Aislamiento `Plugin Local-Only` (sin cookies, totalmente offline); frontera extremo a extremo `Egress: Unknown (Host-Managed)`.
- **Interoperabilidad**: No sobrescribe bóvedas externas directamente; se integra con `dsh-pkm`, `dsh-memento` y `dsh-ebook-desk`.
- **Compatibilidad**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; cero dependencias nativas.

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

Publicado bajo la licencia [Apache-2.0](LICENSE).
