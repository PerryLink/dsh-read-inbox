<div align="center">

# dsh-read-inbox

**面向 DeepSeek Harness 的微信读书 + flomo + RSS/OPML 统一本地阅读收件箱插件：零脆弱 CookieCloud、跨源 SHA-256 内容指纹自动去重、标签同义词折叠与每日 Top-5 待消化清单导出。**

**简体中文** | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [市场详情](docs/MARKET-zh.md)

</div>

`dsh-read-inbox`（Cordis 行 ID `perrylink-read-inbox`）面向重度阅读者、研究员与内容写作者。插件不依赖脆弱且易封号的 Cookie 抓取，直接解析本地导出的微信读书 Markdown、flomo 导出文件与标准 RSS/OPML，以标点归一化 SHA-256 指纹实现跨源幂等去重，并提供每日/每周 Top-5 待消化精选与干净 Markdown 导出。

## 快速上手

1. 在 DSH 工作区安装插件：

```bash
dsh plugin --profile <name> add dsh-read-inbox
```

2. 确认 profile 中已挂载 `perrylink-read-inbox`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-inbox'
```

3. 装完后第一句试试：

> 把我导出的微信读书 Markdown 和 flomo 笔记同步进阅读收件箱，把 `#Fiscal` 统一折叠为 `#财政`，然后给我挑出今天最值得优先消化的 5 条未读摘录。

卸载请执行 `dsh plugin --profile <name> remove dsh-read-inbox`。也可在 DSH Desktop 内置市场中添加 PerryLink 社区目录源后浏览并确认安装。

## 核心能力

- **三源统一低风控摄入**：支持微信读书导出 Markdown、flomo 导出文本及标准 RSS/OPML，零 Cookie 托管与封号风险。
- **跨源内容指纹去重**：剥离标点与空白差异后计算 SHA-256 指纹，同一句摘录同时出现在微信读书和 flomo 时自动合并。
- **标签体系规范化**：`read_tag_normalize` 支持批量大小写归一化与中英文同义词折叠，告别标签爆炸。
- **每日 Top-5 待消化精选**：按信息密度、标签完整度与想法批注排序，支持批量标记已消化并导出干净 Markdown。

## 命令、工具与界面

插件注册 5 个核心工具，无独立 Web UI：

| 工具名 | 权限/风险 | 用途 |
| :--- | :--- | :--- |
| `read_sync_sources` | R1（本地写入） | 导入微信读书 MD、flomo、RSS XML 或 OPML，跨源 SHA-256 去重 |
| `read_search_notes` | R0（只读） | 按关键词、来源、标签或消化状态检索本地阅读收件箱 |
| `read_list_unprocessed` | R1（可选状态写） | 获取每日/每周 Top-K 高价值未消化摘录，可选批量标记已消化 |
| `read_tag_normalize` | R1（本地写入） | 按同义词映射表批量统一标签命名与大小写 |
| `read_export_markdown` | R1（本地写入） | 将筛选后的摘录导出为带出处与标签的干净 Markdown 摘要 |

## 配置

本插件无需额外配置键，安装后通过 `cordis.patch.yml` 自动挂载：

```yaml
- insert:
    - id: perrylink-read-inbox
      name: 'dsh-read-inbox'
```

## 安全边界与兼容性

- **双轴隐私边界**：轴 1 执行隔离为 `Plugin Local-Only`（全部摘录、闪念与订阅解析均在本地离线完成，不托管微信读书 Cookie）；轴 2 端到端数据边界为 `Egress: Unknown (Host-Managed)`。
- **边界与互操作**：不直接改写外部知识库，导出后由用户或 `dsh-pkm` / `dsh-memento` 显式回写；可与 `dsh-ebook-desk` 协同使用。
- **兼容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）；Node.js `^24.22.3 || >=26.13.1`；零原生依赖。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 [Apache-2.0](LICENSE) 许可证发布。
