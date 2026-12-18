import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { summarize, snapshot } from '../skills/tuning-fork/scripts/git-state.mjs'

const cli = fileURLToPath(new URL('../skills/tuning-fork/scripts/git-state.mjs', import.meta.url))
const run = (...args) => spawnSync(process.execPath, [cli, ...args], {encoding:'utf8'})
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'git state тест-'))
  t.after(() => rmSync(dir, {recursive:true, force:true, maxRetries:3}))
  const git = (...args) => execFileSync('git', ['-c','user.name=Test','-c','user.email=test@example.invalid',
    '-c','commit.gpgSign=false','-c','core.hooksPath=' + join(dir, 'no-hooks'), ...args],
    {cwd:dir, encoding:'utf8', env:{...Object.fromEntries(Object.entries(process.env)
      .filter(([k])=>!/^GIT_/i.test(k))), GIT_CONFIG_NOSYSTEM:'1', GIT_CONFIG_GLOBAL:join(dir,'no-config')}})
  git('init','-q','-b','main')
  return {dir,git,write:(file,value)=>writeFileSync(join(dir,file),value)}
}

test('conflicts, detached HEAD and cached tracking counts', () => {
  const report = summarize('# branch.oid abc\0# branch.head (detached)\0# branch.upstream origin/main\0# branch.ab +4 -3\0u UU conflict\0')
  assert.equal(report.conflicts,1)
  assert.equal(report.branch,null)
  assert.deepEqual(report.cachedTracking,{upstream:'origin/main',ahead:4,behind:3})
  assert.equal(report.remoteVerified,false)
  assert.equal(report.clean,false)
})
test('unknown or missing records cannot pass', () => {
  assert.throws(()=>summarize(''))
  assert.throws(()=>summarize('# branch.oid abc\0# branch.head main\0oops\0'))
})
test('new repo without upstream has no commit', t => {
  const {dir}=fixture(t)
  const data=snapshot(dir)
  assert.equal(data.head,null)
  assert.equal(data.cachedTracking,null)
  assert.equal(run(dir,'--check-clean').status,1)
})
test('staged, unstaged, untracked and ignored paths and read-only index', t=>{
  const {dir,git,write}=fixture(t)
  write('файл 1','one')
  write('.gitignore','ignore-me\n')
  git('add','--','файл 1','.gitignore')
  git('commit','-qm','test: fixture')
  assert.equal(run(dir,'--check-clean').status,0)
  write('файл 1','two')
  git('add','--','файл 1')
  write('файл 1','three')
  write('новый 2','private')
  write('ignore-me','private')
  const index=()=>readFileSync(join(dir,'.git','index'))
  const before=index()
  const check=run(dir,'--check-clean')
  assert.equal(check.status,1,check.stderr)
  const data=JSON.parse(check.stdout)
  assert.equal(data.staged,1)
  assert.equal(data.unstaged,1)
  assert.equal(data.untracked,1)
  assert.equal(data.head,git('rev-parse','HEAD').trim())
  assert.equal(data.branch,'main')
  assert.equal(run(dir).status,0)
  assert.doesNotMatch(check.stdout,/private|новый/)
  assert.deepEqual(index(),before)
})
test('bad invocation and inaccessible repository yield diagnostic exit',()=>{
  assert.equal(run(cli).status,2)
  assert.equal(run('.', '--typo').status,2)
  assert.equal(run().status,2)
})
test('a nested subdirectory cannot report its parent as the target repository', t => {
  const {dir,git,write}=fixture(t)
  write('marker','example')
  git('add','--','marker')
  git('commit','-qm','test: parent')
  const sub = mkdtempSync(join(dir,'nested'))
  assert.equal(run(sub,'--check-clean').status,2)
})
