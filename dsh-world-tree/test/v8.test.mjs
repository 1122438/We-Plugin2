/**
 * v8 回归：kb_search / kb_outline 的工具输出能看到 aliases 与 tags。
 * 运行：node test/v8.test.mjs
 */
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import * as core from '../lib/core.js'
import { apply } from '../index.js'

let failures = 0
function ok(label, cond, detail) {
  if (cond) console.log('  ok   ' + label)
  else { failures += 1; console.log('  FAIL ' + label + (detail === undefined ? '' : ' — ' + detail)) }
}

const home = mkdtempSync(join(tmpdir(), 'world-tree-v8-'))
try {
  const root = join(home, 'knowledge')
  core.ensureRoot(root)
  core.writeDoc(root, 'default', {
    path: '人物/甲.md', title: '甲', content: '甲有独特正文：会飞的蓝猫。',
    summary: '一个会飞的蓝猫', aliases: ['阿甲', '蓝猫'], tags: ['人物', '第一章'],
  })

  const hits = core.searchCards(root, 'default', '会飞的')
  ok('searchCards 带 tags', hits.length > 0 && Array.isArray(hits[0].tags) && hits[0].tags.includes('人物'), JSON.stringify(hits[0]?.tags))
  ok('searchCards 带 aliases', hits.length > 0 && Array.isArray(hits[0].aliases) && hits[0].aliases.includes('阿甲'), JSON.stringify(hits[0]?.aliases))

  const tools = new Map()
  const ctx = {
    get(name) { return name === 'dshHomePath' ? home : undefined },
    effect(fn) { try { const d = fn(); return typeof d === 'function' ? d : () => {} } catch { return () => {} } },
    tools: { register(def) { tools.set(def.name, def); return () => {} } },
    systemPrompt: { section() { return () => {} } },
    on() { return () => {} },
    inject() {},
  }
  apply(ctx)
  const exec = { agent: { id: 's-v8' } }

  const searchOut = await tools.get('kb_search').execute({ query: '会飞的', limit: 3 }, exec)
  ok('kb_search 输出含别名', searchOut.includes('别名: 阿甲 / 蓝猫'), searchOut.slice(0, 300))
  ok('kb_search 输出含标签', searchOut.includes('标签: 人物 / 第一章'), searchOut.slice(0, 300))

  const outlineOut = await tools.get('kb_outline').execute({ kb: 'default' }, exec)
  ok('kb_outline(kb) 含标签与别名', outlineOut.includes('标签: 人物 / 第一章') && outlineOut.includes('别名: 阿甲 / 蓝猫'), outlineOut.slice(0, 300))

  const docOut = await tools.get('kb_outline').execute({ doc: '人物/甲.md' }, exec)
  ok('kb_outline(doc) 含标签与别名', docOut.includes('标签: 人物 / 第一章') && docOut.includes('别名: 阿甲 / 蓝猫'), docOut.slice(0, 300))
} finally {
  rmSync(home, { recursive: true, force: true })
}

console.log(failures === 0 ? '\n全部通过\n' : `\n${failures} 项失败\n`)
if (failures > 0) process.exitCode = 1
