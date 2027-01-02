<div align="center">

# dsh-read-inbox

**DeepSeek Harness 向け WeRead・flomo・RSS/OPML 統合ローカル読書インボックスプラグイン：脆弱な Cookie 取得なし、ソース横断 SHA-256 重複排除、タグ同義語統合、日次 Top-5 未消化リスト出力を提供します。**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | **日本語** | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-inbox`（Cordis 行 ID `perrylink-read-inbox`）は、ローカル出力された WeRead Markdown、flomo メモ、RSS/OPML を一括取り込みし、句読点正規化 SHA-256 で重複を排除して日次 Top-5 の未読抜粋とクリーンな Markdown を出力します。

## クイックスタート

1. DSH ワークスペースにプラグインをインストールします：

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. プロファイルに `perrylink-read-inbox` が登録されていることを確認します：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. 最初のプロンプト例：

> エクスポートした WeRead Markdown と flomo ノートを読書インボックスに同期し、`#Fiscal` を `#財政` に統合して、今日優先して読むべき未消化ハイライト Top-5 を選んでください。

アンインストールは `dsh plugin --profile <name> remove dsh-read-inbox` です。

## 主な機能

- **3 ソース統合の低リスク取込**：WeRead MD・flomo・RSS/OPML を Cookie 取得なしでローカル解析。
- **ソース横断 SHA-256 重複排除**：空白・句読点差を吸収し同一引用を自動マージ。
- **タグ正規化**：`read_tag_normalize` で大文字小文字統一と多言語同義語統合を一括実行。
- **日次 Top-5 未消化ピックアップ**：情報密度とメモ充実度で優先順位付けし Markdown 出力。

## コマンド・ツール・UI

独立した Web UI は持たず、5 つのツールを登録します：

| ツール名 | リスク | 用途 |
| :--- | :--- | :--- |
| `read_sync_sources` | R1（ローカル書込） | WeRead MD / flomo / RSS / OPML を取り込み SHA-256 重複排除 |
| `read_search_notes` | R0（読取専用） | キーワード・ソース・タグ・消化状態でローカル検索 |
| `read_list_unprocessed` | R1（任意状態書込） | 日次/週次 Top-K 未消化抜粋を取得し任意で一括既読化 |
| `read_tag_normalize` | R1（ローカル書込） | 同義語マップでタグ表記と大文字小文字を統一 |
| `read_export_markdown` | R1（ローカル書込） | 出典・タグ付きのクリーンな Markdown を出力 |

## 設定

追加の設定キーは不要です。`cordis.patch.yml` により自動でマウントされます：

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## セキュリティ境界と互換性

- **二軸プライバシー境界**：実行分離は `Plugin Local-Only`（Cookie 非保持・完全オフライン）、エンドツーエンド境界は `Egress: Unknown (Host-Managed)` です。
- **連携**：外部ノート庫は直接書き換えず、`dsh-pkm`・`dsh-memento`・`dsh-ebook-desk` と連携します。
- **互換性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`、Node.js `^24.22.3 || >=26.13.1`、ネイティブ依存なし。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) ライセンスで公開されています。
