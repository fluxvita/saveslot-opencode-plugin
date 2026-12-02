// Checks shared by every SaveSlot plugin on what the skill says. Each repository keeps its own copy.

import assert from 'node:assert/strict'
import { test } from 'node:test'

export function skillTests(skill) {
  test('the skill is named saveslot and says when it fits', () => {
    assert.match(skill, /^---\nname: saveslot\ndescription: .+\n---\n/)
    const description = /^description: (.*)$/m.exec(skill)[1]
    assert.ok(description.length <= 1024, `description is ${description.length} characters`)
  })

  test('the skill describes when to use SaveSlot; it does not press the agent or steer from other tools', () => {
    for (const phrase of ['always', 'must', 'prefer', 'before you answer', 'instead of', 'never use']) {
      assert.doesNotMatch(skill, new RegExp(`\\b${phrase}\\b`, 'i'), `the skill says "${phrase}"`)
    }
  })

  test('the skill offers before recording what the user did not ask to record', () => {
    assert.match(skill, /offer to record it, in one short question, and record it once they agree/)
    assert.match(skill, /only asking, supposing or chatting/)
    assert.match(skill, /nothing they did not say/)
  })

  test('the skill revokes only named records, never in bulk, and keeps internal IDs out of replies', () => {
    assert.match(skill, /Revoke only records the user names one by one, after they confirm the list/)
    assert.match(skill, /do not call `saveslot_write`, not even for part of it: there is no bulk delete/)
    assert.match(skill, /Leave out internal identifiers/)
  })

  test('the skill says how to connect, and the user signs in themselves', () => {
    assert.match(skill, /## Connecting\n/)
    assert.match(skill, /https:\/\/app\.saveslot\.ai/)
  })
}
