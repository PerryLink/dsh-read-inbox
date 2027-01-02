# dsh-read-inbox 实拍截图分镜草案

> 本文件仅记录实拍规划；在 `docs/screenshots/` 下生成真实 `1440×900` PNG 前，**严禁**在 11 语 README 中插入占位 `<img>` 路径。

## 拍摄目录与规格

- 本机落盘目录：`C:\dshcap\dsh-read-inbox\`
- 分辨率与比例：`1440×900`（PNG，使用合成微信读书/flomo/RSS 样例，不含私人笔记隐私）

## 3 图分镜计划

1. `01-sync-and-dedup.png` — 调用 `read_sync_sources` 导入三源合成样例，展示跨源标点归一化 SHA-256 去重统计。
2. `02-tag-normalize-and-top5.png` — 调用 `read_tag_normalize` 与 `read_list_unprocessed`，展示标签同义词折叠与每日 Top-5 待消化清单。
3. `03-export-markdown.png` — 调用 `read_export_markdown` 后展示生成的带出处与标签的 Markdown 归档摘要。
