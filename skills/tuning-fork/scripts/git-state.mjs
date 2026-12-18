// Local Git metadata only. No fetching, staging, remote calls or file listings.
import { spawnSync } from 'node:child_process'
import { resolve } from 'node:path'

export function summarize(raw) {
  const records = raw.split('\0').filter(Boolean)
  const field = name => {
    const prefix = '# branch.' + name + ' '
    return records.find(record => record.startsWith(prefix))?.slice(prefix.length)
  }
  const oid = field('oid')
  const branch = field('head')
  if (!oid || !branch) throw new Error('Missing Git branch headers')
  const upstream = field('upstream')
  const counts = /^\+(\d+) -(\d+)$/.exec(field('ab') || '')
  const changes = records.filter(line => !line.startsWith('# '))
  if (changes.some(line => !/^(?:1 [A-Z.]{2} |u [A-Z.]{2} |\? )/.test(line))) {
    throw new Error('Unexpected Git status record')
  }
  return {
    head: oid === '(initial)' ? null : oid,
    branch: branch === '(detached)' ? null : branch,
    cachedTracking: upstream ? {
      upstream, ahead: counts ? Number(counts[1]) : null, behind: counts ? Number(counts[2]) : null
    } : null,
    remoteVerified: false,
    clean: changes.length === 0,
    staged: changes.filter(r => r.startsWith('1 ') && r[2] !== '.').length,
    unstaged: changes.filter(r => r.startsWith('1 ') && r[3] !== '.').length,
    conflicts: changes.filter(r => r.startsWith('u ')).length,
    untracked: changes.filter(r => r.startsWith('? ')).length
  }
}

export function snapshot(dir) {
  const env = Object.fromEntries(Object.entries(process.env)
    .filter(([name]) => !/^GIT_(DIR|WORK_TREE|INDEX_FILE|COMMON_DIR|OBJECT_DIRECTORY|ALTERNATE_OBJECT_DIRECTORIES|NAMESPACE)$/i.test(name)))
  function readGit(args) {
    const result = spawnSync('git', ['--no-optional-locks', '--no-lazy-fetch',
      '-c', 'core.fsmonitor=false', ...args], {
      cwd: resolve(dir), encoding: 'utf8', windowsHide: true, timeout: 30000,
      env: {...env, GIT_TERMINAL_PROMPT:'0'}, stdio: ['ignore','pipe','pipe'], maxBuffer: 32*1024*1024
    })
    if (result.error) throw result.error
    if (result.status !== 0 || result.stderr.trim()) throw new Error('Git error or warning')
    return result.stdout
  }
  if (readGit(['rev-parse','--show-prefix']).trim()) throw new Error('Expected repository root')
  const raw = readGit(['status', '--porcelain=v2', '--branch', '-z',
    '--no-renames', '--ignore-submodules=none', '--untracked-files=all'])
  return summarize(raw)
}

function main(args) {
  if (!args[0] || args.length > 2 || (args.length === 2 && args[1] !== '--check-clean')) {
    console.error('Usage: node git-state.mjs <trusted-repository-path> [--check-clean]')
    return 2
  }
  try {
    const result = snapshot(args[0])
    console.log(JSON.stringify(result))
    return args[1] && (!result.head || !result.clean) ? 1 : 0
  } catch (error) {
    console.error('Git status unavailable. Check Git version, folder, permissions and repository trust.', error.code ?? error.status ?? 'invalid data')
    return 2
  }
}
if (typeof import.meta.main !== 'boolean') throw new Error('Use Node.js 24.2+')
if (import.meta.main) {
  process.exitCode = main(process.argv.slice(2))
}
