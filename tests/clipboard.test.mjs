import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../docs/site.js', import.meta.url), 'utf8')
function setup(clipboard) {
  const button = {
    hidden: true, dataset: {copy: 'install', success: 'Copied', fallback: 'Select manually'},
    addEventListener(event, callback) {
      assert.equal(event, 'click')
      button.click = callback
    }
  }
  const status = { textContent: '' }
  const nodes = { install: {textContent: 'install this'}, 'install-status': status }
  const document = {
    querySelectorAll: selector => selector === '[data-copy]' ? [button] : [],
    getElementById: id => nodes[id]
  }
  runInNewContext(source, {document, navigator: {clipboard}}, {
    filename: new URL('../docs/site.js', import.meta.url).href
  })
  assert.equal(button.hidden, false)
  return { button, status }
}

test('copy sends only the visible command and confirms success', async () => {
  const writes = []
  const {button, status} = setup({writeText: async value => writes.push(value)})
  await button.click()
  assert.deepEqual(writes, ['install this'])
  assert.equal(status.textContent, 'Copied')
})

for (const clipboard of [undefined, {writeText: async () => { throw Error('denied') }}]) {
  test('manual copy remains available ' + (clipboard ? 'on denial' : 'without a clipboard'), async () => {
    const {button, status} = setup(clipboard)
    await button.click()
    assert.equal(status.textContent, 'Select manually')
  })
}
