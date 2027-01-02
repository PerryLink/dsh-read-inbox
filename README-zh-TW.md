<div align="center">

# dsh-read-inbox

**面向 DeepSeek Harness 的微信讀書 + flomo + RSS/OPML 統一本地閱讀收件匣外掛：零脆弱 Cookie 抓取、跨源 SHA-256 內容指紋去重、標籤同義詞折疊與每日 Top-5 待消化清單匯出。**

[简体中文](README.md) | [English](README-en.md) | **繁體中文** | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [市場詳情](docs/MARKET-zh.md)

</div>

`dsh-read-inbox`（Cordis 行 ID `perrylink-read-inbox`）直接解析本地匯出的微信讀書 Markdown、flomo 筆記與標準 RSS/OPML，以標點正規化 SHA-256 指紋實現跨源冪等去重，並提供每日 Top-5 待消化精選與乾淨 Markdown 匯出。

## 快速上手

1. 在 DSH 工作區安裝外掛：

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. 確認 profile 已掛載 `perrylink-read-inbox`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. 安裝後第一句試試：

> 把匯出的微信讀書 Markdown 與 flomo 筆記同步進閱讀收件匣，將 `#Fiscal` 折疊為 `#財政`，挑出今天最值得優先消化的 5 條未讀摘錄。

解除安裝請執行 `dsh plugin --profile <name> remove dsh-read-inbox`。

## 核心能力

- **三源統一低風控匯入**：支援微信讀書 Markdown、flomo 匯出與 RSS/OPML，零 Cookie 託管風險。
- **跨源內容指紋去重**：剝離標點與空白差異後計算 SHA-256，跨源重複金句自動合併。
- **標籤體系正規化**：`read_tag_normalize` 批次統一大小寫與中英文同義詞。
- **每日 Top-5 待消化精選**：依資訊密度與批注排序，支援批次標記已讀並匯出 Markdown。

## 命令、工具與介面

外掛註冊 5 個核心工具，無獨立 Web UI：

| 工具名 | 權限/風險 | 用途 |
| :--- | :--- | :--- |
| `read_sync_sources` | R1（本地寫入） | 匯入微信讀書 MD、flomo、RSS XML 或 OPML 並跨源 SHA-256 去重 |
| `read_search_notes` | R0（唯讀） | 依關鍵詞、來源、標籤或狀態檢索本地收件匣 |
| `read_list_unprocessed` | R1（可選狀態寫） | 取得每日/每週 Top-K 未消化摘錄並可批次標記已讀 |
| `read_tag_normalize` | R1（本地寫入） | 依同義詞表批次統一標籤命名與大小寫 |
| `read_export_markdown` | R1（本地寫入） | 匯出附出處與標籤的乾淨 Markdown 摘要 |

## 配置

本外掛無需額外配置鍵，安裝後透過 `cordis.patch.yml` 自動掛載：

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## 安全邊界與相容性

- **雙軸隱私邊界**：執行隔離為 `Plugin Local-Only`（零 Cookie 抓取，全離線本地運行）；端到端資料邊界為 `Egress: Unknown (Host-Managed)`。
- **互操作**：不直接改寫外部筆記庫，可搭配 `dsh-pkm`、`dsh-memento` 與 `dsh-ebook-desk`。
- **相容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`；Node.js `^24.22.3 || >=26.13.1`；零原生相依。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

採用 [Apache-2.0](LICENSE) 授權條款發布。
