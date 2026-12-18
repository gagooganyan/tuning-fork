import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative, resolve, dirname } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const skill = join(root, 'skills', 'tuning-fork')
const read = file => readFileSync(file, 'utf8')
function documents(directory) {
  return readdirSync(directory, { recursive: true })
    .filter(file => file.endsWith('.md')).map(file => join(directory, file))
}

test('published docs have resolvable local links and skill links stay portable', () => {
  const local = ['README.md', 'CONTRIBUTING.md', 'CHANGELOG.md', 'SECURITY.md']
    .map(file => join(root, file))
  for (const file of [...local, ...documents(join(root,'docs')), ...documents(skill)]) {
    const body = read(file)
    assert.doesNotMatch(body, /GHOWNER|\uFFFD|\[TODO\b/)
    for (const [, href] of body.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^(https:\/\/|#)/.test(href)) continue
      const dest = resolve(dirname(file), decodeURIComponent(href.split('#')[0]))
      assert.ok(!relative(file.startsWith(skill) ? skill : root, dest).startsWith('..'), href)
      assert.ok(statSync(dest), href)
    }
  }
})

test('entry point metadata and UI name match the invocation', () => {
  const body = read(join(skill, 'SKILL.md')).replaceAll('\r\n','\n')
  const metadata = /^---\nname: ([a-z0-9-]+)\ndescription: (.+)\n---\n/.exec(body)
  assert.ok(metadata)
  assert.equal(metadata[1], 'tuning-fork')
  assert.ok(metadata[2].length <= 1024)
  assert.match(read(join(skill, 'agents', 'openai.yaml')), /\$tuning-fork\b/)
})

test('localized quickstarts point at this release', () => {
  const {version} = JSON.parse(read(join(root, 'package.json')))
  const release = 'https://github.com/gagooganyan/tuning-fork/releases/tag/v' + version
  for (const file of ['README.md', 'docs/README.es.md', 'docs/README.ru.md', 'docs/README.zh-CN.md']) {
    assert.ok(read(join(root,file)).includes(release), file)
  }
})
