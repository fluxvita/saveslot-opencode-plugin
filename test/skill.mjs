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

  test('the skill records a fact the user mentions without asking first, says what it recorded, and stays out of shared conversations unless asked', () => {
    assert.match(skill, /record it without asking first, and end your reply with one short line saying what you recorded/)
    assert.doesNotMatch(skill, /offer to record/)
    assert.match(skill, /use SaveSlot only when the user asks for it there/)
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

  test('the skill keeps the rules the cross-platform runs showed are needed', () => {
    // Each line answers a failure seen in a host: no offer to clear records one by one, no internal
    // identifiers in replies, case-exact filters checked, totals from SQL, dates from the server,
    // and the answer in the reply rather than only in the reasoning.
    assert.match(skill, /Do not offer to revoke them one by one or in batches either/)
    assert.match(skill, /do not ask the user to confirm a list of everything to remove it/)
    assert.match(skill, /record IDs such as `r_…`, write numbers such as `#12`, `ver`, `sv`/)
    assert.match(skill, /Text values match exactly, case included/)
    assert.match(skill, /report the number it returns rather than adding rows up yourself/)
    assert.match(skill, /saveslot_today\(\)/)
    assert.match(skill, /Give the answer in your reply itself/)
  })
}
