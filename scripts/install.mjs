#!/usr/bin/env node
import { lstatSync, readFileSync, readdirSync, realpathSync, mkdirSync,
  mkdtempSync, renameSync, writeFileSync, rmSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { parseArgs } from 'node:util'

const agents = new Map([
  ['codex', '.agents'], ['claude', '.claude'], ['copilot', '.github'],
  ['cursor', '.cursor'], ['gemini', '.gemini'], ['opencode', '.opencode']
])
const name = 'tuning-fork'
const source = resolve(import.meta.dirname, '..', 'skills', name)
const expected = [
  'SKILL.md', 'agents/openai.yaml', 'references/changes.md', 'references/critical.md',
  'references/delivery.md', 'scripts/git-state.mjs'
]
const usage = 'node scripts/install.mjs --agent <' + [...agents.keys()].join('|') +
  '> [--target <existing project directory>] [--dry-run]'

function options(args) {
  const { values, tokens } = parseArgs({ args, tokens: true, options: {
    agent: {type: 'string'}, target: {type: 'string'}, 'dry-run': {type: 'boolean'},
    help: {type: 'boolean', short: 'h'}
  } })
  if (new Set(tokens.map(t => t.name)).size !== tokens.length) throw Error('Duplicate argument')
  if (values.help) return null
  if (!agents.has(values.agent) || values.target === '') throw Error(usage)
  return { root: values.target ?? '.', base: agents.get(values.agent), dry: values['dry-run'] }
}

function inspect(path) {
  const info = lstatSync(path, { throwIfNoEntry: false })
  if (info?.isSymbolicLink()) throw Error('Refusing to follow a symbolic link or junction: ' + path)
  return info
}

function directory(path) {
  const info = inspect(path)
  if (info && !info.isDirectory()) throw Error('Expected a directory: ' + path)
  return Boolean(info)
}

// Read only the known payload. Never copy a checkout's private files or follow links.
function payload(root) {
  if (!directory(root)) throw Error('Missing source directory')
  for (const dir of ['agents', 'references', 'scripts']) {
    if (!directory(join(root, dir))) throw Error('Missing skill directory: ' + dir)
  }
  return expected.map(file => {
    const path = join(root, file)
    if (!inspect(path)?.isFile()) throw Error('Missing regular file: ' + file)
    return { file, bytes: readFileSync(path) }
  })
}

function matches(dest, files) {
  const exact = dir => {
    const path = join(dest, dir)
    if (!directory(path)) return false
    const children = readdirSync(path)
    const prefix = dir ? dir + '/' : ''
    const wanted = new Set(expected.filter(f => f.startsWith(prefix))
      .map(f => f.slice(prefix.length).split('/')[0]))
    return children.length === wanted.size && children.every(f => wanted.has(f))
  }
  if (!['', 'agents', 'references', 'scripts'].every(exact)) return false
  return payload(dest).every(({bytes}, i) => bytes.equals(files[i].bytes))
}

function publish(dest, files) {
  const temp = mkdtempSync(join(dirname(dest), '.tuning-fork-'))
  try {
    for (const {file, bytes} of files) {
      const out = join(temp, file)
      mkdirSync(dirname(out), {recursive: true})
      writeFileSync(out, bytes, {flag: 'wx'})
    }
    if (inspect(dest)) throw Error('Destination appeared during installation')
    renameSync(temp, dest)
  } catch (error) {
    rmSync(temp, {recursive: true, force: true})
    throw error
  }
}

function install({root, base, dry}) {
  const project = realpathSync(resolve(root))
  if (!directory(project)) throw Error('Project directory required')
  const files = payload(source)
  const parents = [join(project, base), join(project, base, 'skills')]
  for (const dir of parents) directory(dir)
  const dest = join(parents[1], name)
  if (directory(dest)) {
    if (!matches(dest, files)) {
      throw Error('Existing skill differs. Review and back it up before replacing it: ' + dest)
    }
    return 'Already installed: ' + dest
  }
  if (dry) return 'Would create ' + relative(project, dest) + ' under ' + project
  for (const dir of parents) if (!directory(dir)) mkdirSync(dir)
  publish(dest, files)
  return 'Installed: ' + dest
}

try {
  const config = options(process.argv.slice(2))
  console.log(config ? install(config) : usage)
} catch (error) {
  console.error('Tuning Fork: ' + error.message)
  process.exitCode = 2
}
