# v1.2.0 · 世界树 World Tree

整理预设瘦身 + 提示词优化；模型现在能看到库里已有的别名与标签。

## 整理预设 `kb-curator`

- **瘦身**：只保留 `persona` + `compaction`（compaction-basic / command-compact / tool-result-pruner）+ `tool-ask-user`。
  去掉从 standard 继承的 bash/pwsh、fs/fs-search、jobs、schedule、skill、goal、planning、subagent/workflow、web、todo、cordis、present、document、plugin-manager/market 等工具与提示词。
- 四个知识库工具（kb_search / kb_read / kb_outline / kb_write）是 Host 级共享，仍然可用。
- **persona 以 1.1.0 旧版为底优化**（1530 字）：保留原本的写作语气、7 步与收原文流程；补上「先看旧卡已有的标签、别名」；去掉「只有五类」「事件一章 1～3 张」的硬配额，改成按内容判断、宁可不写。

## 工具输出

- `kb_search` 每条命中新增 `别名: …`、`标签: …` 两行。
- `kb_outline`（列库）每条文档新增别名/标签行；`kb_outline(doc=…)` 也显示该篇的别名与标签。
- 这让「沿用库里已有的标签和叫法」真正有东西可看。

## 界面

- 设置页的库选择器只显示库名，不再显示 ` · 库id`（选择行为不变）。

## 升级 / 兼容

- 不改数据格式；索引 schema 仍是 3。
- 8 个测试文件全过（新增 `test/v8.test.mjs`）。

## 安装

**压缩包**：下载本 Release 的 `dsh-world-tree-1.2.0.tgz`。

```text
SHA-256: dc3466a466179db64000041f507d3fb135cb89ffffe694b5dc31b90e156541f9
```

**本地目录**：`git clone https://github.com/1122438/We-Plugin2` → `设置 → 插件 → 添加插件` 选 `We-Plugin2/dsh-world-tree/`。
