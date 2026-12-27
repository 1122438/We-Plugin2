/**
 * v9 回归：损坏的 kbs.json 不能被 ensureRoot 当成空库覆盖（数据安全）。
 * 运行：node test/v9.test.mjs
 */
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import * as core from '../lib/core.js'

let failures = 0
function ok(label, cond, detail) {
  if (cond) console.log('  ok   ' + label)
  else { failures += 1; console.log('  FAIL ' + label + (detail === undefined ? '' : ' — ' + detail)) }
}

const root = mkdtempSync(join(tmpdir(), 'world-tree-v9-'))
try {
  core.ensureRoot(root)
  core.addKb(root, '文学', '')
  const registry = join(root, 'kbs.json')
  const good = readFileSync(registry, 'utf8')
  ok('起始有两个库', core.readRegistry(root).kbs.length === 2)

  console.log('\n[v9] 损坏的 kbs.json：报错且原样保留')
  writeFileSync(registry, '{ 这不是 JSON', 'utf8')
  let threw = false
  try { core.ensureRoot(root) } catch { threw = true }
  ok('ensureRoot 抛错而不是当成空库', threw)
  ok('损坏的 kbs.json 没被改写成默认库', readFileSync(registry, 'utf8') === '{ 这不是 JSON')
  ok('readRegistry 也抛错', (() => { try { core.readRegistry(root); return false } catch { return true } })())

  console.log('\n[v9] 结构不对的 kbs.json 也不覆盖')
  writeFileSync(registry, '{"schema":1}', 'utf8')
  threw = false
  try { core.ensureRoot(root) } catch { threw = true }
  ok('缺 kbs 数组 → 抛错', threw)
  ok('原文件保留', readFileSync(registry, 'utf8') === '{"schema":1}')

  console.log('\n[v9] 恢复合法清单后能正常读')
  writeFileSync(registry, good, 'utf8')
  ok('恢复后仍有两个库', core.ensureRoot(root).kbs.length === 2)
} finally {
  rmSync(root, { recursive: true, force: true })
}

console.log(failures === 0 ? '\n全部通过\n' : `\n${failures} 项失败\n`)
if (failures > 0) process.exitCode = 1
