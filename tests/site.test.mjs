import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const docs = join(import.meta.dirname, '..', 'docs')
const site = 'https://gagooganyan.github.io/tuning-fork/'
const results = 'https://github.com/gagooganyan/tuning-fork/blob/main/docs/results.md'
const install = 'npx skills@1.11.0 add gagooganyan/tuning-fork --skill tuning-fork --agent codex --copy'

test('Pages serves static files and the original brand assets', () => {
  assert.ok(statSync(join(docs, '.nojekyll')).isFile())
  assert.ok(statSync(join(docs, 'results.md')).size > 0)
  for (const asset of ['logo.svg', 'social-preview.png']) {
    const original = readFileSync(join(docs, '..', 'assets', asset))
    assert.ok(readFileSync(join(docs, asset)).equals(original), asset)
  }
})

for (const [file, lang, canonical] of [['index.html', 'en', site], ['ru.html', 'ru', site + 'ru.html']]) {
  test(`${file} identifies the language, canonical page, tested command and results`, () => {
    const html = readFileSync(join(docs, file), 'utf8')
    assert.match(html, new RegExp(`<html[^>]+lang=["']${lang}["']`, 'i'))
    assert.match(html, /<title>[^<]*Tuning Fork[^<]*<\/title>/i)
    const tag = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0]
    assert.equal(tag?.match(/\bhref=["']([^"']+)["']/i)?.[1], canonical)
    assert.ok(html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').includes(install), install)
    const links = Array.from(html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["']/gi), match => match[1])
    assert.ok(links.includes(results), results)
  })

  test(`${file} loads scripts locally and resolves paths under the project URL`, () => {
    const html = readFileSync(join(docs, file), 'utf8')
    const local = new Set()
    for (const [, tag, path] of html.matchAll(/<(\w+)\b[^>]*?\s(?:href|src|poster)=["']([^"']+)["']/gi)) {
      const url = new URL(path, canonical)
      if (tag.toLowerCase() === 'script') assert.ok(url.href.startsWith(site), path)
      if (url.origin !== new URL(site).origin) continue
      assert.ok(url.href.startsWith(site), path)
      const name = decodeURIComponent(url.pathname.slice(new URL(site).pathname.length)) || 'index.html'
      assert.ok(statSync(join(docs, name)).isFile(), path)
      local.add(name)
    }
    assert.ok(local.has('site.js'))
    assert.ok(local.has('site.css'))
  })
}
