# dsh-read-inbox — 市场详情

**统一本地阅读收件箱插件**：本地整合微信读书导出 Markdown、flomo 导出笔记与标准 RSS/OPML，零脆弱 Cookie 抓取，支持跨源标点归一化 SHA-256 内容指纹去重、标签同义词折叠与每日/每周 Top-5 高价值待消化清单导出。

## 解决什么问题

微信读书划线、flomo 闪念与 RSS 订阅文章分散在多个平台，反复收藏却很少消化。`dsh-read-inbox`（Cordis 行 ID `perrylink-read-inbox`）放弃易失效、高封号风险的 Cookie 抓取，直接基于官方导出与本地文件构建单文件离线收件箱，零原生依赖、无需自建 Readwise 服务器。

## 核心工具一览

| 工具名 | 风险等级 | 职责说明 |
| :--- | :---: | :--- |
| `read_sync_sources` | R1（本地写入） | 导入微信读书 MD、flomo、RSS XML 或 OPML，跨源 SHA-256 去重 |
| `read_search_notes` | R0（只读） | 按关键词、来源、标签或消化状态检索本地阅读收件箱 |
| `read_list_unprocessed` | R1（可选状态写） | 获取每日/每周 Top-K 高价值未消化摘录，可选批量标记已消化 |
| `read_tag_normalize` | R1（本地写入） | 按同义词映射表批量统一标签命名与大小写 |
| `read_export_markdown` | R1（本地写入） | 将筛选后的摘录导出为带出处与标签的干净 Markdown 摘要 |

## 安全与隐私边界

- **执行隔离（Plugin Local-Only）**：全部摘录、闪念与订阅解析均在本地离线完成，不托管微信读书或第三方账号 Cookie。
- **端到端数据边界（Host-Managed）**：检索出的笔记片段与精选摘要会进入宿主 LLM 上下文，是否出网取决于宿主机模型端点配置。
- **不直接改写外部知识库**：导出干净 Markdown 后由用户或 `dsh-pkm` / `dsh-memento` 显式沉淀。

## 兼容性与生态互操作

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **互操作**：可与 `dsh-pkm`（同步至 Obsidian/思源/Notion）、`dsh-memento`（长期记忆沉淀）及 `dsh-ebook-desk`（本地 EPUB 书摘提取）协同使用。
- **许可证**：[Apache-2.0](../LICENSE)
