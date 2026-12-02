// The SaveSlot plugin for OpenCode. When OpenCode loads it, it adds two things to the config: the
// hosted SaveSlot MCP server (OAuth sign-in, no key in any file) and this package's skills folder.
// A server named saveslot already in the user's config is left as it is, so the user can point it
// elsewhere or sign in with a token header instead.

import { fileURLToPath } from 'node:url'

export const MCP_NAME = 'saveslot'
export const MCP_SERVER = Object.freeze({ type: 'remote', url: 'https://api.saveslot.ai/mcp' })
export const SKILLS_DIR = fileURLToPath(new URL('./skills', import.meta.url))

export function addSaveSlot(config) {
  config.mcp ??= {}
  if (!(MCP_NAME in config.mcp) && !(config.mcp.servers && MCP_NAME in config.mcp.servers)) {
    config.mcp[MCP_NAME] = { ...MCP_SERVER }
  }
  // OpenCode reads skills.paths; a list written as "skills": [...] is the same paths in short form.
  if (Array.isArray(config.skills)) config.skills = { paths: config.skills }
  config.skills ??= {}
  const skills = (config.skills.paths ??= [])
  if (!skills.includes(SKILLS_DIR)) skills.push(SKILLS_DIR)
}

export default {
  id: 'saveslot',
  async server() {
    return {
      async config(config) {
        addSaveSlot(config)
      },
    }
  },
}
