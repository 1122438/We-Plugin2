# v1.2.1 · 世界树 World Tree

兼容 DSH 0.4.0-rc.1；修两个数据安全 bug。

## DSH 0.4.0-rc.1 兼容

对照 0.3.0-rc.4 → 0.4.0-rc.1 的全部升级指南，World Tree 用的接口没有被破坏：

- 四个工具（kb_search / kb_read / kb_outline / kb_write）仍正常注册与调用；
- `systemPrompt.section`、`session/event`、`webServer.register({ auth: 'required' })` 契约未变；
- 客户端两个槽位（`settings.section`、`conversation.input.left`）都仍在，且已 active；
- `engines.dsh: ">=0.3.0-rc.1"` 接受 0.4.0-rc.1。

## 数据安全修复

- 损坏的 `kbs.json` 不再被 `ensureRoot` 当成空库覆盖成默认库：读取失败会报错并保留原文件。
- 删除文档时先提交 SQLite 删除，再删除真值文件；索引事务失败不会再先丢文件。

## 测试

- 新增 `test/v9.test.mjs`（损坏的 kbs.json 不被覆盖），**9 个测试文件全过**。

## 安装

**压缩包**：下载本 Release 的 `dsh-world-tree-1.2.1.tgz`。

```text
SHA-256: 592c4137ef1d55de9573efea111ac2f98f57f8931cc0f8653e0265835833954a
```

**本地目录**：`git clone https://github.com/1122438/We-Plugin2` → `设置 → 插件 → 添加插件` 选 `We-Plugin2/dsh-world-tree/`。
