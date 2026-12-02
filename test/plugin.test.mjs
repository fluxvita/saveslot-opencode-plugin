// The plugin as the host loads it: package.json's ./server entry, the config it adds, and the skill.

import assert from 'node:assert/strict'
import { readFile, readdir, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import plugin, { addSaveSlot, SKILLS_DIR } from '../server.js'
import { skillTests } from './skill.mjs'

const root = new URL('../', import.meta.url)
const read = (path) => readFile(new URL(path, root), 'utf8')
const pkg = JSON.parse(await read('package.json'))
const skill = await read('skills/saveslot/SKILL.md')
const SERVER = { type: 'remote', url: 'https://api.saveslot.ai/mcp' }

test('package.json declares the ./server entry, and nothing to install', () => {
  assert.equal(pkg.name, 'saveslot-opencode-plugin')
  assert.equal(pkg.license, 'Apache-2.0')
  assert.equal(pkg.type, 'module')
  assert.deepEqual(pkg.exports, { './server': './server.js' })
  assert.equal(pkg.dependencies, undefined, 'git plugins are loaded as they are; dependencies are not installed')
})

test('the server entry default-exports an id and a server function that returns a config hook', async () => {
  assert.equal(plugin.id, 'saveslot')
  const hooks = await plugin.server({}, {})
  assert.equal(typeof hooks.config, 'function')
})

test('the hook adds the hosted SaveSlot server over OAuth, with no credential, and the skills folder', async () => {
  const config = {}
  await (await plugin.server({}, {})).config(config)
  assert.deepEqual(config.mcp, { saveslot: SERVER })
  assert.deepEqual(config.skills, { paths: [SKILLS_DIR] })
  assert.equal(SKILLS_DIR, fileURLToPath(new URL('skills', root)))
})

test("a saveslot server the user configured is left as it is; the user's other servers and skills stay", () => {
  const own = { type: 'remote', url: 'https://saveslot.example.com/mcp', headers: { Authorization: 'Bearer {env:SAVESLOT_TOKEN}' } }
  const config = { mcp: { saveslot: own, other: { type: 'local', command: ['x'] } }, skills: ['/home/me/skills'] }
  addSaveSlot(config)
  assert.equal(config.mcp.saveslot, own)
  assert.ok(config.mcp.other)
  assert.deepEqual(config.skills, { paths: ['/home/me/skills', SKILLS_DIR] })
})

test('adding twice changes nothing', () => {
  const config = {}
  addSaveSlot(config)
  const once = structuredClone(config)
  addSaveSlot(config)
  assert.deepEqual(config, once)
})

test('the version in CHANGELOG.md is the one in package.json', async () => {
  const top = /^## (\S+)/m.exec(await read('CHANGELOG.md'))?.[1]
  assert.equal(top, pkg.version)
})

skillTests(skill)

test('no .DS_Store, no file over 256 KiB', async () => {
  const walk = async (dir) => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (['.git', 'node_modules'].includes(entry.name)) continue
      const path = new URL(entry.name + (entry.isDirectory() ? '/' : ''), dir)
      assert.notEqual(entry.name, '.DS_Store', path.pathname)
      if (entry.isDirectory()) await walk(path)
      else assert.ok((await stat(path)).size <= 256 * 1024, path.pathname)
    }
  }
  await walk(root)
})
