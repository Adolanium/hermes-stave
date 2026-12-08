import assert from 'node:assert/strict'
import test from 'node:test'
import { MESSAGES, REDESIGN, registerStrings, tr } from '../src/i18n.js'

test('the redesign layer only rewords strings classic already has', () => {
  for (const [locale, layer] of Object.entries(REDESIGN)) {
    assert.ok(MESSAGES[locale], `no classic bundle for ${locale}`)
    for (const key of Object.keys(layer)) assert.ok(key in MESSAGES[locale], `${locale}.${key} is not a classic string`)
  }
})

test('the redesign layer does not point at classic places', () => {
  for (const text of Object.values(REDESIGN.en)) assert.doesNotMatch(text, /Settings ▸ Models|Capabilities|profile/)
})

test('registers both shells and reads through the host translator', () => {
  assert.equal(tr('modelNoteWhere'), MESSAGES.en.modelNoteWhere)
  const calls = []
  registerStrings({ i18n: { register: (...args) => calls.push(args), t: key => `host:${key}` } })
  assert.deepEqual(calls, [[MESSAGES, { redesign: REDESIGN }]])
  assert.equal(tr('noModel'), 'host:noModel')
  registerStrings({})
})
