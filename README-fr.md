<div align="center">

# dsh-read-inbox

**Boîte de réception de lecture locale unifiée pour WeRead, flomo et RSS/OPML dans DeepSeek Harness : zéro scraping de cookies, déduplication SHA-256 multi-sources, fusion de synonymes d'étiquettes et export quotidien Top-5.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | **Français** | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-inbox` (ID Cordis `perrylink-read-inbox`) analyse localement les exports Markdown WeRead, flomo et RSS/OPML, déduplique entre sources par empreinte SHA-256 normalisée et exporte une sélection quotidienne Top-5 en Markdown propre.

## Démarrage rapide

1. Installez le plugin dans votre espace de travail DSH :

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. Vérifiez que `perrylink-read-inbox` est monté dans votre profil :

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. Premier essai :

> Synchronise mes exports WeRead et flomo dans la boîte de lecture, fusionne `#Fiscal` en `#Finances` et sélectionne les 5 extraits non lus les plus prioritaires pour aujourd'hui.

Pour désinstaller : `dsh plugin --profile <name> remove dsh-read-inbox`.

## Capacités clés

- **Ingestion locale sans cookies** : WeRead MD, flomo et RSS/OPML sans stocker de cookies tiers.
- **Déduplication SHA-256 multi-sources** : Ignore espaces et ponctuation pour fusionner les citations identiques.
- **Normalisation des tags** : `read_tag_normalize` harmonise la casse et fusionne les synonymes en lot.
- **Sélection quotidienne Top-5** : Classe les extraits non traités et exporte un Markdown propre avec sources.

## Commandes, outils et interface

Enregistre 5 outils principaux sans interface Web dédiée :

| Outil | Risque | Rôle |
| :--- | :--- | :--- |
| `read_sync_sources` | R1 (écriture locale) | Importe WeRead MD, flomo, RSS XML ou OPML avec déduplication SHA-256 |
| `read_search_notes` | R0 (lecture seule) | Recherche dans la boîte locale par mot-clé, source, tag ou statut |
| `read_list_unprocessed` | R1 (statut optionnel) | Retourne le Top-K non lu avec marquage optionnel comme traité |
| `read_tag_normalize` | R1 (écriture locale) | Harmonise la casse et fusionne les synonymes de tags |
| `read_export_markdown` | R1 (écriture locale) | Exporte les extraits filtrés en Markdown propre avec provenance |

## Configuration

Aucune clé de configuration supplémentaire n'est requise. Le montage est géré automatiquement par `cordis.patch.yml` :

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## Limites de sécurité et compatibilité

- **Double axe de confidentialité** : Isolation `Plugin Local-Only` (zéro cookie, 100 % hors ligne) ; frontière de bout en bout `Egress: Unknown (Host-Managed)`.
- **Interopérabilité** : Ne modifie pas directement les coffres externes ; fonctionne avec `dsh-pkm`, `dsh-memento` et `dsh-ebook-desk`.
- **Compatibilité** : DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` ; Node.js `^24.22.3 || >=26.13.1` ; zéro dépendance native.

## Développement et licence

```bash
pnpm install
pnpm run check
```

Distribué sous licence [Apache-2.0](LICENSE).
