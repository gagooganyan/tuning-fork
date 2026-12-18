import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const cli = fileURLToPath(new URL('../scripts/install.mjs', import.meta.url))
const run = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' })
const source = new URL('../skills/tuning-fork/', import.meta.url)
const agents = { codex: '.agents', claude: '.claude', copilot: '.github',
  cursor: '.cursor', gemini: '.gemini', opencode: '.opencode' }

function project(t) {
  const dir = mkdtempSync(join(tmpdir(), 'tuning fork café-'))
  t.after(() => rmSync(dir, { recursive: true, force: true, maxRetries: 3 }))
  return dir
}

for (const [agent, root] of Object.entries(agents)) {
  test(agent + ' installs the entire skill with no extra files or changes to project rules', t => {
    const dir = project(t)
    const args = ['--agent', agent, '--target', dir]
    writeFileSync(join(dir, 'AGENTS.md'), 'Local rules')
    const preview = run(...args, '--dry-run')
    assert.equal(preview.status, 0, preview.stderr)
    assert.deepEqual(readdirSync(dir), ['AGENTS.md'])
    const result = run(...args)
    assert.equal(result.status, 0, result.stderr)
    const folder = join(dir, root, 'skills', 'tuning-fork')
    const list = path => readdirSync(path, { recursive: true }).sort()
    assert.deepEqual(list(folder), list(source))
    assert.deepEqual(readFileSync(join(folder, 'SKILL.md')), readFileSync(new URL('SKILL.md', source)))
    assert.equal(run(...args).status, 0)
    assert.equal(readFileSync(join(dir, 'AGENTS.md'), 'utf8'), 'Local rules')
  })
}

test('invalid input and missing target produce no installation', t => {
  const dir = project(t)
  for (const flags of [[], ['--agent', 'undefined'], ['--agent', 'constructor'],
    ['--agent', 'codex', '--agent', 'codex'], ['--agent', 'codex', '--force'],
    ['--agent', 'claude', '--dry-run', '--dry-run']]) {
    assert.equal(run('--target', dir, ...flags).status, 2)
  }
  assert.equal(run('--agent', 'codex', '--target', join(dir, 'missing')).status, 2)
  assert.equal(run('--help').status, 0)
  assert.deepEqual(readdirSync(dir), [])
})

test('custom content and local edits survive a repeated install', t => {
  const dir = project(t)
  const args = ['--target', dir, '--agent', 'codex']
  assert.equal(run(...args).status, 0)
  const file = join(dir, '.agents', 'skills', 'tuning-fork', 'SKILL.md')
  writeFileSync(file, 'user edit')
  assert.equal(run(...args).status, 2)
  assert.equal(run(...args, '--dry-run').status, 2)
  assert.equal(readFileSync(file,'utf8'), 'user edit')
})

test('refuses to follow redirected parent directories or existing skill folders', t => {
  const dir = project(t)
  const outside = project(t)
  const link = path => symlinkSync(outside, path, process.platform === 'win32' ? 'junction' : 'dir')
  link(join(dir, '.agents'))
  const skills = join(dir, '.claude', 'skills')
  mkdirSync(skills, {recursive:true})
  link(join(skills, 'tuning-fork'))
  for (const agent of ['codex', 'claude']) {
    assert.equal(run('--agent', agent, '--target', dir).status, 2)
  }
  assert.deepEqual(readdirSync(outside), [])
})
