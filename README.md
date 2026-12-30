# dsh-read-inbox

[![npm version](https://img.shields.io/npm/v/dsh-read-inbox?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-read-inbox)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-read-inbox?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-read-inbox?ref=badge)

简体中文 | [English](README-en.md)

**面向 DeepSeek Harness 的微信读书 + flomo + RSS/OPML 统一本地阅读收件箱插件：零脆弱 CookieCloud、跨源 SHA-256 内容指纹自动去重、标签同义词折叠与每日 Top-5 待消化清单导出。**

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero native deps
<!-- /automd:compat -->

> **双轴隐私边界**：轴1 执行隔离：`Plugin Local-Only`（全部摘录、闪念与订阅解析均在本地离线完成，不托管微信读书 Cookie）；轴2 端到端数据边界：`Egress: Unknown (Host-Managed)`（检索出的笔记片段与精选摘要会进入宿主 LLM 上下文，取决于宿主机模型端点）。

## 简介

`dsh-read-inbox`（Cordis 行 ID `perrylink-read-inbox`）面向重度阅读者、研究员与内容写作者。解决“微信读书划线、flomo 闪念和 RSS 文章散落各处、反复收藏却从未消化”的痛点。插件不依赖极易失效和封号的第三方 CookieCloud，直接解析本地导出的微信读书 Markdown、flomo 导出文件以及标准 RSS/OPML，以标点归一化 SHA-256 指纹实现跨源幂等去重，并提供每日/每周 Top-5 高价值待消化精选与干净 Markdown 导出。

## 快速上手

1. 在 DSH 工作区安装插件：

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. 确认 profile 中已挂载 `perrylink-read-inbox`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

### 装完后第一句试试

> 把我导出的微信读书 Markdown 和 flomo 笔记同步进阅读收件箱，把 `#Fiscal` 统一折叠为 `#财政`，然后给我挑出今天最值得优先消化的 5 条未读摘录。

卸载请执行 `dsh plugin --profile <name> remove dsh-read-inbox`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **三源统一低风控摄入**：支持微信读书本地导出 Markdown、flomo 导出文本及标准 RSS/OPML，零 Cookie 泄露风险。
- **跨源内容指纹去重**：去除空白与标点差异后计算 SHA-256 指纹，同一句金句同时出现在微信读书和 flomo 时自动合并。
- **标签体系规范化**：`read_tag_normalize` 支持批量大小写归一化与中英文同义词折叠，告别标签爆炸。
- **每日 Top-5 待消化精选**：按信息密度、标签完整度与想法批注打分排序，支持一键标记已消化并导出干净 Markdown。

## 工作原理

`read_sync_sources` 解析多源文本并计算规范化内容指纹写入本地原子收件箱；`read_tag_normalize` 批量维护规范标签表；`read_list_unprocessed` 按优先级筛选 Top-K 待消化条目并支持回写已读状态；`read_export_markdown` 导出可直推 `dsh-pkm` 或 `dsh-memento` 的归档稿。

## 命令、工具与界面

插件注册 5 个核心工具，无独立 Web UI：

| 工具名 | 权限/风险 | 用途 |
| --- | --- | --- |
| `read_sync_sources` | R1（本地写入） | 导入微信读书 MD、flomo、RSS XML 或 OPML，跨源 SHA-256 去重 |
| `read_search_notes` | R0（只读） | 按关键词、来源、标签或消化状态检索本地阅读收件箱 |
| `read_list_unprocessed` | R1（可选状态写） | 获取每日/每周 Top-K 高价值未消化摘录，可选批量标记已消化 |
| `read_tag_normalize` | R1（本地写入） | 按同义词映射表批量统一标签命名与大小写 |
| `read_export_markdown` | R1（本地写入） | 将筛选后的摘录导出为带出处与标签的干净 Markdown 摘要 |

## 配置

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## 安全边界、权限与已知限制

- **不碰敏感 Cookie**：刻意放弃高封号风险的网页 Cookie 抓取，优先走官方导出与本地文件。
- **纯本地离线检索**：断网环境下所有已同步笔记仍可毫秒级检索与整理。
- **不直接改写外部知识库**：导出 Markdown 后由用户或 `dsh-pkm` 显式回写。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer Dependencies**：`@deepseek-ai/dsh-tools >=0.4.0-rc.1 <0.5.0-0`、`@deepseek-ai/cordis >=4.0.5 <5.0.0`

## FAQ

- **同一句话在微信读书结尾是句号、在 flomo 结尾是感叹号，会去重吗？**
  会。指纹生成器会先剥离标点与空白字符，跨源标点差异也能精准去重。
- **如何把消化完的摘录同步进 Obsidian / 思源笔记？**
  使用 `read_export_markdown` 导出，或配合 `dsh-pkm` / `dsh-memento` 增量沉淀。
- **需要自建 Readwise 服务器吗？**
  不需要，纯本地单文件收件箱即装即用。

## 生态与互操作

可与 `dsh-pkm`（同步至 Obsidian/思源/Notion）、`dsh-memento`（长期记忆沉淀）及 `dsh-ebook-desk`（本地 EPUB 书摘提取）协同使用。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 Apache-2.0 许可证发布。

<!-- automd:footer -->
© PerryLink · Apache-2.0 · `dsh-read-inbox`
<!-- /automd:footer -->
